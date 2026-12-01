# 组件扩容 — 需求规格

> 状态：已确认 v2.0 · 2026-11-30（范围由「最小集」改为「全量对标」）
> 依据：Ant Design 组件总览与 56 个组件页、Arco Design 组件用法规范、TDesign React 全量组件文档
> 上游约束：`specs/mission.md`、`specs/tech-stack.md`、`specs/roadmap.md` S5、根 `AGENTS.md`

## 1. 目标与非目标

**目标**：组件库从 5 个基础件扩到约 60 个，对标 Ant Design / TDesign 的通用覆盖，让 AI 组装中后台页面时不需要内联实现控件。分六批交付，每批独立验收与发版。

**非目标**：移动端组件；强业务或纯装饰组件（Watermark / Guide / Comment / Swiper / Tour）；带样式的第三方 UI 组件库；设计稿解析；视觉回归自动化。

## 2. 已确认决策

| 编号 | 决策 | 结论 |
| --- | --- | --- |
| D1 | 现有 `Badge` 的语义归属 | 改名 `Tag`，另建数字/红点 `Badge`；破坏性变更记入 CHANGELOG |
| D2 | 覆盖范围 | 全量对标，约 60 个，六批 |
| D3 | 控件尺寸 | 单档 44px，映射 `semantic.size.control`；不暴露 `size` prop（原三档方案已回退） |
| D4 | 第三方依赖 | 允许 headless：`@floating-ui/react`、`date-fns`；样式自建 |
| D5 | Upload 异步边界 | 半受控：`onUpload(file) => Promise`，组件管理展示状态，不主动发请求 |
| D6 | 图标 | 内置 `Icon` 组件 + 固定图标集，`name` 为枚举 |
| D7 | meta | 升到 schemaVersion 2，新增 `whenToUse` / `whenNotToUse` / `related` |
| D8 | 浮层 | UI 自建，定位交给 Floating UI；焦点捕获、Esc、滚动锁定放 `src/lib` |
| D9 | 规则 | `AGENTS.md` 硬规则 7、`packages/ui/AGENTS.md` 业务边界、`tech-stack.md` 依赖清单、`roadmap.md` S5 已同步修改 |

## 3. 组件清单

图例：✅ 已有；🔄 改名；🆕 新增；❌ 不做（附理由）。批次见 §6。

### 通用与布局

| 组件 | 状态 | 批次 | 说明 |
| --- | --- | --- | --- |
| `Button` | ✅ | 统一控件高度 | 已有 primary / secondary / ghost |
| `Text` | ✅ | — | 对标 Typography，不改名 |
| `Icon` | 🆕 | 1 | 固定图标集，约 20 个枚举 |
| `Link` | 🆕 | 1 | 导航文本，与 Button 的边界写入 meta |
| `Divider` | 🆕 | 1 | 水平/垂直，唯一允许的字面量 1px |
| `Space` | 🆕 | 6 | 内联间距容器 |
| `Grid` | 🆕 | 6 | 栅格 Row / Col |
| `Layout` | 🆕 | 6 | Header / Sider / Content / Footer |
| `Flex` | ❌ | — | 用页面 CSS + `semantic.space` 表达 |
| `Affix` | ❌ | — | 原生 `position: sticky` 足够 |

### 导航

| 组件 | 状态 | 批次 | 说明 |
| --- | --- | --- | --- |
| `Tabs` | 🆕 | 4 | 同页多视图 |
| `Steps` | 🆕 | 4 | 多步流程 |
| `Breadcrumb` | 🆕 | 4 | 依赖 `Link` |
| `Pagination` | 🆕 | 4 | 依赖 `Button` ghost |
| `Menu` | 🆕 | 6 | 侧边/顶部导航 |
| `Dropdown` | 🆕 | 6 | 命令集合，依赖浮层底座 |
| `Anchor` | 🆕 | 6 | 页内锚点 |

### 数据录入

| 组件 | 状态 | 批次 | 说明 |
| --- | --- | --- | --- |
| `TextField` | ✅ | 2 扩展 | 增加 `multiline`、`prefix` / `suffix` |
| `Checkbox` / `CheckboxGroup` | 🆕 | 2 | 单项与成组分开 |
| `RadioGroup` | 🆕 | 2 | 单项无独立场景，不对外暴露 `Radio` |
| `Switch` | 🆕 | 2 | 即时生效开关 |
| `Slider` | 🆕 | 2 | 单值/区间 |
| `InputNumber` | 🆕 | 2 | 数值输入 |
| `Select` | 🆕 | 2 | 单选/多选/可搜索；不另做 AutoComplete、TagInput |
| `Form` / `FormItem` | 🆕 | 5 | 待论证：默认只做布局与错误展示，不做校验状态机 |
| `DatePicker` / `DateRangePicker` | 🆕 | 5 | 依赖 `date-fns` 与浮层底座 |
| `TimePicker` | 🆕 | 5 | 与日期面板共用底座 |
| `Tree` / `TreeSelect` / `Cascader` | 🆕 | 5 | 大数据量需要虚拟滚动，可延后实现 |
| `Transfer` | 🆕 | 5 | 双栏选择 |
| `Upload` | 🆕 | 5 | 半受控，`onUpload` 返回 Promise |
| `Calendar` | 🆕 | 6 | 日期面板 |
| `ColorPicker` | 🆕 | 6 | 低频 |
| `RangeInput` | ❌ | — | 两个 `TextField` 组合 |
| `InputAdornment` | ❌ | — | 由 TextField 的 `prefix` / `suffix` 覆盖 |
| `TagInput` | ❌ | — | `Select` 多选覆盖 |
| `Mentions` / `Rate` | ❌ | — | 场景过窄，出现真实需求再立项 |

### 数据展示

| 组件 | 状态 | 批次 | 说明 |
| --- | --- | --- | --- |
| `Card` | ✅ | — | — |
| `Tag` | 🔄 | 1 | 由 `Badge` 改名，增加 `closable` |
| `Badge` | 🆕 | 1 | 计数与红点 |
| `Avatar` | 🆕 | 1 | 图片/字符；不做 AvatarGroup |
| `Empty` | 🆕 | 1 | 不含插图，不含写死文案 |
| `Tooltip` / `Popover` | 🆕 | 3 | 文本 vs 可操作内容 |
| `Descriptions` | 🆕 | 4 | 详情页只读字段 |
| `Segmented` | 🆕 | 4 | Tabs 的紧凑形态 |
| `Collapse` | 🆕 | 4 | 折叠分组 |
| `Timeline` | 🆕 | 4 | 时间流 |
| `Statistic` | 🆕 | 4 | 统计数值 |
| `Table` | 🆕 | 4 | 薄契约：columns + data + 空态/加载态；排序筛选后续扩展 |
| `Tree` | 🆕 | 5 | 层级数据 |
| `Image` | 🆕 | 6 | 含预览器 |
| `Carousel` | 🆕 | 6 | 低频装饰 |
| `QRCode` | 🆕 | 6 | 低频 |
| `List` | ❌ | — | Ant 已废弃；用 Table / Card + 布局 |
| `Comment` | ❌ | — | 强业务 |
| `Watermark` | ❌ | — | 强合规业务 |

### 反馈

| 组件 | 状态 | 批次 | 说明 |
| --- | --- | --- | --- |
| `Alert` | 🆕 | 1 | 页内静态提示 |
| `Spinner` | 🆕 | 1 | 区块加载，依赖动效 token |
| `Modal` | 🆕 | 3 | 居中模态 |
| `Drawer` | 🆕 | 3 | 边缘面板，与 Modal 共享 lib |
| `Toast` | 🆕 | 3 | 命令式轻提示 |
| `Notification` | 🆕 | 3 | 四角通知 |
| `Popconfirm` | 🆕 | 3 | 就近二次确认 |
| `Progress` | 🆕 | 3 | 进度 |
| `Result` | 🆕 | 3 | 结果页 |
| `Skeleton` | 🆕 | 3 | 结构占位 |

## 4. token 扩容（阶段 0，先于组件）

| 类别 | 新增 | 取值方向 | 场景 |
| --- | --- | --- | --- |
| 尺寸 | `raw.size.100` → `semantic.size.control`；`semantic.size.indicator` | 44 px（满足 WCAG 2.5.5）；红点 8px | 控件高度、角标红点 |
| 投影 | `raw.shadow.100 / 200 / 300` → `semantic.elevation.overlay / modal / toast` | 三级递进 | 浮层与页面的分离 |
| 层级 | `semantic.z-index.dropdown / sticky / overlay / toast` | 100 步进 | 浮层叠放 |
| 动效 | `semantic.motion.duration.fast / base / slow`、`easing.standard / enter / exit` | 120 / 200 / 320ms | 浮层进出、Spinner、Skeleton |
| 描边 | `raw.border-width.100 / 200` → `semantic.icon.stroke-width` | 1 / 2 | 图标描边，后续边框复用 |
| 颜色 | `semantic.color.text.link`、`text.link-hover` | 亮 brand.700/800，暗 brand.300/200 | Link 与 Breadcrumb |

**未验证项**：构建链路对 DTCG `shadow`、`duration`、`cubicBezier` 类型的输出能力尚未验证，阶段 0 必须先做 POC；不支持则降级为组件层 CSS 常量并在规格中记录例外。

非颜色 token 的验收展示位并入 `/space` 页，扩展为「尺寸 · 投影 · 层级 · 动效」，不新增路由。

2026-12-01 追加：`semantic.radius.circle`（映射 `raw.radius.400`，9999px），供 Avatar / Badge / Spinner 使用；`control` / `surface` / `pill` 仍为直角。

## 5. 基础设施

| 事项 | 内容 |
| --- | --- |
| 图标 | `Icon` 组件 + 固定集合：chevron 四向、check、close、search、plus、minus、info、success、warning、error、loading、more、calendar、upload、download、external、eye、eye-off。新增图标必须改规格，不允许业务侧自造 |
| 浮层底座 | `src/lib/overlay`：基于 `@floating-ui/react` 的定位封装 + portal + 焦点捕获/还原 + Esc + 滚动锁定。是 lib，不是组件 |
| meta v2 | `whenToUse`、`whenNotToUse: { when, use }[]`、`related`；lint 校验 `use` 与 `related` 必须命中已有组件 |
| 预览 | 文档站 `previews.tsx` 改为 `id → 渲染函数` 映射，并加完整性测试：registry 中每个组件必须命中预览或显式登记 `NO_PREVIEW` |
| 依赖 | `@floating-ui/react`、`date-fns` 版本精确锁定，在 `tech-stack.md` 登记 |

## 6. 批次与验收

| 批次 | 内容 | 组件数 | 前置 |
| --- | --- | --- | --- |
| 0 | token 扩容 POC、Icon、浮层底座、meta v2、预览映射 | — | 无 |
| 1 | Tag、Badge、Link、Divider、Avatar、Empty、Alert、Spinner、Icon 接入；Button / TextField 统一控件高度 | 9 | 0 |
| 2 | Checkbox、CheckboxGroup、RadioGroup、Switch、Slider、InputNumber、Select；TextField 扩展 | 7 + 1 | 0（Select 需浮层底座） |
| 3 | Tooltip、Popover、Modal、Drawer、Toast、Notification、Popconfirm、Progress、Result、Skeleton | 10 | 0 |
| 4 | Tabs、Steps、Breadcrumb、Pagination、Table、Descriptions、Segmented、Collapse、Timeline、Statistic | 10 | 1、2 |
| 5 | DatePicker、DateRangePicker、TimePicker、Tree、TreeSelect、Cascader、Transfer、Upload、Form | 9 | 0、2 |
| 6 | Space、Grid、Layout、Menu、Dropdown、Anchor、Calendar、ColorPicker、Image、Carousel、QRCode | 11 | 0、3 |

每批验收：

- 三件套齐全，meta 含三段说明；registry diff 只含本批组件。
- `typecheck`、`lint`、`ui test`、docs `lint` / `test` / `build` 全部通过。
- 组件地图无「暂无预览」；详情页可切 variant / tone 与状态。
- light / dark / base / zhixing 四种组合下颜色与对比度人工确认。
- `changelog:write` 生成条目；每批 `minor` 发版。

## 7. API 约定（全部新组件遵守）

- 控件高度统一 44px（`semantic.size.control`），不暴露 `size` prop；满足 WCAG 2.5.5 最小目标尺寸。
- 变体单轴语义命名；状态色用 `tone`；不引入 `theme × variant` 双轴。
- 字段类固定形状：`label`（必填）、`description`、`error`、`value`、`onChange`、`disabled`、`required`、`name`、`id`。
- 浮层类统一 `open` / `onClose`，支持 Esc、焦点还原、点击外部关闭（可由 `dismissible` 关闭该行为）。
- 不暴露 `className` / `style`；样式只消费 `semantic.*`；`1px` / `2px` 是唯一允许的字面量尺寸。
- 组件不主动发请求；异步能力通过回调注入（Upload、Select 远程搜索）。

## 8. 风险

| 风险 | 应对 |
| --- | --- |
| 60 个组件 × 6 处触点，维护面剧增 | 每批 7–11 个；基础设施先行；模板化交付物 |
| shadow / duration / cubicBezier 构建支持未验证 | 阶段 0 POC，失败则降级并记录例外 |
| 组件变多后 AI 选错 | `whenNotToUse` 强制成对写「不用我，用谁」；`related` 可校验 |
| 文档站渲染 60 个预览影响性能 | 预览按分类懒加载；必要时只渲染首屏 |
| 日期库、定位库升级破坏行为 | 版本精确锁定；快照与交互测试覆盖 |
| Form 与字段组件边界反复 | 批次 5 单独立项论证，默认不做校验状态机 |

## 9. 本规格不做

- 移动端、原生端组件。
- 视觉回归自动化与设计稿解析。
- 组件级主题配置（ConfigProvider 类），主题仍由 CSS 层负责。
