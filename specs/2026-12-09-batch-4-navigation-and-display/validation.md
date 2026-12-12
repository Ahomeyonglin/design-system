# Validation — 批次 4 · 导航与数据展示组件

> 对应规格：`requirements.md`（v1.0）· `plan.md`
> 状态：自动化项通过；人工项 V13–V16 **未在发版前执行**，已随批次 4 发版上线，结论待补（见 §6）· 更新 2026-12-12
> 规则：每一项必须有可复现证据（命令输出、产物片段、截图），不接受「看起来没问题」。

## 1. 自动化检查

| # | 检查 | 命令 / 操作 | 期望 |
| --- | --- | --- | --- |
| V1 | token 新增 | `pnpm --filter @ahomeyonglin/tokens build` | `semantic.size.marker` 出现在四个主题组合中，值为 24px |
| V2 | token 快照 | `UPDATE_SNAPSHOT=1 pnpm --filter @ahomeyonglin/tokens test` 后再 `pnpm --filter @ahomeyonglin/tokens test` | 23 pass / 0 fail，快照与产物一致 |
| V3 | 组件 lint | `pnpm --filter @ahomeyonglin/ui lint` | 43 个组件通过，无硬编码 / `raw` / 弃用 token / 未登记图标名 |
| V4 | 类型 | `pnpm --filter @ahomeyonglin/ui typecheck` | 通过 |
| V5 | 产物 | `pnpm --filter @ahomeyonglin/ui build` | `dist/components` 含 12 个新目录，各含 JS / `.d.ts` / CSS |
| V6 | registry 范围 | `pnpm --filter @ahomeyonglin/ui build:registry && git diff packages/ui/registry.json` | diff 只新增 12 个组件，既有条目无变化 |
| V7 | 折页逻辑 | `pnpm --filter @ahomeyonglin/ui test` | 含 `pagination.test` 5 项与 `batch4.test` 3 项，全部通过 |
| V8 | 三件套与 meta | `batch4.test.mjs` | 12 个目录只含三件套；meta 均为 schemaVersion 2 且三段说明齐全 |
| V9 | 预览完整性 | `pnpm --filter @ahomeyonglin/docs test` | 21 pass / 0 fail，无 `NO_PREVIEW` |
| V10 | 文档站 lint | `pnpm --filter @ahomeyonglin/docs lint` | 通过 |
| V11 | 文档站构建 | `pnpm --filter @ahomeyonglin/docs build` | 成功；`navigation` / `display` 各自产出 chunk，未回流主包 |
| V12 | 导出入口 | `packages/ui/package.json` | `exports` 43 条，新增 12 条指向 `dist/components/<PascalCase>` |
| V17 | 运行时冒烟 | `pnpm --filter @ahomeyonglin/docs preview --port 4180` 后打开 `/#/components/tabs` 与 `/#/components/table` | Tabs 默认选中「概览」并可切到「成员」；Table 渲染 4 列 3 行，切到 loading 显示骨架、empty 显示空态；控制台无错误 |

## 2. 人工验收（发版前）

| # | 检查 | 期望 |
| --- | --- | --- |
| V13 | 四组合配色 | light / dark × base / zhixing 下表头与行分隔、Tabs 选中下划线、Segmented 选中块、Steps 完成态、Timeline 五种 tone、Pagination 当前页均可辨识，文字对比度达标 |
| V14 | 键盘 | Tabs 左右方向键与 Home / End；Segmented 方向键；Collapse Enter / Space 展开且焦点不丢；Pagination 省略号不可聚焦 |
| V15 | 窄屏 | 768px 与 375px 下 Table 容器横向滚动、页面不横向溢出；Descriptions 降为单列；Tabs 标签栏可横向滚动 |
| V16 | 观感 | 44px 的 Tabs / Pagination 在真实页面中的密度是否可接受；不可接受时先改 `requirements.md` 再调 token |

## 3. 实现期偏差记录

| 项 | 规格原文 | 实际实现 | 原因 |
| --- | --- | --- | --- |
| Pagination 依赖 | 「页码按钮用 `Button` ghost」 | 原生 `button` + ghost token 样式，依赖只剩 `Icon` | `Button` 不接受 `aria-current` / `aria-label`，复用会导致当前页与读屏名称无法表达；不改 `Button` 的 API 以免为单一场景预埋参数 |
| Breadcrumb 文案 | `items` 即可 | 增加必填 `label` | 组件不内置文案；`nav` 需要读屏名称 |
| Pagination 折页位置 | 组件文件内纯函数 | `src/lib/pagination/build-page-items.ts` | 与 `form-group` / `notice` 一致，纯逻辑放 `src/lib` 才可被 `node --test` 直接导入 |
| Collapse 收起态 | `grid-template-rows: 0fr` | `minmax(0, 0fr)` + 面板 `overflow: hidden` | 内容区含 `padding-block-end`，自动最小尺寸使折叠后仍占 12px 并漏出文字；显式 `minmax(0, …)` 后才真正归零 |
| Steps / Timeline 宽度 | 未约定 | 增加 `inline-size: 100%` | 文档站预览容器是居中 flex，块级组件会缩到内容宽度导致标题折行；真实页面为块级 100%，显式声明后预览与页面一致 |

## 4. 证据记录

| 项 | 证据 | 执行日期 | 结果 |
| --- | --- | --- | --- |
| V1 | `packages/tokens/dist/theme-light.css` 含 `--semantic-size-marker: var(--raw-size-050)`；四个组合各 179 个 token | 2026-12-09 | 通过 |
| V2 | `tokens test` 23 pass / 0 fail；`UPDATE_SNAPSHOT=1` 后快照更新，`build.test` 计数断言由 177 改为 179 | 2026-12-09 | 通过 |
| V3 | `组件 lint 通过（43 个组件）` | 2026-12-09 | 通过 |
| V4 | `tsc --noEmit` 无输出 | 2026-12-09 | 通过 |
| V5 | `dist/components` 列出 Breadcrumb / Collapse / CollapseItem / Descriptions / Pagination / Segmented / Statistic / Steps / Tab / Table / Tabs / Timeline | 2026-12-09 | 通过 |
| V6 | `git diff registry.json` 的 `+ "id"` 行为 12 个新组件，无 `-` 行 | 2026-12-09 | 通过 |
| V7 | `ui test` 37 pass / 0 fail，含 5 项折页与 3 项批次 4 结构检查 | 2026-12-09 | 通过 |
| V8 | `batch4.test` 三项全部通过 | 2026-12-09 | 通过 |
| V9 | `docs test` 21 pass / 0 fail | 2026-12-09 | 通过 |
| V10 | `docs lint 通过` | 2026-12-09 | 通过 |
| V11 | `docs build` 输出 `navigation-*.js 6.43 kB`、`display-*.js 6.99 kB` 独立 chunk | 2026-12-09 | 通过 |
| V12 | `package.json` exports 43 条，12 条新入口类型指向 `dist/components/<PascalCase>/<PascalCase>.d.ts` | 2026-12-09 | 通过 |
| V17 | 浏览器实测：Tabs 页面 `role="tablist"` 三个标签，点击「成员」后面板文案切换；Table 页面 4 列 3 行，loading 渲染 `ds-skeleton__block`、empty 渲染 `ds-empty`；两次 `browser_console_messages` 均为空 | 2026-12-09 | 通过 |

## 5. 观感检查记录（light / base，2026-12-09）

| 组件 | 结论 | 证据 |
| --- | --- | --- |
| Collapse | 修复后通过 | 初检发现收起后面板 `offsetHeight` 为 12px、文字漏出；改为 `minmax(0, 0fr)` 并给面板加 `overflow: hidden` 后复测 `offsetHeight` 为 0，无文字可见；展开动画 0.2s、chevron 旋转 180° 正常 |
| Steps | 修复后通过 | 修复前 `.ds-steps` 宽 284px、三项各 84px 导致标题折行；加 `inline-size: 100%` 后宽 516px、三项各 161.34px、间距 16px；序号圆点 24px、连接线 `top` 465.5 与圆点中心 466 对齐；完成段品牌色、当前步 2px 品牌环、未开始灰色 |
| Timeline | 通过 | 三个圆点均 8px 正圆，`neutral` / `info` / `warning` 三色可辨；竖线 1px 连续、最后一项无竖线；补 `inline-size: 100%` 避免预览内缩 |
| Pagination | 通过 | 页码为上一页、1、2、3、4、…、12、下一页；按钮均 44×44；当前页 3 有 `aria-current="page"` 与品牌色边框；点击 4 后高亮移动、省略号保留；无控制台错误 |

未覆盖：dark / zhixing 配色、键盘路径、768px 与 375px 窄屏、整体 44px 密度观感仍待发版前人工执行。

## 6. 未关闭项（已随批次 4 发版上线，结论待补）

> 本批内容已随批次 4 发版上线，但下表人工项在发版前**没有执行**。`validation.md` 是验收证据，不是愿望清单：补做前保持「未执行」，不得改记为通过；完成后把证据回填本表，并同步关闭 `specs/roadmap.md` 的遗留项 `L2`。

| # | 检查 | 当前状态 | 补做方式 |
| --- | --- | --- | --- |
| V13 | 四组合配色 | 未执行（仅 light / base 走过 §5） | `pnpm --filter @ahomeyonglin/docs dev`，逐页切换 light / dark × base / zhixing，核对表头与行分隔、Tabs 选中下划线、Segmented 选中块、Steps 完成态、Timeline 五种 `tone`、Pagination 当前页的可辨识度与文字对比度 |
| V14 | 键盘 | 未执行 | Tabs 左右方向键与 Home / End；Segmented 方向键；Collapse Enter / Space 展开且焦点不丢；Pagination 省略号不可聚焦 |
| V15 | 窄屏 | 未执行 | DevTools 分别设 768px、375px：Table 容器横向滚动、页面不横向溢出；Descriptions 降为单列；Tabs 标签栏可横向滚动 |
| V16 | 44px 密度观感 | 未执行 | 在真实中后台页面（非文档站预览）判断 Tabs / Pagination 的密度；不可接受时先改 `requirements.md` 再调 token，不在组件内局部改尺寸 |
| V17 | 运行时冒烟 | 通过（2026-12-09，见 §4） | — |

风险提示：本批 12 个组件已在未完成人工验收的情况下公开发布，`L2` 关闭前不得把「批次 4 已完成」当作可引用的定论。
