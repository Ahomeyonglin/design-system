# 批次 3 · 浮层与反馈组件 — 验收清单

> 上游：`requirements.md` / `plan.md`（本目录）
> 状态：2026-12-04 建立，实现完成后逐项回填证据

## 1. 自动化检查

| # | 检查 | 命令 / 操作 | 期望 |
| --- | --- | --- | --- |
| V1 | 组件登记完整 | `pnpm --filter @ahomeyonglin/ui build:registry` | registry 新增 Tooltip、Popover、Popconfirm、Modal、Drawer、Toast、Notification、Progress、Result、Skeleton，共 31 个组件；Provider 与 hook 不进 registry |
| V2 | 三件套与 meta | `pnpm --filter @ahomeyonglin/ui lint` | 每个新组件三件套齐全；meta 为 schemaVersion 2，`whenToUse` 非空，`whenNotToUse.use` 与 `related` 指向存在的组件 |
| V3 | 禁硬编码 | 同上 | 无 hex / `--raw-*` / 写死间距、圆角、字号、宽度；尺寸只来自 `semantic.size.*` |
| V4 | 类型与产物 | `pnpm --filter @ahomeyonglin/ui typecheck && pnpm --filter @ahomeyonglin/ui build` | 通过；`dist/components` 含 31 个目录；`exports` 指向的 `.js` / `.d.ts` 均存在，含两个 Provider 与两个 hook |
| V5 | 图标名称受控 | `pnpm --filter @ahomeyonglin/ui test` | 新组件只使用 `close` / `info` / `success` / `warning` / `error`；集合外名称导致 lint 失败 |
| V6 | 预览完整性 | `pnpm --filter @ahomeyonglin/docs test` | 10 个新组件均已登记预览，无「暂无预览」 |
| V7 | 文档站 | `pnpm --filter @ahomeyonglin/docs lint && test && build` | 全部通过；`feedback` 预览按分类懒加载 |
| V8 | 底座复用 | `grep -rn "@floating-ui/react" packages/ui/src/components` | 无结果；定位与焦点管理全部在 `src/lib/overlay`，队列逻辑全部在 `src/lib/notice` |
| V9 | token 变更 | `pnpm --filter @ahomeyonglin/tokens test` | 新增 4 个尺寸 token；快照已更新且无其他 diff；`/space` 页可见 |
| V10 | 提交与日志 | `pnpm commit:check && pnpm changelog:check` | 通过，`[Unreleased]` 由脚本生成 |
| V11 | 发版 | `pnpm release:prepare minor && pnpm release:check` | 版本 0.7.0，tag 与日志一致 |
| V12 | 队列行为 | `pnpm --filter @ahomeyonglin/ui test` | 假定时器下：Toast 最多 3 条、超出排队；到期自动移除；`dismiss(id)` 立即移除；重复渲染不重复计时 |
| V13 | 减弱动效 | 代码审查 + 浏览器 `prefers-reduced-motion: reduce` | `Progress` / `Skeleton` / 浮层进出场无过渡，内容与状态仍可读 |
| V14 | 受控状态 | `pnpm --filter @ahomeyonglin/ui test` | 传入 `open` 时，hover / click / Esc 只触发 `onOpenChange`，显隐完全由 `open` 决定；未传 `open` 时默认触发行为不回退；`Modal` / `Drawer` 的 `onClose` 不自行改状态 |

## 2. 人工验收

| # | 检查 | 期望 |
| --- | --- | --- |
| V15 | 键盘与焦点 | Tooltip 在 focus 时出现、Esc 消失；Popover 可 Esc 与点击外部关闭；Modal / Drawer 打开后 Tab 在面板内循环，Esc 关闭，关闭后焦点回到触发元素，页面滚动恢复 |
| V16 | 配色 | light / dark × base / zhixing 四组合下，`scrim` 压暗、浮层投影、四种 `tone`（Progress / Result）与 Skeleton 弱化块均正确，文字对比度达标 |

## 3. 证据记录

| 项 | 证据 | 执行日期 | 结果 |
| --- | --- | --- | --- |
| V1 | 待回填 | — | — |
| V2 | 待回填 | — | — |
| V3 | 待回填 | — | — |
| V4 | 待回填 | — | — |
| V5 | 待回填 | — | — |
| V6 | 待回填 | — | — |
| V7 | 待回填 | — | — |
| V8 | 待回填 | — | — |
| V9 | 待回填 | — | — |
| V10 | 待回填 | — | — |
| V11 | 待回填 | — | — |
| V12 | 待回填 | — | — |
| V13 | 待回填 | — | — |
| V14 | 待回填 | — | — |
| V15 | 待回填 | — | — |
| V16 | 待回填 | — | — |

## 4. 未通过的处理

- 自动化项失败：修实现，不改验收标准。
- 人工项失败：记录现象，回到对应组件修复后重跑全部自动化项。
