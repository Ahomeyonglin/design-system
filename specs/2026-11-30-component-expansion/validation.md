# Validation — 组件扩容（阶段 0 + 批次 1）

> 对应规格：`requirements.md`（v2.0，全量对标）· `plan.md`（v0.2）
> 状态：阶段 0 全部通过（0.1–0.5）与批次 1 已通过（V1–V16、V19、V20、V22、V23）；V17 / V18 待人工；V21 已发版 v0.4.0 · 更新 2026-12-01
> 规则：每一项必须有可复现的证据（命令输出、构建产物片段、截图），不接受「看起来没问题」。实现阶段逐项回填 §4。

## 1. 阶段 0 · 自动化检查

| # | 检查 | 命令 / 操作 | 期望 |
| --- | --- | --- | --- |
| V1 | 投影可用 | POC fixture 后 `pnpm --filter @ahomeyonglin/tokens build` | `dist` CSS 中 `box-shadow: var(--...)` 可直接生效，不是 `[object Object]` |
| V2 | 时长可用 | 同上 | 时长为合法 `ms` 值，可直接用于 `transition-duration` |
| V3 | 缓动可用 | 同上 | 输出 `cubic-bezier(...)`，可直接用于 `transition-timing-function` |
| V4 | 正式 token 落地 | `pnpm --filter @ahomeyonglin/tokens build` | 尺寸 / 投影 / 层级 / 动效 / 链接色全部出现在 light、dark 与两个品牌组合中 |
| V5 | 快照同步 | `pnpm --filter @ahomeyonglin/tokens test` | 未更新快照时失败；更新后通过 |
| V6 | 源文件无字面量 | `grep -rnE "#[0-9a-fA-F]{3,8}|rgb\\(" packages/tokens/src` | 无结果 |
| V7 | Icon 枚举受控 | `pnpm --filter @ahomeyonglin/ui typecheck` | `IconName` 为联合类型，集合外取值在编译期报错 |
| V8 | meta v2 校验 | `pnpm --filter @ahomeyonglin/ui lint` | `related` / `whenNotToUse.use` 指向不存在的组件时失败 |
| V9 | 预览完整性 | `pnpm --filter @ahomeyonglin/docs test` | registry 中组件缺预览且未登记 `NO_PREVIEW` 时失败 |
| V10 | registry 可重复 | 连续两次 `build:registry` 后比对 | 文件哈希一致，排序稳定 |
| V22 | 浮层底座可用 | `pnpm --filter @ahomeyonglin/ui typecheck && build`，再 `node -e "import('./dist/lib/overlay/useOverlay.js')"` | `dist/lib/overlay` 产出 JS 与 `.d.ts`，`useOverlay` / `OverlayPortal` / `useScrollLock` 均可加载；`@floating-ui/react` 为精确版本 |

## 2. 批次 1 · 自动化检查

| # | 检查 | 命令 / 操作 | 期望 |
| --- | --- | --- | --- |
| V11 | 改名彻底 | `grep -rn "Badge" packages/ui/src packages/ui/package.json` | 仅剩新角标组件相关引用，无旧标记语义残留 |
| V12 | registry diff 范围 | `pnpm --filter @ahomeyonglin/ui build:registry && git diff packages/ui/registry.json` | 只含本批 9 个组件与 Button / TextField 的控件高度变化 |
| V13 | 禁硬编码 | `pnpm --filter @ahomeyonglin/ui lint` | 任一新组件写 hex / `--raw-*` / 写死间距即失败 |
| V14 | 类型与产物 | `pnpm --filter @ahomeyonglin/ui typecheck && pnpm --filter @ahomeyonglin/ui build` | 通过，`dist` 含各组件 JS / `.d.ts` / CSS |
| V15 | 文档站 | `pnpm --filter @ahomeyonglin/docs lint && test && build` | 全部通过 |
| V16 | 控件高度单档 | 文档站组件详情页 | Button / TextField / Spinner 均为 44px，且无 size 切换 |
| V26 | Icon 名称受控 | `pnpm --filter @ahomeyonglin/ui test` | 组件使用 `IconName` 之外的字面量名称时 lint 失败并给出行号 |
| V27 | 预览按分类懒加载 | `pnpm --filter @ahomeyonglin/docs build` | 每个分类产出独立 chunk，预览实现不进入主 chunk |

## 3. 人工验收

| # | 检查 | 期望 |
| --- | --- | --- |
| V17 | 四组合颜色 | light / dark × base / zhixing 下 Link、Tag、Badge、Alert 颜色正确，链接与背景对比度可读 |
| V18 | 焦点与键盘 | Link 可用 Tab 聚焦且轮廓可见；Tag 关闭按钮可键盘触发；disabled 组件不可聚焦 |
| V19 | 无障碍接线 | Tag 关闭按钮有可读名称；Spinner 有 `role="status"`；Badge 红点有 `label` 或由文字说明；Alert 有语义角色 |
| V20 | 文档站呈现 | 组件地图无「暂无预览」；详情页显示「何时使用 / 何时不用 / 关联组件」三段 |
| V21 | 发版产物 | `CHANGELOG` 含破坏性说明；版本 0.4.0；`registry.json` 与三件套同次提交 |

## 4. 证据记录

| 项 | 证据 | 执行日期 | 结果 |
| --- | --- | --- | --- |
| V1 | 临时副本构建输出 `--raw-poc-shadow: 0px 2px 8px 0px #1616161F;`，可被 `box-shadow` 直接消费；语义别名输出 `var(--raw-poc-shadow)` | 2026-11-30 | 通过 |
| V2 | 输出 `--raw-poc-duration: 120ms;`，语义别名 `var(--raw-poc-duration)` | 2026-11-30 | 通过 |
| V3 | 输出 `--raw-poc-easing: cubic-bezier(0.2, 0, 0, 1);` | 2026-11-30 | 通过 |
| V4 | 构建输出 4 个组合（light/dark × base/zhixing）各 167 个 token，新增尺寸 / 投影 / 层级 / 动效 / 链接色 / 描边均存在；CSS 中 `--semantic-size-control: var(--raw-size-100)`、`--semantic-elevation-modal: var(--raw-shadow-200)`、`--semantic-z-index-toast: var(--raw-z-index-400)`、`--semantic-color-text-link`、`--semantic-icon-stroke-width: var(--raw-border-width-200)` 均正确 | 2026-11-30 | 通过 |
| V5 | `UPDATE_SNAPSHOT=1` 后连续两次 `tokens test` 均 23 pass / 0 fail | 2026-11-30 | 通过 |
| V6 | `grep -rnE "#[0-9a-fA-F]{3,8}\|rgba?\(" packages/tokens/src` 无结果；构建内建 hex 校验通过 | 2026-11-30 | 通过 |
| V7 | `IconName` 为 21 项联合类型；`tsc --noEmit` 通过，集合外取值无法编译 | 2026-11-30 | 通过 |
| V8 | 临时副本把 Icon 的 `related` 与 `whenNotToUse[0].use` 改为 `Nope`，`UI_SRC_DIR=... lint` 退出码 1，报 2 处违规 | 2026-11-30 | 通过 |
| V9 | 临时从 `PREVIEW_IDS` 移除 Icon 后 `node --test tests/previews.test.ts` 失败，报「缺预览且未登记原因：Icon」；恢复后 19 项全通过 | 2026-11-30 | 通过 |
| V10 | 连续两次 `build:registry` 的 SHA-1 均为 `8b266946cf70289ab4ebc516b374d9f3e78051fb` | 2026-11-30 | 通过 |
| V11 | `grep -rn "Badge" packages/ui/src packages/ui/package.json` 仅命中新角标组件与指向它的 meta；旧标记语义已由 `Tag` 承载，registry 为 Alert / Avatar / Badge / Button / Card / Divider / Empty / Icon / Link / Spinner / Tag / Text / TextField | 2026-11-30 | 通过 |
| V12 | `build:registry` 后 registry 为 13 个组件；Button / TextField / Spinner 均无 `size` prop；`Tag` props 为 tone / closable / onClose / children | 2026-11-30 | 通过 |
| V13 | `ui lint` 13 个组件通过；新增 fixture：`padding: 0` 不算写死间距、注入 `data-size` 直接失败；原 hex / raw / 写死 padding 反例仍失败 | 2026-11-30 | 通过 |
| V14 | `ui typecheck` 通过；`ui build` 后 `dist/components` 含 13 个目录，各含 JS / `.d.ts` / CSS；`Button.d.ts` 不含 `size`，`Tag.d.ts` 含 `closable?` / `onClose?` | 2026-11-30 | 通过 |
| V15 | `docs lint` 通过、`docs test` 19 pass / 0 fail、`docs build` 成功 | 2026-11-30 | 通过 |
| V16 | 浏览器实测：Button / TextField / Spinner 均为 44px，详情页无 size 切换 | 2026-11-30 | 通过 |
| V17 | 待人工：light / dark × base / zhixing 四组合下 Link、Tag、Badge、Alert 颜色与对比度 | — | 待人工 |
| V18 | 待人工：Link 的 Tab 焦点轮廓、Tag 关闭按钮键盘触发、disabled 组件不可聚焦 | — | 待人工 |
| V19 | 代码审查：Tag 关闭按钮为原生 `button` 且 `aria-label` 为「移除」；Spinner `role="status"`；Badge 有 `label` 时 `role="img"`、无 `label` 时 `aria-hidden`；Alert 按 tone 使用 `alert` / `status` | 2026-11-30 | 通过 |
| V20 | 浏览器实测：`/components` 无「暂无预览」；详情页渲染「何时使用 / 何时不用 / 关联组件」三段；Tag 预览点击移除后显示「已移除」 | 2026-11-30 | 通过 |
| V22 | `@floating-ui/react` 锁在 `0.27.20`，`react-dom` 声明为 peer；`src/lib/overlay/` 含 `useOverlay`（Floating UI 定位 + 翻转 + 平移 + 点击/外部/Esc 关闭）、`OverlayPortal`（portal + `FloatingFocusManager` 焦点捕获与还原）、`useScrollLock`（模态滚动锁定）；`ui build` 产出 `dist/lib/overlay/*.js` 与 `.d.ts`，三个模块在 Node 中均成功加载；新增 3 条测试通过 | 2026-11-30 | 通过 |
| V23 | 单档回退：`semantic.size.control` = 44px，`raw.size` 仅保留 100；Button / TextField / Spinner / Avatar 统一消费 `--semantic-size-control`；registry 中四者均无 `size` prop；文档站移除 size 切换；lint 出现 `data-size` 即失败；tokens 23 pass、ui 19 pass、docs 19 pass；浏览器实测 Button 与 TextField 均 44px（Spinner 共用同一 token） | 2026-11-30 | 通过 |
| V25 | 圆形语义与分隔线：新增 `semantic.radius.circle`（`raw.radius.400`，9999px），Avatar / Badge marker / Spinner ring 改用它；Divider 横向加 `inline-size: 100%`，带文字时两侧线条恢复；tokens 168 token / 23 pass，ui 19 pass，docs 19 pass；浏览器实测三者圆角均为 9999px，Divider 伪元素宽度 211px、边框 1px | 2026-12-01 | 通过 |
| V21 | 发版完成：版本 0.4.0；`CHANGELOG` 的 `## [0.4.0] - 2026-12-01` 含「破坏性：Badge 改名 Tag」；tag `v0.4.0`；`release:check` / `changelog:check` / `commit:check` 通过 | 2026-12-01 | 通过 |
| V26 | lint 从 `Icon.tsx` 的 `IconName` 联合类型提取 21 个名称，扫描组件源码里的 `<Icon name="…">`；新增 fixture 注入 `name="not-registered"` 后 lint 退出码 1，报「Icon 使用未登记的名称 not-registered」；`ui test` 20 pass / 0 fail | 2026-12-01 | 通过 |
| V27 | `previews.tsx` 改为按 registry `category` 动态 import，10 个分类各产出 chunk（action / container / display / feedback / form / icon / layout / marker / navigation / text），`Suspense` 兜底显示「加载预览…」；`docs build` 成功，主 chunk 中已无预览文案，`feedback` chunk 含「创建第一个项目后会显示在这里」；`docs lint` / `docs test` 通过 | 2026-12-01 | 通过 |

## 5. 未通过的处理

- 自动化项失败：修实现，不改验收标准；若确认标准有误，先改 `requirements.md` 再改测试。
- POC 项（V1–V3）失败：按 `plan.md` §0.1 的降级路径处理，并把例外写入规格，不静默绕过。
- 人工项失败：记录现象与截图，回到对应组件修复后重跑全部自动化项。
