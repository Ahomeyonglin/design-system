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

## 4. 未通过的处理

- 自动化项失败：修实现，不改验收标准。
- 人工项失败：记录现象，回到对应组件修复后重跑全部自动化项。
