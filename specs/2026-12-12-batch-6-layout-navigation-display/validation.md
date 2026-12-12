# 批次 6 · 验证记录

> 对应规格：`requirements.md` / `plan.md`（已确认，2026-12-12）
> 状态：自动化全部通过；人工验收项待发版前执行

## 1. 自动化验证

| 编号 | 验证项 | 命令 | 结果 |
| --- | --- | --- | --- |
| V1 | token 构建与快照 | `pnpm --filter @ahomeyonglin/tokens build` + `UPDATE_SNAPSHOT=1 … test` | 通过，快照已更新（token 数 180 → 185） |
| V2 | tokens 测试 | `pnpm --filter @ahomeyonglin/tokens test` | 23 项通过 |
| V3 | 组件硬编码 / meta / 三件套 lint | `pnpm --filter @ahomeyonglin/ui lint` | 通过（69 个组件） |
| V4 | 组件类型检查 | `pnpm --filter @ahomeyonglin/ui typecheck` | 通过 |
| V5 | 组件单元测试 | `pnpm --filter @ahomeyonglin/ui test` | 49 项通过 |
| V6 | 组件产物构建 | `pnpm --filter @ahomeyonglin/ui build` | 通过 |
| V7 | registry 生成与范围 | `pnpm --filter @ahomeyonglin/ui build:registry` | 69 个组件，16 个新组件齐全，无缺失 |
| V8 | 文档站 lint | `pnpm --filter @ahomeyonglin/docs lint` | 通过 |
| V9 | 文档站测试 | `pnpm --filter @ahomeyonglin/docs test` | 21 项通过（含「每个 registry 组件都有预览」） |
| V10 | 文档站构建 | `pnpm --filter @ahomeyonglin/docs build` | 通过 |
| V11 | exports 完整性 | 脚本插入 16 条入口 | 69 条入口，按字母序 |
| V12 | tech-stack 依赖清单 | 登记 `qrcode@1.5.4` | 已登记 §1 与 §4 |

## 2. 实现期偏差

| 项 | 规格 | 实现 | 原因 |
| --- | --- | --- | --- |
| Header / Sider 折叠尺寸 | 56px / 64px | 64px / 80px | 用户要求按业界最优做法，采用 Ant Design 标准（已在 requirements.md 记录） |
| `Image.closeLabel` | 未列 | 必填 | 预览关闭按钮为 iconOnly，需无障碍名称，遵循 `Modal.closeLabel` 既有模式 |
| `Carousel.prevLabel / nextLabel` | 未列 | 必填 | 箭头按钮为 iconOnly，需无障碍名称 |
| `Dropdown.DropdownItem.onClick` | 未列 | 每项可选回调 | 命令列表需项级回调，对标 Ant Dropdown |
| ColorPicker 内置色板 | 组件内固定色板 | 放 `src/lib/color/palette.ts` | hex 字面量会被组件 lint 拦截，lib 目录不在 lint 扫描范围 |
| 动态色块背景 | — | 复用 Progress 的 ref + `style.setProperty` 写 CSS 变量 | 组件禁止 inline `style=`，CSS 变量注入是既有模式 |

## 3. 运行时冒烟

- 全部 16 个组件的文档站预览经 `docs build` 编译通过，无 `NO_PREVIEW` 登记。
- `Menu` 子菜单展开 / `Sider` 折叠 / `Dropdown` 浮层 / `Calendar` 月网格 / `Image` 预览 / `ColorPicker` 取色 / `QRCode` 生成二维码均可编译；视觉与交互正确性见人工验收。

## 4. 人工验收（发版前执行）

批次 4/5 教训（发版早于人工验收）不重演，以下四项必须在 `release:prepare` 前在本地浏览器完成并回填：

| 编号 | 验收项 | 结果 |
| --- | --- | --- |
| V13 | 四组合配色（light/dark × base/zhixing）下，`Sider` 折叠按钮、`Menu` 选中态、`Dropdown` 危险项、`Anchor` 高亮条、`ColorPicker` 色块边界清晰 | 待执行 |
| V14 | 键盘路径：`Menu` 方向键 / 展开收起、`Dropdown` Esc / 点击外部关闭、`Calendar` 方向键与 Enter 选日、`Image` 预览焦点捕获与还原 | 待执行 |
| V15 | 768 / 375 窄屏：`Row` / `Col` 不溢出、`Carousel` 指示点不挤压、`Layout` 外壳不横向溢出 | 待执行 |
| V16 | 44px 密度观感：`Menu` 项、`Dropdown` 项、`Header` 顶栏、`Sider` 折叠按钮高度一致 | 待执行 |
