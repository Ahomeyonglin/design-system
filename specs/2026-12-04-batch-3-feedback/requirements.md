# 批次 3 · 浮层与反馈组件 — 需求规格

> 状态：草案 v0.1 · 2026-12-04（待确认）
> 上游：`specs/2026-11-30-component-expansion/requirements.md` §6 批次 3、`specs/mission.md`、`specs/tech-stack.md`、`specs/roadmap.md` S5、根 `AGENTS.md`
> 前置：阶段 0 已完成（`Icon` 固定图标集、`src/lib/overlay` 浮层底座、meta v2、`elevation` / `z-index` / `motion` token）；批次 1、2 已发布

## 1. 目标与非目标

**目标**：补齐 10 个浮层与反馈组件，使页面能表达「就近说明、二次确认、阻断操作、全局提示、加载与结果」这五类反馈，不再内联实现浮层与提示。

**非目标**：圆形 `Progress`；`Notification` 的操作插槽与富内容；`Tooltip` 富文本；`Drawer` 四向与可调宽度；`Modal` 拖拽、全屏、嵌套多层；浮层动画编排库；任何组件自带业务文案。

## 2. 已确认决策

| 编号 | 决策 | 结论 |
| --- | --- | --- |
| D1 | 全局提示调用方式 | `ToastProvider` + `useToast()`、`NotificationProvider` + `useNotification()`；两个宿主共用 `src/lib/notice` 的队列与自动关闭逻辑，组件不自建全局单例 |
| D2 | 浮层尺寸 | 新增 `raw.size.200 / 300 / 400 / 500`，映射 `semantic.size.tooltip`（240）/ `notice`（360）/ `drawer`（400）/ `modal`（560）；组件内不出现宽度字面量 |
| D3 | `Progress` 范围 | 只做线形：有 `value` 显示百分比进度，无 `value` 显示不确定动画；圆形留到后续批次 |
| D4 | 模态底座 | `src/lib/overlay` 新增 `ModalSurface`（Floating UI 焦点捕获 + `useScrollLock` + `aria-modal` + Esc），`Modal` / `Drawer` 共用；`Toast` / `Notification` 不抢焦点，不使用模态底座 |
| D5 | `Tooltip` 与 `Popover` 边界 | `Tooltip` 只承载纯文本（`content: string`），hover / focus 触发，不可交互；`Popover` 承载任意 `ReactNode` 且可交互，click 触发 |
| D6 | 浮层受控 | 触发式浮层统一支持可选受控：`open?` + `onOpenChange?`，不传时由组件内部管理（Tooltip hover / focus，Popover / Popconfirm click）；不引入 `defaultOpen`，`open` 未传即非受控。`Modal` / `Drawer` 必须受控（`open` + `onClose`） |
| D7 | 文案 | 组件不含默认文案：`Popconfirm` 必须传 `confirmText` / `cancelText`，`Modal` / `Drawer` 必须传 `closeLabel`（关闭按钮的读屏名称）；引入 locale / ConfigProvider 后再考虑默认文案 |
| D8 | 动效与无障碍 | 进出场只用 `semantic.motion.*`；动画组件尊重 `prefers-reduced-motion: reduce`（降为无过渡）；`Modal` / `Drawer` 关闭后焦点回到触发元素 |

## 3. 组件清单

| 组件 | API 要点 | 备注 |
| --- | --- | --- |
| `Tooltip` | `content: string`（必填）、`placement?`（默认 `top`）、`open?`、`onOpenChange?`、`children`（单个可聚焦元素） | 默认 hover / focus 显示，Esc 关闭；传入 `open` 后由调用方控制；不接收交互内容 |
| `Popover` | `content: ReactNode`（必填）、`placement?`、`open?`、`onOpenChange?`、`children` | 默认 click 切换；Esc 与点击外部关闭；基于 `useOverlay` |
| `Popconfirm` | `title`（必填）、`description?`、`confirmText`（必填）、`cancelText`（必填）、`tone?`（默认 `danger`）、`onConfirm`、`open?`、`onOpenChange?`、`children` | 由 `Popover` + `Button` 组成；确认后自动关闭 |
| `Modal` | `open`、`onClose`、`title`（必填）、`closeLabel`（必填）、`children`、`footer?`、`dismissible?`（默认 `true`） | `role="dialog"` + `aria-modal`；遮罩用 `semantic.color.bg.scrim` |
| `Drawer` | `open`、`onClose`、`title`（必填）、`closeLabel`（必填）、`children`、`footer?`、`dismissible?` | 仅右侧滑出；宽度 `semantic.size.drawer` |
| `Toast` | 由 `useToast()` 调用：`show({ title, description?, tone?, duration? })`、`dismiss(id)` | 顶部居中；默认 3 秒自动关闭；同时最多 3 条，超出排队 |
| `Notification` | 由 `useNotification()` 调用：`show({ title, description?, tone?, duration? })`、`dismiss(id)` | 右上角堆叠；不自动抢焦点；默认 5 秒关闭 |
| `Progress` | `value?`（0–100）、`tone?`（`brand` / `success` / `warning` / `danger`，默认 `brand`）、`label?` | `role="progressbar"`；无 `value` 时为不确定动画；轨道厚度取 `semantic.space.inline.md` |
| `Result` | `tone?`（`info` / `success` / `warning` / `danger`，默认 `info`）、`title`（必填）、`description?`、`actions?` | 结果页静态块；图标来自 `Icon` 固定集合 |
| `Skeleton` | `lines?`（默认 1）、`circle?` | 行高取 `semantic.text.body.md` 的 line-height，圆形直径取 `semantic.size.control`；不暴露像素宽度 |

所有浮层类组件复用 `z-index.dropdown`（Tooltip / Popover），`z-index.overlay`（Modal / Drawer），`z-index.toast`（Toast / Notification）；投影分别用 `elevation.overlay` / `elevation.modal` / `elevation.toast`。

## 4. token 变更

| 类别 | 新增 | 取值 | 场景 |
| --- | --- | --- | --- |
| 尺寸 | `raw.size.200 / 300 / 400 / 500` → `semantic.size.tooltip` / `notice` / `drawer` / `modal` | 240 / 360 / 400 / 560 px | Tooltip 最大宽度、Toast 与 Notification 宽度、Drawer 宽度、Modal 宽度 |

- 不新增颜色：遮罩复用 `semantic.color.bg.scrim`，浮层背景复用 `surface-raised`，状态色复用 `status.*`。
- 不新增间距、排版 token：`Progress` 轨道厚度复用 `semantic.space.inline.md`（8px），`Skeleton` 行高复用 `semantic.text.body.md` 的 line-height。
- 需要在 `packages/tokens/src/raw.tokens.json` 与 `semantic.tokens.json` 同步新增，重建产物并执行 `UPDATE_SNAPSHOT=1 pnpm --filter @ahomeyonglin/tokens test`。
- 非颜色 token 展示页已扩展为「尺寸 · 投影 · 层级 · 动效」，新尺寸会自动出现在 `/space`，无需改页面。

## 5. 依赖与约束

- 浮层定位只走 `src/lib/overlay`；`Modal` / `Drawer` 只走新增的 `ModalSurface`，禁止组件内直接引用 `@floating-ui/react`。
- 状态模型：`open` 传入时组件完全受控，显隐只由 `open` 决定；未传入时内部管理，且触发行为不变（Tooltip 不响应 click，Popover / Popconfirm 不响应 hover）。
- 全局提示的队列、计时、去重放在 `src/lib/notice`，宿主组件只负责渲染与无障碍区域（`role="status"` / `aria-live`）。
- 组件间单向依赖：`Popconfirm` 消费 `Popover` + `Button`，`Result` / `Popconfirm` 消费 `Icon`；不得反向。
- 图标只能使用现有集合：`close`、`info`、`success`、`warning`、`error`，本批不新增图标。
- 每个组件产出三件套 + `component.meta.json`（`schemaVersion: 2`），并登记文档站预览。
- 焦点管理：`Modal` / `Drawer` 打开时焦点进入面板，关闭后还原到触发元素；`Toast` / `Notification` 不移动焦点。

## 6. 验收

见 `validation.md`。自动化覆盖注册、lint、类型、产物、预览完整性与 token 快照；人工项只保留键盘 / 焦点行为与四种主题组合配色。
