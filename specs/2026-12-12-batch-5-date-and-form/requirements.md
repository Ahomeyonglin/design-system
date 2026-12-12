# 批次 5 · 日期选择与表单组件 — 需求规格

> 状态：已确认 v1.0 · 2026-12-12
> 上游：`specs/2026-11-30-component-expansion/requirements.md` §6 批次 5、`specs/mission.md`、`specs/tech-stack.md`、`specs/roadmap.md` S5、根 `AGENTS.md`、`packages/ui/AGENTS.md`
> 前置：阶段 0 已完成（`Icon` 固定集合、`src/lib/overlay`、meta v2）；批次 1–4 已发版；`registry.json` 当前 43 个组件；`date-fns@4.4.0` 已在 `tech-stack.md` 允许清单中但尚未安装
> 确认记录：2026-12-12 用户确认 Q1 日期值用 ISO 字符串、Q2 `Form` 只做布局与错误展示、Q3 `Tree` 只做单选 + 展开、Q4 `Upload` 含拖拽区与文件列表
> 遗留前置：`specs/roadmap.md` 遗留项 `L1`（批次 3 Tab 逃逸）与本批浮层复用同一套焦点逻辑，建议开工前先关闭

## 1. 目标与非目标

**目标**：补齐 9 个日期与表单类组件，使中后台的「选日期 / 选时间 / 选层级 / 双栏分配 / 上传附件 / 表单排版」不再需要页面内联实现，且日期计算与浮层能力复用既有底座。

**非目标**：
- `DatePicker` / `DateRangePicker` 的年月快速跳转、季度 / 周选择、禁用日期函数、双月并排、日期时间组合组件（`TimePicker` 独立存在，不做 `DateTimePicker`）。
- `TimePicker` 的秒级选择、`minuteStep`、时间区间、12 小时制。
- `Tree` 的复选与半选、拖拽排序、异步加载、虚拟滚动；`TreeSelect` 的搜索、多选、标签回显。
- `Cascader` 的搜索、多选、`changeOnSelect`、懒加载。
- `Transfer` 的搜索、排序、分页、自定义渲染、拖拽移动。
- `Upload` 的主动请求、并发控制、断点续传、图片裁剪、进度百分比模拟；进度只展示不确定态 `loading`。
- `Form` 的校验状态机、`rules` 数组、字段注册与错误汇总、动态增减字段。
- 本批不引入 `date-fns` 之外的依赖、不新增组件级文案常量；图标只新增 `clock` 一个（`TimePicker` 需要），其余复用固定集合。

## 2. 已确认决策

| 编号 | 决策 | 结论 |
| --- | --- | --- |
| D1 | 日期值类型 | 全部用 ISO 字符串：`DatePicker` 为 `YYYY-MM-DD`、`TimePicker` 为 `HH:mm`、`DateRangePicker` 为 `{ start: string \| null; end: string \| null }`。组件内部用 `date-fns` 解析成本地 `Date` 计算，不做时区转换、不输出 `Date` 对象 |
| D2 | 非法值处理 | 传入无法解析的值时按「未选择」处理：只显示 `placeholder`，不抛错、不纠正、不回写；格式化统一走 `src/lib/date` 的纯函数 |
| D3 | 面板导航 | 日期面板只做月视图：上 / 下月按钮 + 当前年月文本，不做年月下拉。键盘在面板内用 roving tabindex：方向键 ±1 天 / ±7 天、Home / End 跳到当周首尾、Enter 选中、Esc 关闭 |
| D4 | 区间选择 | `DateRangePicker` 单面板两次点击：第一次定起点、第二次定终点；起点晚于终点时自动交换；已选区间高亮，起点与终点用品牌色填充。不做双月并排 |
| D5 | 时间选择 | `TimePicker` 面板为「小时 + 分钟」两列滚动列表，分钟步进 1；点击小时只更新待选小时，点击分钟才提交并关闭（两列都要能参与选择，单击任一列就关闭会让另一列不可用）；不做秒与 12 小时制 |
| D6 | Tree 能力 | 单选 + 展开：受控 `expandedKeys: string[]`、`selectedKey: string \| null`；行高用 `semantic.size.control`，缩进每级用 `semantic.space.stack.*`；`role="tree"` / `treeitem`，roving tabindex |
| D7 | TreeSelect 边界 | 触发器 + 浮层内复用 `Tree`（同一批组件，单向依赖）；只回显选中项的 label，不展示路径、不做多选标签 |
| D8 | Cascader 形态 | 多列面板按层级展开，受控 `value: string[]` 为完整路径；点击中间层只展开，点击叶子层提交并关闭 |
| D9 | Transfer 形态 | 双栏 + 中间两个方向按钮；受控 `targetKeys: string[]`，`onChange` 给出新数组；两个列表为 `role="listbox"` 且各自需要 `aria-label` |
| D10 | Upload 形态 | 拖拽区 + 点击选择 + 文件列表；半受控：`onUpload(file) => Promise<void>` 注入上传动作，组件只维护内部展示状态（`pending` / `uploading` / `done` / `error`），`onRemove` 通知移除；不主动发请求、不模拟进度百分比 |
| D11 | Form 职责 | 只做排版与错误展示：`Form` 负责纵向间距与 `columns` 列数，`FormItem` 负责 label、必填星号、说明与错误文案；校验由使用方完成后通过 `error` 传入，组件不维护字段状态 |
| D12 | 字段触发器实现 | 触发式字段（`DatePicker` / `DateRangePicker` / `TimePicker` / `TreeSelect` / `Cascader`）用原生 `button` + 字段 token 样式，**不复用 `TextField`**：需要 `aria-expanded` / `aria-haspopup` 与只读展示，给 `TextField` 加这些 props 属于为单一场景预埋；与批次 4 `Pagination` 不复用 `Button` 的处理一致 |
| D13 | 文案 | 组件不含默认文案：所有字段类必传 `label` 与 `placeholder`；`Transfer` 必传 `sourceTitle` / `targetTitle`；`Upload` 的按钮与提示文案由 `label` / `description` 提供 |
| D14 | 状态与受控 | 与批次 2–4 一致：`value` / `expandedKeys` / `targetKeys` 必须传入，不提供 `defaultValue`；`open` 由组件内部维护，关闭只回调 `onOpenChange` 供埋点使用 |

## 3. 组件清单

| 组件 | category | API 要点 | 依赖 | 备注 |
| --- | --- | --- | --- | --- |
| `DatePicker` | form | `label`、`placeholder`、`value: string \| null`、`onChange`、`min?`、`max?`、`disabled?`、`error?`、`description?`、`required?`、`name?`、`id?` | `Icon`（`calendar` / `chevron-*`）、`date-fns`、浮层底座 | 面板宽 `semantic.size.panel`；日期格 `semantic.size.control`；选中日品牌色填充 |
| `DateRangePicker` | form | 字段形状同上，`value: { start: string \| null; end: string \| null }`、`onChange` | 同上 | 区间内底色 `action.primary.bg` 的弱化语义（用 `bg.subtle` + 品牌描边表达，不新增 token） |
| `TimePicker` | form | 字段形状同上，`value: string \| null`（`HH:mm`） | `Icon`（`clock`，本批新增）、浮层底座 | 两列各 `1fr`；列项高 `semantic.size.control` |
| `Tree` | display | `label`、`items: TreeNode[]`、`expandedKeys`、`onExpandedChange`、`selectedKey`、`onSelect` | `Icon`（`chevron-right` / `chevron-down`） | 叶子节点无展开按钮但保持缩进对齐；`aria-expanded` 只给可展开项 |
| `TreeSelect` | form | 字段形状同上，`value: string \| null`、`onChange` | `Tree`、`Icon`、浮层底座 | 浮层内直接渲染 `Tree`，不复制树逻辑 |
| `Cascader` | form | 字段形状同上，`options: CascaderOption[]`、`value: string[]`、`onChange` | `Icon`、浮层底座 | 每列宽 `semantic.size.control` 的 4 倍以内由内容决定，不做固定列宽 |
| `Transfer` | form | `label`、`items: { key: string; label: ReactNode }[]`、`sourceTitle`、`targetTitle`、`targetKeys: string[]`、`onChange`、`disabled?` | `Icon`（`chevron-right` / `chevron-left`） | 列表面板高 `semantic.size.panel`，内部滚动 |
| `Upload` | form | `label`、`description?`、`accept?`、`multiple?`、`disabled?`、`onUpload`、`onRemove?` | `Icon`（`upload` / `close` / `loading`） | 拖拽区高由 `space.inset.*` 与内容撑开，不写固定高度 |
| `Form` | form | `columns?: 1 \| 2`（默认 `1`）、`children` | — | `<form>` 只做排版，不拦截提交 |
| `FormItem` | form | `label`、`htmlFor`、`description?`、`error?`、`required?`、`children` | — | `htmlFor` 必填，字段必须传相同 `id`；`error` 存在时 `aria-describedby` 指向错误文本 |

所有可点击目标不小于 `semantic.size.control`；浮层类面板统一走 `src/lib/overlay`，支持 Esc 关闭、点击外部关闭、焦点还原。

## 4. token 变更

| 类别 | 新增 | 取值 | 场景 |
| --- | --- | --- | --- |
| 尺寸 | `semantic.size.panel` → `{raw.size.300}` | 360 px | 日期 / 时间 / 级联面板宽度；`Transfer` 列表面板高度。复用既有 raw 值，不新增 raw 档位 |

- 不新增颜色、间距、排版、投影 token：面板底色 `bg.surface`、边框 `border.default`、投影 `elevation.*`、选中态 `action.primary.*`、错误文本 `status.danger.*`、触发器边框态复用批次 2 字段规则。
- 不加 `raw.size.060`：日历格与时间列项一律不小于 44px，复用 `semantic.size.control`，避免出现低于 44px 的点击目标。
- 允许的字面量尺寸仅 `1px` / `2px`，与 `requirements.md §7` 一致。
- 新增 token 需同步 `packages/tokens/src/semantic.tokens.json`，重建产物并 `UPDATE_SNAPSHOT=1 pnpm --filter @ahomeyonglin/tokens test`；若实现中发现仍缺语义 token，先改本规格再补。

## 5. 依赖与工程约束

- 新增依赖 `date-fns@4.4.0`（精确版本，不写 `^`），只允许在 `src/lib/date/**` 与组件内做日期计算；禁止在组件里手写日期算法。
- `src/lib/date/**` 提供纯函数：`parseISODate`、`formatISODate`、`parseTime`、`formatTime`、`buildMonthGrid`、`shiftMonth`、`inRange`，全部用 `node --test` 覆盖边界（跨月、闰年、月末、空值、非法串）。
- `Tree` 的面板与 `TreeSelect` 的浮层共用同一渲染，禁止复制一份「精简版树」。
- 本批 9 个组件不改动既有组件 API；如确需（例如 `Icon` 补 `clock`），先在本规格记录再改。

## 6. 文档站与验收

- `form` 分类新增 8 个预览（`DatePicker`、`DateRangePicker`、`TimePicker`、`TreeSelect`、`Cascader`、`Transfer`、`Upload`、`Form` 与 `FormItem` 同页），`display` 分类新增 `Tree`；不允许 `NO_PREVIEW`。
- 每个预览必须体现可切换状态：日期面板展开、区间选中、时间列选中、树展开、级联三层、Transfer 移动后、Upload 的 done 与 error 两种文件状态、Form 的 `error` 态。
- 验收项与批次 4 同构：token、lint、typecheck、build、registry 范围、纯函数单测、预览完整性、docs lint / test / build，加上四种组合配色、键盘、窄屏、44px 密度人工项。

## 7. 实现期偏差

| 项 | 规格原文 | 实际实现 | 原因 |
| --- | --- | --- | --- |
| `FormItem.htmlFor` | 必填 | 可选 | `CheckboxGroup` / `RadioGroup` 没有 `id`，分组字段无法被 `htmlFor` 关联；改为控件容器统一 `aria-labelledby`，单控件时才传 `htmlFor` |
| `Upload` 文案 | 「按钮与提示文案由 `label` / `description` 提供」 | 新增必填 `prompt` 与可选 `hint`，新增必填 `statusLabels` | `label` 已经是字段标签，拖拽区还需要独立主文案；文件状态是三种固定状态的文案，组件不得内置 |
| 时间列交互 | 「选中即关闭」 | 点击小时只更新待选小时，点击分钟才提交关闭 | 两列冲突：点小时就关闭会让分钟列永远无法参与 |
| 日历面板样式 | 未约定归属 | `src/lib/date/calendar.css`，两个日期组件共同引用 | 组件之间禁止读取对方私有样式；面板与日期格外观必须完全一致 |
| `DateRangePicker` 首端点回显 | 未约定 | 只显示已选端点，不显示区间占位符 | 组件不内置文案，未完成区间时无可展示的稳定符号 |

## 8. 待确认

无。四个影响 API 的边界已在 2026-12-12 确认（D1 / D11 / D6 / D10），实现期如需偏离，先改本文件再改代码，并在 `validation.md` 记录偏差。
