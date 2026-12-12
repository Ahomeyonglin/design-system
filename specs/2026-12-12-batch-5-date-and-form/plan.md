# 批次 5 · 实施计划

> 对应规格：`requirements.md`（v1.0，2026-12-12）
> 目标版本：0.9.0（minor）· 分支 `feat/batch-5-date-and-form`

## 0. 开工前置（可选但建议）

`specs/roadmap.md` 遗留项 `L1`：Modal / Drawer 的 Tab 逃逸未定性。本批 5 个浮层字段复用同一套 `src/lib/overlay` 焦点逻辑，如果焦点捕获本身有缺陷，会在本批被放大。建议先花一次浏览器实测得出「缺陷 / 环境」结论，再开始本批；用户要求直接开工时跳过，L1 保持未关闭。

## 1. 交付顺序

| 阶段 | 内容 | 关键动作 | 验证 |
| --- | --- | --- | --- |
| P1 | 依赖与 token | 安装 `date-fns@4.4.0`（精确版本）；新增 `semantic.size.panel` → `{raw.size.300}`；`Icon` 增加 `clock` | `tokens build` + `UPDATE_SNAPSHOT=1 tokens test` 后复跑 23 项；`ui build` 产物含新图标 |
| P2 | 日期纯函数 | `src/lib/date/` 六个函数 | `node --test` 覆盖跨月、闰年 2028-02、月末 31→1、空值、非法串 |
| P3 | `DatePicker` + `TimePicker` | 共用触发式字段底座 `src/lib/field-trigger/`（`button` + `aria-haspopup` / `aria-expanded`） | 面板展开、方向键 roving、Esc 还原焦点 |
| P4 | `DateRangePicker` | 复用日期面板，两次点击与自动交换 | 单测区间交换与 `inRange` 边界 |
| P5 | `Tree` + `TreeSelect` | `Tree` 先独立完成，`TreeSelect` 只做触发器与浮层组合 | 展开 / 选中 / 键盘；`TreeSelect` 不复制树逻辑 |
| P6 | `Cascader` + `Transfer` | 级联列与双栏 | 路径提交、叶子才关闭；`targetKeys` 增删 |
| P7 | `Upload` + `Form` / `FormItem` | 半受控上传；排版与错误展示 | done / error 两态、`FormItem` 的 `aria-describedby` |
| P8 | 收口 | `exports` 9+1 条、`registry.json`、`form` / `display` 预览、`packages/ui/AGENTS.md` 边界 | registry diff 只含本批；docs 预览无 `NO_PREVIEW` |

## 2. 提交切分（按上批反馈收敛粒度）

1. `feat(tokens): 新增 panel 尺寸与 clock 图标` —— token、图标、快照
2. `feat(ui): 新增日期与表单类组件` —— 9 个组件、`src/lib/date`、`src/lib/field-trigger`、exports、registry、预览
3. `docs(repo): 补充批次 5 规格与验收` —— 本目录三件套
4. `chore(repo): 更新变更日志` —— `changelog:write` 生成

## 3. 风险与预案

| 风险 | 预案 |
| --- | --- |
| 日期面板 360px 在 375px 窄屏溢出 | 面板用 `max-inline-size: calc(100vw - var(--semantic-space-inset-lg) * 2)` 收口；先在 375px 验证再收尾 |
| 44px 日期格导致 7 列拥挤 | 列间距用 `space.stack.*` 的最小档；不接受时改本规格而非组件内缩尺寸 |
| `date-fns` 打包体积进入主包 | 只从 `date-fns` 具名导入，预览按分类懒加载；构建后核对 `form` chunk 体积 |
| `FormItem` 的 `htmlFor` 与字段 `id` 脱节 | 预览与 docs 示例统一同一个 id；meta 的 `whenToUse` 写明必须成对传 |
| 浮层焦点缺陷（`L1`）放大 | 见 §0；若实测为缺陷，先修 `src/lib/overlay` 再继续 |

## 4. 验收

沿用批次 4 的 `validation.md` 结构：自动化 V1–V12 同构 + 运行时冒烟，人工 V13–V16 在发版前执行并当日回填；未执行不得记为通过。批次 4 的教训（`L2`）是发版早于人工验收，本批要求人工项先在本地完成再执行 `release:prepare`。
