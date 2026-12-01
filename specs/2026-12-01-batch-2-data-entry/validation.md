# 批次 2 · 数据录入组件 — 验收清单

> 上游：`requirements.md` / `plan.md`（本目录）
> 状态：2026-12-01 建立，实现完成后逐项回填证据

## 1. 自动化检查

| # | 检查 | 命令 / 操作 | 期望 |
| --- | --- | --- | --- |
| V1 | 组件登记完整 | `pnpm --filter @ahomeyonglin/ui build:registry` | registry 新增 Checkbox、CheckboxGroup、Radio、RadioGroup、Switch、Slider、InputNumber、Select，共 21 个组件 |
| V2 | 三件套与 meta | `pnpm --filter @ahomeyonglin/ui lint` | 每个新组件三件套齐全；meta 为 schemaVersion 2，`whenToUse` 非空，`whenNotToUse.use` 与 `related` 指向存在的组件 |
| V3 | 禁硬编码 | 同上 | 无 hex / `--raw-*` / 写死间距、圆角、字号；出现 `data-size` 失败 |
| V4 | 类型与产物 | `pnpm --filter @ahomeyonglin/ui typecheck && pnpm --filter @ahomeyonglin/ui build` | 通过；`dist/components` 含 21 个目录；`exports` 指向的 `.js` / `.d.ts` 均存在 |
| V5 | 图标名称受控 | `pnpm --filter @ahomeyonglin/ui test` | 新组件使用集合外图标名时 lint 失败 |
| V6 | 预览完整性 | `pnpm --filter @ahomeyonglin/docs test` | 8 个新组件均已登记预览，无「暂无预览」 |
| V7 | 文档站 | `pnpm --filter @ahomeyonglin/docs lint && test && build` | 全部通过；预览仍按分类产出 chunk |
| V8 | Select 复用底座 | 代码审查 + `grep -rn "floating-ui" packages/ui/src/components` | 组件内无直接定位实现，全部走 `src/lib/overlay` |
| V9 | token 未变 | `pnpm --filter @ahomeyonglin/tokens test` | 23 pass，快照无 diff |
| V10 | 提交与日志 | `pnpm commit:check && pnpm changelog:check` | 通过，`[Unreleased]` 由脚本生成 |
| V11 | 发版 | `pnpm release:prepare minor && pnpm release:check` | 版本 0.5.0，tag 与日志一致 |

## 2. 人工验收

| # | 检查 | 期望 |
| --- | --- | --- |
| V12 | 键盘操作 | Checkbox / Radio / Switch 可用 Space 切换；Slider 方向键步进；Select 支持方向键、Home / End、Enter、Esc，多选可用退格移除标签 |
| V13 | 焦点与配色 | 所有新控件 Tab 可聚焦且焦点轮廓可见；light / dark × base / zhixing 四组合下选中、禁用、错误态颜色正确 |

## 3. 证据记录

| 项 | 证据 | 执行日期 | 结果 |
| --- | --- | --- | --- |
| V1 | `build:registry` 后 `registry.json` 共 21 个组件，新增 Checkbox、CheckboxGroup、Radio、RadioGroup、Switch、Slider、InputNumber、Select | 2026-12-01 | 通过 |
| V2 | `ui lint` 输出「✔ 组件 lint 通过（21 个组件）」 | 2026-12-01 | 通过 |
| V3 | 同上；8 个新组件样式只引用 `--semantic-*`，无 hex / `--raw-*` / 写死间距、圆角、字号，无 `data-size` | 2026-12-01 | 通过 |
| V4 | `ui typecheck` 与 `ui build` 通过；`dist/components` 含 21 个目录，`dist/lib/overlay` 含 `FloatingSurface` | 2026-12-01 | 通过 |
| V5 | `ui test` 20 项通过，含 Icon 未登记名称反例；新组件只使用 `check` / `chevron-down` / `plus` / `minus` | 2026-12-01 | 通过 |
| V6 | `docs test` 19 项通过，8 个新组件均已登记 `PREVIEW_IDS`，无「暂无预览」 | 2026-12-01 | 通过 |
| V7 | `docs lint`、`docs test`、`docs build` 通过；预览仍按分类懒加载，`form` chunk 56.83 kB | 2026-12-01 | 通过 |
| V8 | 组件目录无 `floating-ui` 直接引用；定位统一经 `src/lib/overlay`（新增 `FloatingSurface`，`useOverlay` 增加 `matchReferenceWidth`） | 2026-12-01 | 通过 |
| V9 | `tokens test` 23 pass，快照无 diff | 2026-12-01 | 通过 |
| V10 | 提交 `a15407f`、`8181367`、`735beb8`；`commit:check` 与 `changelog:check` 均通过，`[Unreleased]` 由 `changelog:write` 生成 | 2026-12-01 | 通过 |
| V11 | `release:prepare minor` 得 0.5.0，提交 `9c8063f`，tag `v0.5.0` 已推；`release:check`、`changelog:check` 通过；Publish 工作流发布 `@ahomeyonglin/tokens@0.5.0` 与 `@ahomeyonglin/ui@0.5.0`，registry `latest` 与 tarball 均核验通过 | 2026-12-02 | 通过 |
| V12 | 浏览器逐项操作（`docs preview`，`127.0.0.1:4173`）：Select 触发器 Tab 聚焦后 ArrowDown 展开、End / Home 跳末首项、Enter 选中并关闭、Esc 关闭且焦点留在触发器；多选状态选两项后 Backspace 移除「组件」标签，剩「Token」；Checkbox / Switch Space 切换、Radio 方向键换选、Slider ArrowRight / ArrowLeft 按 5 步进 | 2026-12-01 | 通过 |
| V13 | 四组合逐个读取计算值：选中态 `action.primary.bg` 在 light/base 与 dark/base 均为 base brand-500（`rgb(206, 27, 108)`），light/zhixing 为 brand-500（`oklch(0.3734 0.1126 259.588)`），dark/zhixing 为 brand-400（`oklch(0.5 0.128 259.59)`，暗底提亮）；禁用态 `action.primary.bg-disabled` 暗色为 neutral-800（`oklch(0.31 0 0)`）、浅色为 neutral-300；错误态文字暗色取 `status.danger.text` = danger-200、浅色取 danger-700；Tab 聚焦时控件出现可见焦点描边 | 2026-12-01 | 通过 |

## 4. 未通过的处理

- 自动化项失败：修实现，不改验收标准。
- 人工项失败：记录现象，回到对应组件修复后重跑全部自动化项。
