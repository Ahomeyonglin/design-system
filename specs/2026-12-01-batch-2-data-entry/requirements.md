# 批次 2 · 数据录入组件 — 需求规格

> 状态：已确认 v1.0 · 2026-12-01
> 上游：`specs/2026-11-30-component-expansion/requirements.md` §6 批次 2、`specs/mission.md`、`specs/tech-stack.md`、`specs/roadmap.md` S5、根 `AGENTS.md`
> 前置：阶段 0.5 浮层底座已完成（`src/lib/overlay`），批次 1 的 token 与 meta v2 已就绪

## 1. 目标与非目标

**目标**：补齐表单型控件 7 个组件，并把 `TextField` 扩展到多行输入，使 AI 组装表单页时不必内联实现。

**非目标**：虚拟滚动、远程搜索、选项分组、级联、自定义选项渲染、多选上限、表单校验框架（`Form` 属批次 5）；不新增第三方依赖。

## 2. 已确认决策

| 编号 | 决策 | 结论 |
| --- | --- | --- |
| D1 | `Select` 范围 | 本批一次做全：单选、多选、可搜索 |
| D2 | 组合式选项 | `CheckboxGroup` / `RadioGroup` 采用子组件结构：`<CheckboxGroup><Checkbox value="a" /></CheckboxGroup>`、`<RadioGroup><Radio value="a" /></RadioGroup>`；因此新增 `Radio` 组件，取消原「`RadioGroup` 不对外暴露 Radio」的决定 |
| D3 | 组与子项通信 | `Group` 通过 React Context 下发 `value` / `onChange` / `disabled` / `name`；子项只声明 `value` 与文案，不自行管理选中态 |
| D4 | `TextField` 多行 | `multiline?: boolean`，渲染 `<textarea>` 并随内容自动增高；不提供 `rows` |
| D5 | 取值类型 | 单选、`RadioGroup`、`Select` 单选取 `string`；`CheckboxGroup` 与 `Select` 多选取 `string[]` |
| D6 | token | 不新增 token：复用 `semantic.size.control`、`radius.control` / `pill`、`color.action.primary.*`、`color.bg.surface-raised`、`color.border.*`、`elevation.overlay`、`z-index.dropdown`、`size.indicator` |
| D7 | 无障碍 | `Checkbox` / `Radio` / `Switch` 用原生 `input`；`Select` 用 combobox 模式（`role="combobox"`、`aria-expanded`、`aria-activedescendant`、`listbox` / `option`），键盘支持方向键、Home / End、Enter、Esc |

## 3. 组件清单

| 组件 | API 要点 | 备注 |
| --- | --- | --- |
| `Checkbox` | `checked` / `defaultChecked`? 本批只做受控 `checked` + `onChange`、`disabled`、`value`、`children` | 组内由 Context 接管，独立使用时受控 |
| `CheckboxGroup` | `value: string[]`、`onChange`、`disabled`、`children` | 不做 `options` 数组 |
| `Radio` | `value`、`disabled`、`children` | 仅组内使用，脱离 `RadioGroup` 时报错 |
| `RadioGroup` | `value: string`、`onChange`、`disabled`、`name`、`children` | — |
| `Switch` | `checked`、`onChange`、`disabled`、`label` | 开关语义用 `role="switch"` |
| `Slider` | `value`、`onChange`、`min`、`max`、`step`、`disabled` | 仅单值，区间留后续 |
| `InputNumber` | `value`、`onChange`、`min`、`max`、`step`、`disabled`、`label` | 增减按钮复用 `Icon` 的 `plus` / `minus` |
| `Select` | `value: string \| string[]`、`onChange`、`multiple`、`searchable`、`placeholder`、`disabled`、`children`（`Option`）| 浮层用 `useOverlay` + `OverlayPortal` |
| `TextField` | 新增 `multiline?: boolean` | `<textarea>` 自动高度，样式复用现有输入框 token |

所有组件高度统一 44px，不暴露 `size`。

## 4. 依赖与约束

- `Select` 必须基于 `src/lib/overlay`，禁止另写定位逻辑。
- 图标只能来自 `Icon` 固定集合（已由 lint 校验）；`Select` 需要 `chevron-down` / `check` / `close`，均已在集合内。
- 组件间单向依赖：`Select` 可消费 `Icon`、`Tag`（多选标签），`InputNumber` 消费 `Icon`；不得反向。
- 每个组件产出三件套 + `component.meta.json`（`schemaVersion: 2`，`whenToUse` / `whenNotToUse` / `related` 齐全），并登记预览。

## 5. 验收

见 `validation.md`。人工项只保留键盘操作与四组合配色两类。
