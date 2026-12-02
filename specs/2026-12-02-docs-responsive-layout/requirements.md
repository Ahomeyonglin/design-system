# 文档站响应式布局 — 需求规格

> 状态：已确认 v1.0 · 2026-12-02（D2 移动端 `<details>` 默认收起、D5 平板保留侧栏已由用户确认）
> 上游：根 `AGENTS.md`、`specs/mission.md`、`specs/tech-stack.md`、`specs/roadmap.md`
> 关联：`specs/2026-11-20-docs-site-and-page-assembly/requirements.md` D22 / D23 与 R11；本规格取代 D23 的「只保证 ≥1024px」边界，D22 的 `--docs-*` 例外继续有效

## 1. 问题

`/components` 在 1024–1300px 视口下卡片内容压到相邻卡片上，同时文档站没有任何断点，窄屏直接失去可用性。

| 现状 | 证据 | 后果 |
| --- | --- | --- |
| 卡片网格 `repeat(auto-fit, minmax(220px, 1fr))`，内容区宽 992px 时落成 3 列 | [components.css](../../apps/docs/src/sections/components.css#L1-L5) | 1024px 视口下卡片约 227px，预览区内宽约 147px |
| 预览只做居中，不约束子项宽度 | [components.css](../../apps/docs/src/sections/components.css#L8-L20) | 控件按最小内容宽度撑破卡片 |
| `InputNumber` / `Select` 根节点没有宽度收口 | [InputNumber.css](../../packages/ui/src/components/InputNumber/InputNumber.css#L1-L4)、[Select.css](../../packages/ui/src/components/Select/Select.css#L1-L4) | 实测 1000px 级视口：`InputNumber` 预览溢出 119px、`Select` 溢出 39px |
| 全站只有一条 `prefers-reduced-motion` 媒体查询 | `grep -rn "@media" apps/docs/src` | 无断点、无降级路径 |
| 侧栏固定 248px、不可折叠 | [AppShell.css](../../apps/docs/src/layout/AppShell.css#L1-L5) | 768px 以下主内容区被压到 127–400px，卡片网格塌陷 |
| 页头控件有 200px 最小宽度且不允许收缩 | [AppShell.css](../../apps/docs/src/layout/AppShell.css#L153-L165) | 移动端页头被迫堆成多行 |
| 卡片头部名称 + 分类标签不换行 | [components.css](../../apps/docs/src/sections/components.css#L22-L27) | 窄卡片里名称与标签互相挤压 |

## 2. 目标与非目标

**目标**

1. 修掉 ≥1024px 范围内组件地图的卡片内容溢出，任何卡片内容不越过卡片边界。
2. 把支持边界从「≥1024px」改为全端：≥1024px 桌面、768–1023px 平板、<768px 移动端各有明确布局。
3. 移动端用顶部可展开导航替代固定侧栏，不引入遮罩与浮层。
4. 组件在窄容器中能安全收缩（`InputNumber` / `Select` / `TextField`），并在文档站预览层加兜底。
5. 保持 `--docs-*` 集中声明与文档站 lint 的零硬编码约束；为此扩展 lint 的断点例外，而不是放宽声明级检查。

**非目标**

- 不改任何设计 token 值、不新增 token、不新增组件、不改组件 API。
- 不引入第三方 UI 库、CSS 框架、容器查询或构建期 CSS 预处理器。
- 不做视觉回归基线、不做截图自动比对、不改主题与品牌机制。
- 不优化首屏体积与路由级懒加载（既有待办，另行处理）。

## 3. 已确认决策

| 编号 | 决策 | 结论 |
| --- | --- | --- |
| D1 | 支持范围 | 全端：≥1024 / 768–1023 / <768 三档 |
| D2 | 移动端导航 | 用 `<details>` / `<summary>` 把侧栏导航折叠到页面顶部，不使用抽屉与遮罩 |
| D3 | 卡片网格 | 最小卡宽抬到 240px，最多 3 列；内容最大宽保持 1040px |
| D4 | 收缩问题修复层次 | 组件包给 `InputNumber` / `Select` / `TextField` 根节点补宽度收口，文档站预览外层再加 `max-inline-size` 兜底 |
| D5 | 断点取值 | 移动 `<768px`、桌面 `≥1024px`；768–1023 为平板过渡档 |
| D6 | 断点写法 | 媒体查询条件直接写断点字面量；lint 只豁免 `@media` 条件行，声明值与颜色、raw 检查维持原样 |
| D7 | 桌面视觉 | ≥1024px 只修溢出，不改变现有间距、字号、颜色与卡片信息结构 |

## 4. 响应式矩阵

| 档位 | 视口 | 外壳 | 内容区 | 组件地图 |
| --- | --- | --- | --- | --- |
| 桌面 | ≥1024px | 侧栏 248px 固定；页头单行，允许换行 | 最大宽 1040px，内边距 32px | 2–3 列，卡宽 ≥240px |
| 平板 | 768–1023px | 侧栏 248px 固定；页头允许换行 | 最大宽 1040px，内边距 24px | 1–2 列 |
| 移动 | <768px | 侧栏变为页面顶部区块、不吸顶；导航折叠为「主导航」可展开项；页头控件单行内自动换行 | 内边距 16px，宽度 100% | 1 列 |

关键宽度验算（内容区宽 = min(1040, 视口 − 248) − 内边距 × 2）：

| 视口 | 内容区宽 | 列数 | 卡宽 | 预览区内宽（卡宽 − 48 − 32） |
| --- | --- | --- | --- | --- |
| 1440px | 992px | 3 | 314px | 234px |
| 1280px | 984px | 3 | 312px | 232px |
| 1024px | 728px | 2 | 352px | 272px |
| 768px | 472px | 1 | 472px | 392px |
| 390px（移动） | 358px | 1 | 358px | 278px |

3 列上限由内容最大宽 1040px 与卡宽下限 240px 共同保证：`4 × 240 + 3 × 24 = 1032 > 992`，不会出现 4 列。

## 5. 功能需求

### R1 断点与布局变量

- `layout.css` 新增 `--docs-card-min: 240px`，取代 `--docs-preview-min`；`overview`、`color`、`components` 三处网格统一使用。
- 新增 `--docs-content-inset`：桌面 32px、平板 24px、移动 16px，`.docs-content` 与 `.docs-header` 只消费该变量。
- 断点字面量只允许出现在 `@media` 条件行；`--docs-*` 之外仍不得出现布局字面量。
- `layout.css` 顶部注释补一行「断点唯一事实源：768px / 1024px」，其余文件只引用，不另造档位。

**验收**：`grep -rn "@media" apps/docs/src` 只出现 768 / 1024 两个断点；除 `@media` 条件行外无新增 px 字面量。

### R2 外壳与移动端导航

- `Sidebar` 的导航包进 `<details className="docs-nav-toggle">`，`<summary>` 文案为「主导航」，展开后纵向列出全部可见路由。
- 桌面与平板：`<summary>` 隐藏，导航始终展示，不受 `details` 开合影响。
- 移动端：`<summary>` 显示，导航默认收起；展开后为普通块级列表，不覆盖内容、不锁滚动。
- 移动端侧栏不吸顶、高度自适应，品牌区与导航纵向排列。
- 导航项保留真实 `<a href>`、`aria-current="page"` 与焦点样式。

**验收**：≥768px 时看不到 summary、导航始终可见；<768px 时默认收起、点击展开后九条路由可达、Tab 可遍历；切换路由后页面不出现布局跳动。

### R3 页头

- 桌面：保持「标题 + 搜索 + 品牌 + 主题」单行，允许换行。
- 平板：允许换行，控件保持可点击尺寸。
- 移动：隐藏页头标题与品牌文字标签，隐藏搜索按钮内的 `⌘K` 提示；搜索按钮宽度自适应，品牌选择器取消 200px 最小宽度；主题分段保持可见。
- 搜索弹层在移动端宽度为 `min(640px, 100%)`，左右留出内容内边距。

**验收**：390px 下页头不出现横向滚动，搜索、品牌、主题三个控件都可点击且不相互遮挡。

### R4 组件地图卡片

- 网格改为 `repeat(auto-fit, minmax(min(100%, var(--docs-card-min)), 1fr))`，窄容器下退化为单列而不溢出。
- 卡片与预览区加宽度收口：`.component-card`、`.component-card__preview` 的 `min-width` 为 0，预览区直接子元素 `max-inline-size: 100%`。
- 卡片头部允许换行（名称与分类标签不再强行同行），标签不压缩名称。
- 预览区高度、内边距、背景与圆角保持不变；缺预览时的「暂无预览」文案保持可见。
- 卡片信息结构不变：真实预览、名称、类别、描述、变体数量、依赖 token 数量。

**验收**：1440 / 1280 / 1024 / 900 / 768 / 390 / 320 七档下逐卡测量 `scrollWidth ≤ clientWidth`，预览区子元素右边缘不越过预览区右边缘；`InputNumber`、`Select`、`Alert`、`CheckboxGroup` 四张卡为必测项。

### R5 其他页面在窄屏的收口

- `/` 总览：支持矩阵表格包一层横向滚动容器，窄屏不撑破页面；统计卡与入口卡使用与 R4 相同的网格口径。
- `/components/:id`：<768px 时控件标签不再强制 140px，标签与选项纵向排列；预览区、props 表沿用既有横向滚动容器。
- `/color`、`/type`、`/space`：token 行在 <768px 变为单列，示意块与说明各占一行，操作按钮靠左；示意块宽度不超过容器。
- `/themes`：矩阵表格允许横向滚动，不压缩单元格文字到不可读。
- `/changelog`、`/examples/project-settings`：长代码与长链接保持 `overflow-wrap: anywhere`，窄屏不出现横向滚动。
- <768px 时页面 h1 使用 `heading.md` 字号并允许断词，避免长组件名撑破内容区；桌面字号不变。

**验收**：九条路由在 390px 与 320px 下 `documentElement.scrollWidth === clientWidth`；表格类内容可横向滚动查看完整列。

### R6 组件包宽度收口

- `InputNumber`、`Select`、`TextField` 根节点补 `min-inline-size: 0` 与 `max-inline-size: 100%`；内部已有 `min-inline-size: 0` 的输入框保持不变。
- `InputNumber` 控件在窄容器内允许输入框收缩到可用宽度，加减按钮保持 44px 可点击尺寸。
- 不改变组件 API、不新增 prop、不改桌面默认视觉（宽度占满父容器时的渲染结果与改动前一致）。
- 改动后重新执行 `ui build`，`registry.json` 不应产生内容 diff；文档站通过 dist 消费新样式。

**验收**：`pnpm --filter @ahomeyonglin/ui lint`、`test`、`typecheck`、`build` 全部通过；`git diff packages/ui/registry.json` 为空；组件详情页在 390px 下控件不溢出。

### R7 lint 与测试

- `lint-docs.mjs` 增加「`@media` 条件行豁免」：只跳过条件行本身的字面量长度检查，`@media` 块内声明仍按原规则校验。
- 新增 fixture：合法媒体查询文件通过；`@media` 内写死 `padding: 12px` 仍被拦截并指到行号。
- `apps/docs/tests/lint.test.mjs` 增加上述两条用例；原有 7 条用例保持通过。

**验收**：`pnpm --filter @ahomeyonglin/docs lint`、`test`、`build` 通过；fixture 用例数与规格一致。

### R8 不变量

- 不新增 token、不新增组件、不新增运行时依赖。
- 主题 / 品牌 / 搜索词 / 锚点的 URL 契约不变。
- ≥1024px 的桌面视觉除溢出修复外无回归：卡片信息、间距、字体、颜色与当前一致。
- 文档站源码仍无 hex、无 raw 引用、无视觉属性内联样式；布局尺寸仍集中在 `layout.css` 与 `@media` 条件行。
- 旧规格 D23 处补一行「已被本规格取代」注记，不重写其余历史内容。

## 6. 待输入

| 问题 | 处理 |
| --- | --- |
| 平板档是否也折叠侧栏 | 本规格不做，768–1023px 保留侧栏；若验收发现内容区过窄再单独立项 |
| 是否需要移动端底部导航 | 不做，移动端只有顶部可展开导航 |
| 是否需要视觉回归截图 | 不做，验收以逐档测量与人工截图为准 |
