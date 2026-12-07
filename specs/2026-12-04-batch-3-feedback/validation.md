# 批次 3 · 浮层与反馈组件 — 验收清单

> 上游：`requirements.md` / `plan.md`（本目录）
> 状态：2026-12-04 建立，实现完成后逐项回填证据

## 1. 自动化检查

| # | 检查 | 命令 / 操作 | 期望 |
| --- | --- | --- | --- |
| V1 | 组件登记完整 | `pnpm --filter @ahomeyonglin/ui build:registry` | registry 新增 Tooltip、Popover、Popconfirm、Modal、Drawer、Toast、Notification、Progress、Result、Skeleton，共 31 个组件；Provider 与 hook 不进 registry |
| V2 | 三件套与 meta | `pnpm --filter @ahomeyonglin/ui lint` | 每个新组件三件套齐全；meta 为 schemaVersion 2，`whenToUse` 非空，`whenNotToUse.use` 与 `related` 指向存在的组件 |
| V3 | 禁硬编码 | 同上 | 无 hex / `--raw-*` / 写死间距、圆角、字号、宽度；尺寸只来自 `semantic.size.*` |
| V4 | 类型与产物 | `pnpm --filter @ahomeyonglin/ui typecheck && pnpm --filter @ahomeyonglin/ui build` | 通过；`dist/components` 含 31 个目录；`exports` 指向的 `.js` / `.d.ts` 均存在，含两个 Provider 与两个 hook |
| V5 | 图标名称受控 | `pnpm --filter @ahomeyonglin/ui test` | 新组件只使用 `close` / `info` / `success` / `warning` / `error`；集合外名称导致 lint 失败 |
| V6 | 预览完整性 | `pnpm --filter @ahomeyonglin/docs test` | 10 个新组件均已登记预览，无「暂无预览」 |
| V7 | 文档站 | `pnpm --filter @ahomeyonglin/docs lint && test && build` | 全部通过；`feedback` 预览按分类懒加载 |
| V8 | 底座复用 | `grep -rn "@floating-ui/react" packages/ui/src/components` | 无结果；定位与焦点管理全部在 `src/lib/overlay`，队列逻辑全部在 `src/lib/notice` |
| V9 | token 变更 | `pnpm --filter @ahomeyonglin/tokens test` | 新增 4 个尺寸 token；快照已更新且无其他 diff；`/space` 页可见 |
| V10 | 提交与日志 | `pnpm commit:check && pnpm changelog:check` | 通过，`[Unreleased]` 由脚本生成 |
| V11 | 发版 | `pnpm release:prepare minor && pnpm release:check` | 版本 0.7.0，tag 与日志一致 |
| V12 | 队列行为 | `pnpm --filter @ahomeyonglin/ui test` | 假定时器下：Toast 最多 3 条、超出排队；到期自动移除；`dismiss(id)` 立即移除；重复渲染不重复计时 |
| V13 | 减弱动效 | 代码审查 + 浏览器 `prefers-reduced-motion: reduce` | `Progress` / `Skeleton` / 浮层进出场无过渡，内容与状态仍可读 |
| V14 | 受控状态 | `pnpm --filter @ahomeyonglin/ui test` | 传入 `open` 时，hover / click / Esc 只触发 `onOpenChange`，显隐完全由 `open` 决定；未传 `open` 时默认触发行为不回退；`Modal` / `Drawer` 的 `onClose` 不自行改状态 |

## 2. 人工验收

| # | 检查 | 期望 |
| --- | --- | --- |
| V15 | 键盘与焦点 | Tooltip 在 focus 时出现、Esc 消失；Popover 可 Esc 与点击外部关闭；Modal / Drawer 打开后 Tab 在面板内循环，Esc 关闭，关闭后焦点回到触发元素，页面滚动恢复 |
| V16 | 配色 | light / dark × base / zhixing 四组合下，`scrim` 压暗、浮层投影、四种 `tone`（Progress / Result）与 Skeleton 弱化块均正确，文字对比度达标 |

## 3. 证据记录

| 项 | 证据 | 执行日期 | 结果 |
| --- | --- | --- | --- |
| V1 | `pnpm --filter @ahomeyonglin/ui build:registry`；`registry.json` diff 为 742 行新增、0 行修改，共 31 个组件，新增 10 个；Provider 与 hook 未进 registry | 2026-12-04 | 通过 |
| V2 | `pnpm --filter @ahomeyonglin/ui lint` → `✔ 组件 lint 通过（31 个组件）` | 2026-12-04 | 通过 |
| V3 | 同上；`whenNotToUse.use` 与 `related` 全部指向已登记组件，`tokens` 前缀均为 `semantic.` | 2026-12-04 | 通过 |
| V4 | `pnpm --filter @ahomeyonglin/ui typecheck` 与 `build` 通过；`dist/components` 31 个目录；`Toast.d.ts` 含 `Toast` / `ToastProvider` / `useToast`，`Notification.d.ts` 含 `useNotification` | 2026-12-04 | 通过 |
| V5 | `pnpm --filter @ahomeyonglin/ui test` → 28 passed；新组件只使用 `close` / `info` / `success` / `warning` / `error`，Icon 名称反向用例仍通过 | 2026-12-04 | 通过 |
| V6 | `pnpm --filter @ahomeyonglin/docs test` → 21 passed；10 个新组件均登记 `PREVIEW_IDS` | 2026-12-04 | 通过 |
| V7 | `docs lint` / `test` / `build` 全部通过；产物含独立 `feedback` chunk（懒加载） | 2026-12-04 | 通过 |
| V8 | `grep -rn "@floating-ui/react" packages/ui/src/components` 无结果；`overlay.test.mjs` 新增「组件不直接引用 Floating UI」断言 | 2026-12-04 | 通过 |
| V9 | `pnpm --filter @ahomeyonglin/tokens test` → 23 passed，快照已更新；`/space` 页浏览器可见 control / tooltip / notice / drawer / modal / indicator 六项，值 44 / 240 / 360 / 400 / 560 / 8px | 2026-12-04 | 通过 |
| V10 | `pnpm commit:check`、`pnpm changelog:check` 通过；本批次尚未产生新提交，发版日志留待提交后由 `changelog:write` 生成 | 2026-12-04 | 部分通过（提交后需重跑） |
| V11 | 未执行：`release:prepare minor` 会改版本与日志，需先确认提交与发版 | — | 未执行 |
| V12 | `packages/ui/tests/notice.test.mjs`：最多 3 条并在移除后补齐、重复内容不重复入队、移除不存在 id 不改队列、计时器到期只触发一次（重复 sync 不重复计时）、提前移除后计时器被清掉 | 2026-12-04 | 通过 |
| V13 | 代码审查：`Progress`、`Skeleton`、`Toast` / `Notification` / `Tooltip` / `Popover` / `Modal` / `Drawer` 的动画全部写在 `@media (prefers-reduced-motion: no-preference)` 内，降级路径无过渡；浏览器 reduce 模式未实测 | 2026-12-04 | 部分通过（待人工） |
| V14 | 触发式浮层统一走 `src/lib/overlay/useControllableOpen`：传入 `open` 时内部不再改状态、只上报 `onOpenChange`；`Modal` / `Drawer` 的关闭只调 `onClose`。仓库无 DOM 测试环境，未做自动化 | 2026-12-04 | 部分通过（代码审查） |
| V15 | Edge + Playwright 临时验证（依赖与用例已移除，不留实现）：点击「打开对话框」后 `role="dialog"` 与 `aria-modal="true"` 通过、焦点进入面板、`body.overflow` 为 `hidden`、Esc 关闭后恢复为空；**连续按 Tab 约 4 次后焦点逃出面板**，焦点守卫未生效，尚未区分组件缺陷与测试写法；另观察到预览挂载即展开时焦点进入不稳定（两次结果不一致） | 2026-12-04 | 部分通过（发现 Tab 逃逸，待人工定性） |
| V16 | token 层 WCAG 对比度（Node 计算，不启动浏览器）：正文 16.33–19.56、次级文字 7.57–13.65、四种状态色 5.75–12.26，四组合全部达标；Skeleton 块 1.06–1.48、进度轨道 1.11–1.29，弱化程度合理；深色进度条原用主操作色，对轨道仅 2.51（base）/ 2.16（zhixing），低于 3:1，已新增 `comp.progress.bar.bg` 并在暗色改用品牌 300，现为 6.68 / 4.07。遮罩透明度 0.5 与设计值一致；遮罩观感与投影层次无法由数值判断 | 2026-12-07 | 部分通过（数值通过，观感待人工） |
| 评审补充 | 组件地图页把每个组件的预览都渲染在卡片里，而批次 3 的浮层预览默认展开、Toast / Notification 预览在挂载时自动弹一条，导致该页同时出现 Modal、Drawer 与两条提示，并把页面滚动锁死。叠加 `useScrollLock` 每个实例各自记录 `previousOverflow`，多个模态关闭顺序不同会把 `hidden` 残留回去，表现为关掉弹窗后仍然滚不动。已改为：预览默认关闭、提示只在点击后出现；`useScrollLock` 改为模块级引用计数，最后一个关闭时才还原 | 2026-12-04 | 已修复 |

## 4. 未通过的处理

- 自动化项失败：修实现，不改验收标准。
- 人工项失败：记录现象，回到对应组件修复后重跑全部自动化项。
- 未执行项：V11 需先提交并发版；V13 / V15 / V16 的剩余部分按 `specs/release-checklist.md` 在发版前人工执行，不阻塞代码合并。
- V15 的 Tab 逃逸定性（组件缺陷还是无头环境问题）经确认推迟，留到下次处理；在此之前 V15 保持「部分通过」，不得改记为通过。
