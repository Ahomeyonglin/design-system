# 批次 4 · 导航与数据展示组件 — 需求规格

> 状态：已确认 v1.0 · 2026-12-09
> 上游：`specs/2026-11-30-component-expansion/requirements.md` §6 批次 4、`specs/mission.md`、`specs/tech-stack.md`、`specs/roadmap.md` S5、根 `AGENTS.md`、`packages/ui/AGENTS.md`
> 前置：阶段 0 已完成（`Icon` 固定集合、`src/lib/overlay`、meta v2、`elevation` / `z-index` / `motion` token）；批次 1、2、3 已随 v0.7.0 发布；`registry.json` 当前 30 个组件
> 确认记录：2026-12-09 用户确认 Q1 统一 44px、Q2 `Tab` 含面板、Q3 `Steps` 只做横向；Q4 保留待确认，默认按 §7 方案 A 执行

## 1. 目标与非目标

**目标**：补齐 10 个导航与数据展示组件，使中后台的「同页多视图、多步流程、位置导航、长列表分页、只读字段、统计数值、折叠分组、时间流」不再需要页面内联实现。

**非目标**：
- `Table` 的排序、筛选、选择列、展开行、固定列、固定表头、行内编辑、拖拽列宽、虚拟滚动、服务端分页联动（分页由 `Pagination` 组合完成）。
- `Tabs` 的关闭标签、新增标签、竖向排列、标签溢出滚动控制按钮（只允许容器横向滚动）。
- `Steps` 的竖向排列与步骤内跳转；`Timeline` 的反向排列与自定义节点渲染。
- `Collapse` 的手风琴互斥模式、嵌套面板；`Descriptions` 的 `bordered` 边框形态与单元格 `span` 合并。
- `Statistic` 的精度格式化、千分位、倒计时、趋势图；`Pagination` 的每页条数选择器、快速跳页输入框。
- 本批不新增图标、不引入第三方依赖、不新增组件级文案常量。

## 2. 已确认决策

| 编号 | 决策 | 结论 |
| --- | --- | --- |
| D1 | 组合还是配置 | 有「子项集合」语义的组件用子组件组合（`Tabs` + `Tab`、`Collapse` + `CollapseItem`）；纯只读展示用数据数组（`Breadcrumb.items`、`Steps.items`、`Timeline.items`、`Descriptions.items`、`Table.columns` / `data`）。不混用两套 API |
| D2 | `Tabs` 职责 | `Tabs` 同时渲染标签栏与当前面板；`Tab` 的 `children` 即面板内容。键盘用 `role="tablist"` + 左右方向键 + Home / End，面板 `role="tabpanel"` 并带 `aria-labelledby` |
| D3 | `Segmented` 与 `Tabs` 边界 | `Segmented` 是同一数据的不同视图 / 密度切换，语义为互斥选择（`role="radiogroup"`，方向键切换，选中即生效）；`Tabs` 是内容分区导航。两者边界写入各自 meta 的 `whenNotToUse` |
| D4 | `Breadcrumb` 分隔与当前项 | 分隔符固定为文本斜杠（不暴露 `separator` prop）；最后一项渲染为纯文本并带 `aria-current="page"`，其余项用 `Link` |
| D5 | `Pagination` 省略规则 | 只渲染首页、末页、当前页 ±1，其余折为省略号；省略号不可聚焦、不响应点击。`Pagination` 不接管数据请求与总数换算，`pageCount` 由调用方给出 |
| D6 | `Table` 薄契约 | 只接收 `columns` / `data` / `rowKey` / `loading` / `empty`；无排序、无筛选、无选择、无分页、无行点击（Q4 未确认前按无行点击实现）。`loading` 为 `true` 时保留表头、表体渲染 3 行 `Skeleton`；无数据时渲染 `empty`，未传则为 `Empty` |
| D7 | `Table` 别名与对齐 | `columns[].align` 支持 `start` / `center` / `end`，默认 `start`；不提供列宽参数，列宽由内容与 `table-layout: auto` 决定，窄屏由容器横向滚动 |
| D8 | `Collapse` 状态 | 受控 `openKeys: string[]` + `onChange`，支持同时展开多个；不做非受控与手风琴。触发器用原生 `button`，带 `aria-expanded` / `aria-controls` |
| D9 | `Tabs` / `Segmented` / `Collapse` 状态 | 与批次 2、3 的受控约定一致：`value` / `openKeys` 必须传入，组件不维护内部选中态；不引入 `defaultValue` / `defaultOpenKeys` |
| D10 | 状态色用法 | `Timeline.tone` 与既有 `Alert.tone` 同集合（`neutral` / `info` / `success` / `warning` / `danger`），`neutral` 用 `border.strong` + `text.secondary`，其余用 `status.*`；`Steps` 的完成态用品牌色，不引状态色 |
| D11 | 数值排版 | `Statistic` 数值消费 `semantic.text.display.lg`，CSS 加 `font-variant-numeric: tabular-nums`（非视觉值字面量，允许）；`value` 只做 `String(value)` 透传，不做本地化格式 |
| D12 | 文案 | 组件不含默认文案：`Pagination` 必须传 `label`（导航读屏名称）、`prevLabel`、`nextLabel`；`Breadcrumb` 必须传 `label`；`Table.empty` 需要文案时由调用方通过 `empty` 传入 |
| D13 | 类型与数据 | 表格行类型为 `Record<string, unknown>`，`rowKey: (row) => string`；`Tabs` / `Collapse` 的 `value` 为 `string`；`Steps.current` 为 0 基下标 |

## 3. 组件清单

| 组件 | category | API 要点 | 依赖 | 备注 |
| --- | --- | --- | --- | --- |
| `Tabs` | navigation | `value: string`、`onChange`、`children`（`Tab`） | — | 标签栏高度 `semantic.size.control`；选中项文字 `text.primary` + 2px 品牌色下划线，未选中 `text.secondary`；面板不带额外内边距 |
| `Tab` | navigation | `value: string`、`label: ReactNode`、`children`、`disabled?` | `Icon`（如需） | 仅可在 `Tabs` 内使用，脱离时抛错（与 `Radio` 一致） |
| `Segmented` | display | `value: string`、`onChange`、`options: { value, label, disabled? }[]` | — | 容器高 44px、`radius.control`、背景 `bg.subtle`；选中块 `bg.surface` + `border.default` |
| `Breadcrumb` | navigation | `label: string`（导航读屏名称，必填）、`items: { label: ReactNode; href?: string }[]` | `Link` | 分隔符 `text.tertiary`；最后一项不可点击 |
| `Pagination` | navigation | `page: number`、`pageCount: number`、`onChange`、`label`、`prevLabel`、`nextLabel`、`disabled?` | `Icon` | 页码与翻页按钮用原生 `button` + ghost token 样式（`Button` 不接收 `aria-current` / `aria-label`，不复用）；当前页用 `action.secondary` 态；上一页 / 下一页到达边界时禁用；`nav` + 列表语义 |
| `Steps` | navigation | `items: { key: string; title: ReactNode; description?: ReactNode }[]`、`current: number` | `Icon`（`check`） | 横向；完成 / 进行中 / 未开始三态；连接线 `border.subtle`；序号圆点尺寸 `semantic.size.marker` |
| `Table` | display | `columns: { key: string; header: ReactNode; render?: (row) => ReactNode; align?: 'start' \| 'center' \| 'end' }[]`、`data: Row[]`、`rowKey`、`loading?`、`empty?` | `Skeleton`、`Empty` | 表头 `bg.subtle` + `text.label.md`；行分隔 `border.subtle`；单元格内边距 `space.inset.sm`；原生 `<table>` |
| `Descriptions` | display | `items: { key?: string; label: ReactNode; value: ReactNode }[]`、`columns?: 1 \| 2`（默认 `2`） | — | `<dl>` / `<dt>` / `<dd>`；窄屏（<768px）强制单列 |
| `Collapse` | display | `openKeys: string[]`、`onChange` | `Icon`（`chevron-down`） | 面板间 1px 分隔线；展开动画只用 `semantic.motion.*`，`prefers-reduced-motion: reduce` 下无过渡 |
| `CollapseItem` | display | `value: string`、`title: ReactNode`、`children`、`disabled?` | — | 仅可在 `Collapse` 内使用，脱离时抛错 |
| `Timeline` | display | `items: { key: string; title: ReactNode; description?: ReactNode; time?: ReactNode; tone?: 'neutral' \| 'info' \| 'success' \| 'warning' \| 'danger' }[]` | — | 圆点直径 `semantic.size.indicator` + `radius.circle`；竖线 1px `border.subtle` |
| `Statistic` | display | `label: ReactNode`、`value: string \| number`、`prefix?`、`suffix?` | — | 标签 `text.label.md` + `text.secondary`；数值 `text.display.lg` + `text.primary` |

所有可聚焦控件的点击区域不小于 44px；`Tabs` 标签、`Segmented` 选项、`Collapse` 标题、`Pagination` 页码按钮均以 `semantic.size.control` 为最小高度或最小宽度。

## 4. token 变更

| 类别 | 新增 | 取值 | 场景 |
| --- | --- | --- | --- |
| 尺寸 | `raw.size.050` → `semantic.size.marker` | 24 px | `Steps` 序号圆点直径；后续 `Timeline` 之外的标记类组件复用 |

- 不新增颜色、间距、排版、投影 token：
  - 表头底色 `semantic.color.bg.subtle`，行分隔 `semantic.color.border.subtle`，选中态 `semantic.color.action.secondary.*`，品牌下划线 `semantic.color.action.primary.bg`，状态圆点 `semantic.color.status.*`。
  - 单元格内边距 `semantic.space.inset.sm`，组件间距 `semantic.space.stack.*`，圆角 `semantic.radius.control` / `surface`。
  - 数值排版 `semantic.text.display.lg`，标签 `semantic.text.label.md`，正文 `semantic.text.body.sm`。
- 允许的字面量尺寸仅 `1px`（表格行分隔、时间轴竖线、折叠面板分隔）与 `2px`（Tabs 选中下划线），与 `requirements.md §7` 一致。
- 新增 token 需同步 `packages/tokens/src/raw.tokens.json` 与 `semantic.tokens.json`，重建产物并执行 `UPDATE_SNAPSHOT=1 pnpm --filter @ahomeyonglin/tokens test`；`/space` 页会自动展示新尺寸。
- 若实现阶段发现缺少其他语义 token，先改本规格再补 token，不在组件内写死值。

## 5. 依赖与约束

- 组件写入 `packages/ui/src/components/<PascalCase>/`，三件套齐全；`Tab` / `CollapseItem` 与 `Radio` 同处理：独立目录、独立 meta，脱离父容器使用时抛错。
- 组件间依赖单向，只 import 组件与类型：`Pagination` → `Icon`（页码按钮为原生 `button`，不复用 `Button`，因为 `Button` 不接受 `aria-current` / `aria-label`）；`Breadcrumb` → `Link`；`Table` → `Skeleton` / `Empty`；`Steps` / `CollapseItem` → `Icon`。禁止循环依赖与读取对方私有模块。
- 图标只能取现有集合：`chevron-down`、`chevron-left`、`chevron-right`、`check`、`close`、`more`。本批不新增图标，不改 ADR-0019 的固定集合。
- 全部组件不暴露 `className` / `style`，不暴露 `size`；样式只引用 `semantic.*`（含 `comp.*` 若确有必要，需先改规格）。
- 新增 5 个组件目录需同步 `packages/ui/package.json` 的 `exports`，共 12 个入口（含 `Tab` / `CollapseItem`）。
- `component.meta.json` 用 `schemaVersion: 2`，`whenToUse` / `whenNotToUse` / `related` 齐全；`Segment` / `Tabs` 必须互写 `whenNotToUse`，`Pagination` 与 `Table` 互写，`Collapse` 与 `Descriptions` 不互写但各自指向更合适的组件。
- 文档站 `apps/docs/src/lib/previews.tsx` 为本批 12 个组件登记预览；预览需体现可切换状态（`Tabs` 选中项、`Steps` 当前步、`Table` 加载 / 空态、`Collapse` 展开、`Pagination` 页码），不得登记 `NO_PREVIEW`。
- category 只用现有分类：`navigation`（`Tabs`、`Tab`、`Breadcrumb`、`Pagination`、`Steps`）、`display`（`Segmented`、`Table`、`Descriptions`、`Collapse`、`CollapseItem`、`Timeline`、`Statistic`）。
- 无障碍：`Table` 用原生 `<table>` + `<th scope="col">`；`Descriptions` 用 `<dl>`；`Steps` 用有序列表；`Pagination` 用 `<nav>` + `aria-current="page"`；`Collapse` 触发器具 `aria-expanded` / `aria-controls`；`Tabs` 与 `Segmented` 的选中件均需可键盘到达。

## 6. 验收

自动化（`validation.md` 逐项回填证据）：

- `pnpm --filter @ahomeyonglin/ui lint`：12 个组件全部通过硬编码 / `raw` / 弃用 token / 图标名称检查。
- `pnpm --filter @ahomeyonglin/ui typecheck && build`：`dist` 含 12 个组件目录的 JS / `.d.ts` / CSS。
- `pnpm --filter @ahomeyonglin/ui build:registry`：diff 只含本批 12 个组件，排序稳定。
- `pnpm --filter @ahomeyonglin/docs lint && test && build`：预览完整性通过，分类 chunk 未回流主包。
- `pnpm --filter @ahomeyonglin/tokens test`：新增 `semantic.size.marker` 后快照一致。

人工（发版前按 `specs/release-checklist.md` 执行）：

- light / dark × base / zhixing 四组合下：表头与行分隔、Tabs 选中下划线、Segmented 选中块、Steps 完成态、Timeline 五种 `tone`、Pagination 当前页均可辨识，文字对比度达标。
- 键盘：`Tabs` 左右方向键与 Home / End；`Segmented` 方向键；`Collapse` Enter / Space 展开且焦点不丢；`Pagination` Tab 顺序合理且省略号不可聚焦。
- 窄屏：768px 与 375px 下 `Table` 容器横向滚动、页面本身不横向溢出；`Descriptions` 降为单列；`Tabs` 标签栏可横向滚动。

## 7. 未决项

| # | 问题 | 候选 | 结论 |
| --- | --- | --- | --- |
| Q1 | `Pagination` 页码按钮尺寸 | A. 统一 44px（`semantic.size.control`），零新 token；B. 新增紧凑尺寸 token（32px） | 已确认 A（2026-12-09） |
| Q2 | `Tabs` 是否承载面板内容 | A. `Tab` 含 `children` 作为面板；B. 只做标签栏，内容由页面按 `value` 自行渲染 | 已确认 A（2026-12-09），写入 D2 |
| Q3 | `Steps` 是否需要竖向 | A. 本批只横向；B. 同时提供 `orientation` | 已确认 A（2026-12-09），写入 §1 非目标 |
| Q4 | `Table` 是否需要行点击 | A. 不做，交互放在单元格 `render` 内的 `Link` / `Button`；B. 增加 `onRowClick` | 已确认 A（2026-12-09），写入 D6 |
