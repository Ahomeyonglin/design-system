# 批次 6 · 布局、导航与展示组件 — 需求规格

> 状态：已确认 · 2026-12-12
> 上游：`specs/2026-11-30-component-expansion/requirements.md` §6 批次 6、`specs/mission.md`、`specs/tech-stack.md`、`specs/roadmap.md` S5、根 `AGENTS.md`、`packages/ui/AGENTS.md`
> 前置：阶段 0 已完成（`Icon` 固定集合、`src/lib/overlay`、meta v2）；批次 1–5 已实现（批次 5 = v0.9.0）；`registry.json` 当前 53 个组件；`date-fns@4.4.0` 与 `@floating-ui/react@0.27.20` 已在允许清单
> 确认记录：2026-12-12 用户确认 Q1 QRCode 引入 headless 库、Q2 Grid 采用 24 栅格 Row/Col、Q3 Layout 支持侧栏折叠、Q4 Menu 支持子菜单与分组；同日用户要求按业界最优做法执行，Header 高度 / Sider 折叠宽采用 Ant Design 标准 64px / 80px
> 遗留前置：`specs/roadmap.md` 遗留项 `L1`（批次 3 Tab 逃逸）仍未定性；本批 `Dropdown` / `Image` 预览复用 `src/lib/overlay` 焦点逻辑，建议开工前先关闭

## 1. 目标与非目标

**目标**：补齐 11 个布局、导航与展示类组件（实际拆分为 16 个 registry 组件），使中后台的「栅格排版 / 应用外壳 / 导航菜单 / 页内锚点 / 日历展示 / 取色 / 图片预览 / 轮播 / 二维码」不再需要页面内联实现，并复用既有浮层与日期底座。

**非目标**：
- `Grid` 的响应式断点（`xs/sm/md/lg` 断点列宽）、`Col` 的 `flex` / `order`、`Row` 的 `justify` / `align` 全量对齐。
- `Layout` 的嵌套复杂布局（Content 内嵌 Layout 三级嵌套）、Sider 的拖拽调宽。
- `Menu` 的收起为图标条（inlineCollapsed）、纵向展开动画、点击区域自定义渲染。
- `Dropdown` 的多级级联子菜单、右键触发、`divider` 分隔项。
- `Anchor` 的滚动手动监听定位（`getContainer`）、`onClick` 拦截阻断。
- `Calendar` 的日程卡片、`cellRender` 自定义、周 / 年视图。
- `ColorPicker` 的透明度通道、渐变、色相滑杆、自定义格式输出。
- `Image` 的缩放 / 旋转 / 多图翻页、懒加载占位、`fallback` 自动兜底图。
- `Carousel` 的自动播放、`autoplay` 定时器、触摸滑动、`fade` 过渡、无限循环。
- `QRCode` 的图标嵌入 / 前景色定制 / 下载按钮。
- 本批不引入 `qrcode` 之外的依赖、不新增图标、不新增颜色 token；`Calendar` 复用批次 5 的日期纯函数与 `calendar.css`，禁止另写一套月网格。

## 2. 已确认决策

| 编号 | 决策 | 结论 |
| --- | --- | --- |
| D1 | Grid 形态 | 拆 `Row` + `Col` 两个组件，24 栅格：`Col` 用 `span`（1–24）+ `offset`（0–23），`Row` 用 `gutter`；`gutter` 只接受 `sm / md / lg / xl` 枚举映射 `semantic.space.inline.*`，不接受任意 px |
| D2 | Layout 形态 | 拆 `Layout` / `Header` / `Sider` / `Content` / `Footer` 五个组件；`Sider` 支持折叠：`collapsible` 显示折叠按钮，`collapsed` + `onCollapseChange` 受控，宽度从 `semantic.size.sider` 过渡到 `semantic.size.sider-collapsed` |
| D3 | Menu 能力 | `items` 树形结构，支持子菜单展开与分组；受控 `selectedKeys` / `openKeys` + `onSelect` / `onOpenChange`；`mode` 支持 `vertical`（默认）与 `horizontal` |
| D4 | QRCode 生成 | 引入 headless 库 `qrcode@1.5.4`（精确锁定，登记 `tech-stack.md`），组件用 `toString({ type: 'svg' })` 生成 SVG 字符串渲染；不引入带样式的二维码库 |
| D5 | Dropdown 边界 | 触发器 + 浮层内扁平命令列表，`trigger` 支持 `click`（默认）/ `hover`；不复用 `Menu`（导航与命令语义不同），列表项支持 `icon` / `disabled` / `danger` |
| D6 | Anchor 行为 | 用 `IntersectionObserver` 高亮当前锚点 + 点击平滑滚动；`items` 支持二级；`offsetTop` 为滚动偏移，默认 0 |
| D7 | Calendar 复用 | 常驻月视图，复用批次 5 的 `src/lib/date`（`buildMonthGrid` / `formatMonthLabel` / `shiftMonth` / `isWithinBounds`）与 `calendar.css`，选中日品牌色填充；禁止复制一份精简月网格 |
| D8 | ColorPicker 格式 | 受控值为 hex 字符串（`#RRGGBB`）；触发器为色块 + hex 文本，浮层内为预设色板 grid；`presetColors` 可选，缺省用内置固定色板（类比 `Icon` 固定图标集，不属于文案） |
| D9 | Image 预览 | `alt` 必填；`preview`（默认 `true`）点击打开预览浮层（scrim + 大图 + `close`），复用 `src/lib/overlay`；不做缩放 / 翻页 |
| D10 | Carousel 形态 | 手动切换（`chevron-left` / `chevron-right`）+ 指示点，受控 `activeIndex` + `onChange`；不做自动播放与循环 |
| D11 | 布局尺寸 token | 新增 `semantic.size.header` / `semantic.size.sider` / `semantic.size.sider-collapsed`；其中 sider 复用 `raw.size.200`，header 与折叠宽需新增 `raw.size.600` / `raw.size.700` |

## 3. 组件清单

粗粒度批次表 11 个组件，实际拆为 16 个 registry 组件（`Grid` → `Row`/`Col`，`Layout` → `Layout`/`Header`/`Sider`/`Content`/`Footer`）。

| 组件 | category | API 要点 | 依赖 | 备注 |
| --- | --- | --- | --- | --- |
| `Space` | layout | `direction?: 'horizontal' \| 'vertical'`（默认 horizontal）、`size?: 'sm' \| 'md' \| 'lg' \| 'xl'`、`children` | — | horizontal 映射 `space.inline.*`，vertical 映射 `space.stack.*`；间距容器不暴露 `className` |
| `Row` | layout | `gutter?: 'sm' \| 'md' \| 'lg' \| 'xl'`、`children`（只放 `Col`） | — | 行容器，gutter 为列间距，映射 `space.inline.*` |
| `Col` | layout | `span: 1–24`（必填）、`offset?: 0–23`、`children` | — | 宽度 = span/24 百分比；offset 用 margin-inline-start 百分比表达，非像素 |
| `Layout` | layout | `children`（`Header` / `Sider` / `Content` / `Footer` 组合） | — | 检测是否含 `Sider` 决定主轴方向（有侧栏横向，否则纵向） |
| `Header` | layout | `children` | — | 高度 `semantic.size.header`，背景 `bg.surface`，下边框 `border.default` |
| `Sider` | layout | `collapsed?: boolean`（默认 false）、`onCollapseChange?`、`collapsible?: boolean`（默认 false）、`collapseLabel?`、`children` | `Icon`（`chevron-left` / `chevron-right`） | 宽度 `semantic.size.sider`，折叠后 `semantic.size.sider-collapsed`；`collapsible` 时显示折叠按钮 |
| `Content` | layout | `children` | — | flex 主体，内边距 `space.inset.lg` |
| `Footer` | layout | `children` | — | 背景 `bg.subtle`，内边距 `space.inset.lg` |
| `Menu` | navigation | `items: MenuItem[]`、`selectedKeys?: string[]`、`onSelect?`、`openKeys?: string[]`、`onOpenChange?`、`mode?: 'vertical' \| 'horizontal'` | `Icon`（`chevron-down` / `chevron-right`） | `MenuItem` = 普通项 / 子菜单项 / 分组项；受控选中与展开，roving tabindex |
| `Dropdown` | navigation | `items: DropdownItem[]`、`children`（触发器）、`trigger?: 'click' \| 'hover'`、`open?`、`onOpenChange?` | `Icon`、浮层底座 | `DropdownItem` 支持 `icon` / `disabled` / `danger`；Esc / 点击外部关闭 / 焦点还原 |
| `Anchor` | navigation | `items: AnchorItem[]`、`offsetTop?: number`（默认 0） | — | `AnchorItem` 支持二级；`IntersectionObserver` 高亮当前项 |
| `Calendar` | display | `value?: string \| null`、`onSelect?`、`month?: string`、`onMonthChange?`、`min?`、`max?` | `Icon`（`chevron-left` / `chevron-right`）、`src/lib/date` | 常驻月视图，复用 `calendar.css`；无日程卡片 |
| `ColorPicker` | form | `label`、`value: string \| null`、`onChange`、`presetColors?: string[]`、`disabled?`、`name?`、`id?` | `Icon`、浮层底座 | 触发器为色块 + hex 文本；浮层为预设色板 grid |
| `Image` | display | `src`、`alt`（必填）、`width?`、`height?`、`preview?: boolean`（默认 true） | `Icon`（`close`）、浮层底座 | 预览浮层复用 scrim / overlay；不做缩放 |
| `Carousel` | display | `items: ReactNode[]`、`activeIndex?`、`onChange?`、`label?` | `Icon`（`chevron-left` / `chevron-right`） | 手动切换 + 指示点；`label` 为轮播区 `aria-label` |
| `QRCode` | display | `value: string`、`size?: number`（默认 128）、`errorCorrectionLevel?: 'L' \| 'M' \| 'Q' \| 'H'`、`alt?: string` | `qrcode` | `size` 为图形边长（内容尺寸，非控件高度）；生成 SVG 字符串渲染 |

- 所有可点击目标不小于 `semantic.size.control`；浮层类统一走 `src/lib/overlay`（Esc 关闭、点击外部关闭、焦点还原）。
- 布局类（`Space` / `Row` / `Col` / `Layout` 家族）是容器组件，不承载交互，仅消费语义 token 排版；不暴露 `className` / `style`。

## 4. token 变更

| 类别 | 新增 | 取值 | 场景 |
| --- | --- | --- | --- |
| 尺寸 | `semantic.size.header` → `{raw.size.600}` | 64 px | `Header` 顶栏高度 |
| 尺寸 | `semantic.size.sider` → `{raw.size.200}` | 240 px | `Sider` 展开宽度（复用既有 raw 档位） |
| 尺寸 | `semantic.size.sider-collapsed` → `{raw.size.700}` | 80 px | `Sider` 折叠宽度 |

- 新增 `raw.size.600`（64 px）与 `raw.size.700`（80 px）两个档位，序号递增、数字不代表像素值。
- 不新增颜色、间距、排版、投影、动效 token：`Layout` 家族背景复用 `bg.surface` / `bg.subtle`、边框复用 `border.default`；`Menu` / `Dropdown` 选中态复用 `action.primary.*`、危险项复用 `status.danger.*`；`Carousel` 指示点复用 `border.default` / `action.primary.bg`。
- 允许的字面量尺寸仅 `1px` / `2px`；`Col` 的 `span` / `offset` 是百分比比例，`QRCode` 的 `size` 是内容边长，均不违反「禁止硬编码」。
- 新增 token 需同步 `packages/tokens/src/raw.tokens.json` 与 `semantic.tokens.json`，重建产物并 `UPDATE_SNAPSHOT=1 pnpm --filter @ahomeyonglin/tokens test`；实现中若发现仍缺语义 token，先改本规格再补。

## 5. 依赖与工程约束

- 新增依赖 `qrcode@1.5.4`（精确版本，不写 `^`），登记到 `specs/tech-stack.md` §1 与 §4 的允许清单；只允许在 `QRCode` 组件内生成 SVG 字符串，禁止在组件里手写二维码矩阵算法。
- `Calendar` 复用 `src/lib/date` 的纯函数与 `src/lib/date/calendar.css`，与 `DatePicker` / `DateRangePicker` 共用同一套月网格外观，禁止复制一份精简版。
- `Dropdown` 与 `Image` 预览复用 `src/lib/overlay`，禁止在组件内写内联定位样式。
- 本批 16 个组件不改动既有组件 API；`Sider` 折叠按钮与 `Menu` / `Dropdown` / `Carousel` 的箭头复用 `Icon` 固定图标集，不新增图标。

## 6. 文档站与验收

- `layout` 分类新增 8 个预览（`Space`、`Row` / `Col` 同页、`Layout` / `Header` / `Sider` / `Content` / `Footer` 同页），`navigation` 新增 3 个（`Menu`、`Dropdown`、`Anchor`），`display` 新增 4 个（`Calendar`、`Image`、`Carousel`、`QRCode`），`form` 新增 1 个（`ColorPicker`）；不允许 `NO_PREVIEW`。
- 每个预览必须体现关键状态：`Sider` 折叠前后、`Menu` 子菜单展开与选中、`Dropdown` 展开、`Calendar` 选日、`Image` 预览浮层、`Carousel` 切换、`QRCode` 可扫出内容、`ColorPicker` 取色。
- 验收项与批次 5 同构：token、lint、typecheck、build、registry 范围、docs lint / test / build，加上四组合配色、键盘、窄屏、44px 密度人工项（`V13`–`V16`）。

## 7. 实现期偏差

（实现期填写：规格原文 vs 实际实现 vs 原因。）

## 8. 待确认

无。影响 API 的边界已在 2026-12-12 确认（D1 / D3 / D2 / D4），其余边界（D5–D11）按业界最优做法执行；实现期如需偏离，先改本文件再改代码，并在 `validation.md` 记录偏差。
