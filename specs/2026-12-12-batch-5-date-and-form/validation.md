# Validation — 批次 5 · 日期选择与表单组件

> 对应规格：`requirements.md`（v1.0，2026-12-12）· `plan.md`
> 状态：自动化项与运行时冒烟通过；人工项 `V13`–`V16` 未执行，发版前必须完成 · 更新 2026-12-12
> 规则：每一项必须有可复现证据（命令输出、产物片段、截图），不接受「看起来没问题」。发版前未执行的项保持「未执行」，不得改记为通过（批次 4 的教训见 `specs/roadmap.md` 遗留项 `L2`）。

## 1. 自动化检查

| # | 检查 | 命令 / 操作 | 期望 |
| --- | --- | --- | --- |
| V1 | 依赖锁定 | `packages/ui/package.json` | `date-fns` 为 `4.4.0`，无 `^` / `~` |
| V2 | token 新增 | `pnpm --filter @ahomeyonglin/tokens build` | 四个组合各 180 个 token，含 `--semantic-size-panel` |
| V3 | token 快照 | `UPDATE_SNAPSHOT=1 pnpm --filter @ahomeyonglin/tokens test` 后复跑 | 23 pass / 0 fail |
| V4 | 日期纯函数 | `node --test tests/date.test.mjs` | 跨月、闰年、月末、非法串、区间交换、上下限全部通过 |
| V5 | 组件 lint | `pnpm --filter @ahomeyonglin/ui lint` | 53 个组件通过 |
| V6 | 类型 | `pnpm --filter @ahomeyonglin/ui typecheck` | 通过 |
| V7 | 产物 | `pnpm --filter @ahomeyonglin/ui build` | `dist/components` 含 10 个新目录 |
| V8 | registry 范围 | `build:registry` 后 `git diff registry.json` | 53 个组件，diff 只含 10 个新条目与排序位移 |
| V9 | 结构与导出 | `pnpm --filter @ahomeyonglin/ui test` | 49 pass / 0 fail，含三件套、meta v2、exports、共享日期函数 |
| V10 | 预览完整性 | `pnpm --filter @ahomeyonglin/docs test` | 21 pass / 0 fail，无 `NO_PREVIEW` |
| V11 | 文档站 lint / 构建 | `docs lint` + `docs build` | 通过；`form` chunk 独立产出 |
| V12 | 运行时冒烟 | 见 §3 | DatePicker 选日期、Tree 展开与选中正常，控制台无错误 |

## 2. 人工验收（发版前执行）

| # | 检查 | 期望 |
| --- | --- | --- |
| V13 | 四组合配色 | light / dark × base / zhixing 下：日期格选中、区间底色、时间列选中、树选中、级联选中列、Transfer 选中项、Upload 三种状态色、FormItem 错误文本均可辨识且对比度达标 |
| V14 | 键盘 | DatePicker：方向键、Home / End、Enter 选中、Esc 关闭并还原焦点；Tree：上下键、左右展开收起、Home / End、Enter 选中；TimePicker：列内上下键；所有浮层 Esc 可关 |
| V15 | 窄屏 | 768px 与 375px 下：日期 / 时间 / 树 / 级联 / Transfer 浮层不横向溢出，面板可内部滚动；Form 双列在窄屏下的表现由使用方决定，需记录结论 |
| V16 | 44px 密度 | 日历 7 列在真实页面的密度是否可接受；不可接受时先改 `requirements.md` 再调 token，不在组件内局部缩小 |

## 3. 运行时冒烟证据

| 项 | 证据 | 结论 |
| --- | --- | --- |
| DatePicker | 预览页点击「生效日期」打开 `dialog`，含周一至周日表头与 2026-11-30 ~ 2027-01-10 日期格；点击 2026-12-05 后面板关闭，触发器文本由 `2026-12-09` 变为 `2026-12-05`；控制台空 | 通过 |
| Tree | 点击「工程」后出现「持续集成」「发版」，`aria-expanded="true"`；点击「持续集成」后该行 `aria-selected="true"`，背景 `oklch(0.5592 0.2131 1.33)`（品牌色），未选中行透明 | 通过 |
| 控制台 | 两次冒烟的 `browser_console_messages` 均为空 | 通过 |

## 4. 实现期偏差记录

见 `requirements.md` §7：`FormItem.htmlFor` 改为可选、`Upload` 增加 `prompt` / `hint` / `statusLabels`、时间列交互改为「点分钟才提交」、日历面板样式下沉到 `src/lib/date/calendar.css`、`DateRangePicker` 未完成区间时只显示已选端点。

## 5. 风险与待观察

- `date-fns` 进入 `form` chunk（构建输出 69.63 kB，gzip 18.00 kB），只从 `date-fns` 具名导入，未回流主包；后续若要继续压缩体积，可改为按函数子路径导入。
- 均未执行：V13 / V14 / V15 / V16。未回填前本批不得直接发正式版本。
