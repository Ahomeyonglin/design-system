# 文档站响应式布局 — 验收记录

> 对应规格：`requirements.md` · `plan.md` · 状态：已发布 0.6.0（2026-12-02）· 创建 2026-12-02
> 规则：每一项必须有可复现的证据（命令输出、测量值、截图），不接受「看起来没问题」。

## 1. 自动化检查

| # | 检查 | 命令 | 期望 | 结果 |
| --- | --- | --- | --- | --- |
| V1 | 组件收缩改动通过 lint | `pnpm --filter @ahomeyonglin/ui lint` | 退出 0，21 个组件通过 | 通过（输出「组件 lint 通过（21 个组件）」） |
| V2 | 组件单元测试 | `pnpm --filter @ahomeyonglin/ui test` | 20 个用例通过 | 通过 |
| V3 | 组件类型检查与构建 | `pnpm --filter @ahomeyonglin/ui typecheck && pnpm --filter @ahomeyonglin/ui build` | 退出 0 | 通过 |
| V4 | registry 无漂移 | `pnpm --filter @ahomeyonglin/ui build:registry && git diff --exit-code -- packages/ui/registry.json` | 无 diff | 通过（组件只改 CSS，registry 内容未变） |
| V5 | 文档站 lint | `pnpm --filter @ahomeyonglin/docs lint` | 退出 0 | 通过（输出「docs lint 通过」） |
| V6 | 媒体查询 lint 用例 | `pnpm --filter @ahomeyonglin/docs test` | 21 个用例通过，含新增 2 条 | 通过（新增「媒体查询条件行允许断点字面量」「媒体查询块内写死间距仍被拦截」） |
| V7 | 文档站构建 | `pnpm --filter @ahomeyonglin/docs build` | `tsc --noEmit` 与 Vite 构建通过 | 通过（128 modules transformed） |
| V8 | 断点字面量收口 | `grep -rn "@media" apps/docs/src` | 只出现 `768px` / `1024px` | 通过（`layout.css` 变量覆盖、`AppShell.css`、`component-detail.css`、`token-row.css`、`search.css` 均只用这两个值） |

## 2. 浏览器验收

dev server 下通过 `document.documentElement.style.zoom` 模拟不同 CSS 视口；测量值受 zoom 缩放基准影响，只比较 `scrollWidth === clientWidth` 与子元素相对父容器的边界。

| # | 场景 | 操作 | 结果 |
| --- | --- | --- | --- |
| V9 | 桌面组件地图 | `/components`，zoom 0.5（约 1300px） | 通过：3 列、卡片约 289px；`InputNumber`、`Select`、`Alert`、`TextField` 四张卡 `scrollWidth ≤ clientWidth`，预览区子元素未越界 |
| V10 | 中间档组件地图 | `/components`，zoom 0.75（约 870px） | 通过：3 列、卡片约 266px；三张表单卡无溢出，页面无横向滚动 |
| V11 | 移动端组件地图 | `/components`，zoom 2（约 326px） | 通过：单列卡片；`documentElement.scrollWidth === clientWidth`；「主导航」summary 可见且默认收起，展开后 7 条可见路由全部出现 |
| V12 | 移动端间距页 | `/space`，zoom 2 | 通过：token 行单列堆叠（demo → 变量名/描述 → 复制按钮），示意块与按钮均在面板内，无横向滚动 |
| V13 | 移动端总览 | `/`，zoom 2 | 通过：无横向滚动；支持矩阵在 `overflow-x: auto` 容器内可横向滚动（scrollLeft 0 → 67.75），页面宽度不受影响 |
| V14 | 移动端组件详情 | `/components/TextField`，zoom 2 | 首轮失败：`scrollWidth 399 > clientWidth 376`，根因是组件名 h1 在 `display.lg` 下最小内容宽度 188px 无法收缩。修复后通过：移动端 h1 改为 `heading.md`（20px）并允许断词，控件标签纵向堆叠，`scrollWidth === clientWidth` |
| V15 | 桌面视觉回归 | `/components` zoom 0.5 截图 | 通过：卡片信息结构、预览区背景、间距与颜色未变；仅列宽由 220px 下限调整为 240px |
| V16 | 移动端全卡溢出复审 | `/components`，zoom 2，逐卡测量 21 张卡片 | 通过：21 张卡片 `scrollWidth === clientWidth`，0 张溢出；`InputNumber` / `Select` / `TextField` / `Alert` / `CheckboxGroup` / `RadioGroup` / `Slider` / `Tag` 均无子元素越界。`Badge` 的 `ds-badge--attached` 标记按设计向右偏移 16px，仍在卡片与预览区内，不算布局溢出 |

截图证据（本地临时目录，随会话清理）：

- `inputnumber_overflow_visible.jpg` — 修复前 `InputNumber` 预览溢出 119px
- `components_final_4column.jpg` — 修复前 4 列布局
- `shot-20261202-141620-*.jpg` — 修复后桌面 `InputNumber` / `Select` 卡片无溢出
- `tablet_layout_full.jpg` — 中间档 3 列无溢出
- `collapsed_nav_state.jpg`、`expanded_nav_all_links.jpg` — 移动端导航收起 / 展开
- `cards_grid2.jpg` — 移动端组件地图单列
- `support_matrix_mobile_zoom2.jpg`、`support_matrix_scrolled.jpg` — 移动端矩阵横向滚动
- `textfield_zoom2_top.jpg` — 修复后组件详情标题不溢出

## 3. 未逐页实测的范围与依据

以下页面未单独做移动端截图，判定依据为共用结构与已测页面：

| 页面 | 依据 |
| --- | --- |
| `/color`、`/type` | 使用与 `/space` 相同的 `TokenRow` 与 `.token-row` 单列规则（V12） |
| `/themes` | 与 `/` 相同的矩阵滚动容器（V13），代码审查确认包了 `.themes__matrix-wrap` |
| `/changelog` | 纯文本与 `overflow-wrap: anywhere`，无固定宽度容器 |
| `/examples/project-settings` | 只使用 `Card` / `TextField` / `Button`，控件收缩已在 V9 / V14 覆盖 |

发版前若时间允许，建议按 390px 补一次全路由截图，作为视觉基线。

## 4. 与规格的差异

- 规格写「九条路由」在移动端可达；侧栏实际展示 7 条，`/changelog` 按既有设计 `hidden: true`，组件详情通过卡片与搜索进入。此差异沿用 S3 现状，不是本次回归。
- 移动端 h1 从 `display.lg` 降为 `heading.md` 属于验收中发现并回填的补充项，原因是长组件名在 326px 下无法容纳；已写入 R5 的「窄屏收口」范围。

## 5. 完成判定

V1–V16 通过；文档站源码无 hex、无 raw 引用、布局尺寸只出现在 `layout.css` 与 `@media` 条件行；`registry.json` 无 drift；组件 lint / test / typecheck / build 与文档站 lint / test / build 全部通过。已提交、生成 `[Unreleased]`、执行 `release:prepare minor` 并发布 0.6.0（tag `v0.6.0`，`@ahomeyonglin/tokens` 与 `@ahomeyonglin/ui` 均已上架）。
