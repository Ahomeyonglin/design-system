# 批次 4 · 导航与数据展示组件 — 实施计划

> 上游：`requirements.md`（本目录，v1.0）、`specs/2026-11-30-component-expansion/plan.md`
> 目标版本：0.8.0（minor）

## 1. 分支与提交

- 从 `main` 切 `feat/batch-4-navigation-and-display`，一个功能一个分支。
- 提交按主题拆分，标题遵循 `type(scope): 描述`：
  - `feat(tokens): 新增 marker 尺寸 token`
  - `feat(ui): 新增 Tabs、Tab 与 Segmented`
  - `feat(ui): 新增 Breadcrumb 与 Pagination`
  - `feat(ui): 新增 Steps 与 Timeline`
  - `feat(ui): 新增 Table、Descriptions 与 Statistic`
  - `feat(ui): 新增 Collapse 与 CollapseItem`
  - `chore(ui): 更新 registry 与文档站预览`
  - `docs(repo): 回填批次 4 验收证据`
  - 发版时按 `pnpm changelog:write` → `pnpm release:prepare minor` 执行，目标版本 0.8.0。

## 2. 实施顺序

每个组件按 `.trae/skills/component-sync/SKILL.md` 的三件套流程执行：建目录 → 实现 → 样式 → meta → `build:registry` → lint。

1. **token 先行**：`raw.size.050`（24px）→ `semantic.size.marker`；重建产物并 `UPDATE_SNAPSHOT=1` 更新快照，单独提交。
2. **Tabs / Tab**：`Tabs` 负责 `role="tablist"`、选中态与面板渲染；`Tab` 只声明 `value` / `label` / `children`，通过 Context 领取选中态与 id；左右方向键与 Home / End 用同一套焦点移动；`Tab` 脱离 `Tabs` 时抛错（复用 `form-group` 的错误模式）。
3. **Segmented**：`role="radiogroup"` + 方向键；容器 44px、`bg.subtle`，选中块 `bg.surface` + `border.default`；`options` 数组驱动，不做选项插槽。
4. **Breadcrumb**：`items` 渲染 `Link` 链，末项纯文本 + `aria-current="page"`；分隔符为文本斜杠，颜色 `text.tertiary`。
5. **Pagination**：折页逻辑放 `src/lib/pagination/build-page-items.ts`（纯函数，`ui test` 覆盖边界），`Pagination` 只负责渲染；`page` / `pageCount` 计算「首页 + 当前 ±1 + 末页」并插入省略号；页码与翻页按钮用原生 `button` + ghost token 样式（`Button` 不支持 `aria-current` / `aria-label`），当前页用 `action.secondary` 视觉；上一页 / 下一页分别用 `Icon` 的 `chevron-left` / `chevron-right`，边界禁用。
6. **Steps**：有序列表 + 序号圆点（`size.marker`）；`current` 之前完成态显示 `check` 图标、当前步品牌色、之后未开始；连接线 1px `border.subtle`，完成段用品牌色。
7. **Table**：原生 `<table>`；表头 `bg.subtle` + `text.label.md`、`<th scope="col">`；`loading` 时保留表头、表体渲染 3 行 `Skeleton`；无数据渲染 `empty` 或 `Empty`；容器 `overflow-x: auto`，单元格不写死宽度。
8. **Descriptions**：`<dl>` 网格，`columns` 为 1 / 2（默认 2），`<768px` 媒体查询强制单列（尺寸类布局值允许出现在 `@media` 条件行与组件 CSS 的断点判断，与文档站 lint 口径一致）。
9. **Collapse / CollapseItem**：`Collapse` 通过 Context 下发 `openKeys` / `toggle` / `disabled`；`CollapseItem` 用原生 `button` 触发，`aria-expanded` / `aria-controls`，面板用 `grid-template-rows: 0fr → 1fr` 过渡，动画只写在 `prefers-reduced-motion: no-preference` 内；`CollapseItem` 脱离 `Collapse` 时抛错。
10. **Timeline**：列表布局，圆点 `size.indicator` + `radius.circle`，`tone` 映射 `status.*`，`neutral` 用 `border.strong` + `text.secondary`；竖线 1px `border.subtle`，最后一项不画线。
11. **Statistic**：`label` + 数值块；数值 `text.display.lg` + `font-variant-numeric: tabular-nums`；`prefix` / `suffix` 与数值同一基线，颜色 `text.secondary`。
12. **收口**：`exports` 增加 12 条；`build:registry`；`PREVIEW_IDS` 与 `previewStates` 登记（`Tabs` 选中、`Steps` 当前步、`Table` loading / empty、`Collapse` 展开、`Pagination` 页码）；`packages/ui/AGENTS.md` 补两条跨组件边界（`Tabs` vs `Segmented`、`Table` 与 `Pagination` 组合），只写边界不抄 API；`validation.md` 逐项回填；发版后更新根 `AGENTS.md` §3 的批次状态。

## 3. 文件清单（预估）

| 类型 | 位置 |
| --- | --- |
| token | `packages/tokens/src/raw.tokens.json`、`semantic.tokens.json`、`packages/tokens/tests/__snapshots__/` |
| 组件 | `packages/ui/src/components/<PascalCase>/` 三件套 × 12 |
| 底座 | `packages/ui/src/lib/tab-group/`、`packages/ui/src/lib/collapse-group/`、`packages/ui/src/lib/pagination/build-page-items.ts` |
| 生成物 | `packages/ui/registry.json`（脚本产出） |
| 导出 | `packages/ui/package.json` 的 `exports`（12 条） |
| 预览 | `apps/docs/src/lib/preview-registry.ts`、`apps/docs/src/lib/previews/navigation.tsx`、`apps/docs/src/lib/previews/display.tsx` |
| 规则 | `packages/ui/AGENTS.md`（两条跨组件边界） |
| 规格 | `specs/2026-12-09-batch-4-navigation-and-display/validation.md` |

## 4. 验证命令

```bash
pnpm --filter @ahomeyonglin/tokens build
UPDATE_SNAPSHOT=1 pnpm --filter @ahomeyonglin/tokens test
pnpm --filter @ahomeyonglin/ui lint
pnpm --filter @ahomeyonglin/ui test
pnpm --filter @ahomeyonglin/ui typecheck
pnpm --filter @ahomeyonglin/ui build
pnpm --filter @ahomeyonglin/ui build:registry
pnpm --filter @ahomeyonglin/docs lint
pnpm --filter @ahomeyonglin/docs test
pnpm --filter @ahomeyonglin/docs build
pnpm commit:check
pnpm changelog:check
pnpm release:check
```

## 5. 风险与应对

| 风险 | 应对 |
| --- | --- |
| 44px 的 Tabs / Pagination 视觉偏大，与 Ant 观感差异明显 | 已由 Q1 确认为规则内取舍；预览与人工验收记录实际观感，若确认不可接受，先改 `requirements.md` 再调 token，不在组件内局部改尺寸 |
| `Table` 窄屏横向滚动带动整页溢出 | 组件根节点 `max-inline-size: 100%` + 内层滚动容器，与批次 2、3 的窄屏收口一致；375px 下实测页面不出现横向滚动条 |
| `Collapse` 高度动画在内容异步变化时跳变 | 用 `grid-template-rows` 过渡而非测量高度，内容变化时无需重算；减弱动效下直接无过渡 |
| 受控组件忘记传 `value` / `openKeys` 导致「点了没反应」 | 类型上 `value` / `openKeys` 为必填，无默认值；meta 的 `whenToUse` 写明受控要求 |
| `Pagination` 省略号边界算错 | 折页逻辑抽为 `src/lib/pagination` 的纯函数，`ui test` 覆盖 `pageCount` 1 / 5 / 100 与当前页首尾、越界收敛 |
| 12 个入口同时更新 `exports` 与 registry 易漏 | 收口阶段一次性改 `package.json` 与预览登记，`build:registry` 后核对 diff 只含本批 12 项 |
| 新增 `size.marker` 影响快照 | token 单独提交，快照与 `/space` 展示确认后再动组件 |
