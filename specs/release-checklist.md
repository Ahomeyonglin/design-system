# 发版前人工验收清单

> 适用：每次 `pnpm release:prepare` 之前。
> 覆盖范围：自动化测不到的部分——键盘焦点、减弱动效、主题配色、受控行为。
> 自动化项见各批次的 `validation.md`；本清单只补人工缺口，不替代自动化。

## 1. 前提

```bash
pnpm --filter @ahomeyonglin/docs dev
```

- 组件页地址：`/components/<Id>?theme=<light|dark>&brand=<base|zhixing>`。
- 四种组合：`light/base`、`dark/base`、`light/zhixing`、`dark/zhixing`（`zhixing` 只在 dark 下覆盖品牌色）。
- 减弱动效：Chrome DevTools → Rendering → `Emulate CSS media feature prefers-reduced-motion` 选 `reduce`，比改系统设置更可控。

## 2. 键盘与焦点

| # | 操作 | 期望 |
| --- | --- | --- |
| A1 | 打开 `/components/Modal`，点击「打开对话框」（预览默认关闭，避免组件地图页同时开多个浮层） | Tab 只在面板内循环，在最后一个可聚焦元素上按 Tab 回到第一个；Shift+Tab 反向同样不逃出（批次 3 曾观察到焦点逃出面板，见该批 `validation.md` V15，执行时重点确认） |
| A2 | 同上面板按 Esc | 面板关闭 |
| A3 | 用「打开对话框」按钮重新打开，再按 Esc | 关闭后焦点回到「打开对话框」按钮，Tab 一次即可再次触发 |
| A4 | 同上，页面上下滚动 | 面板打开期间页面不滚动；关闭后滚动恢复，位置不变 |
| A5 | `/components/Drawer` 重复 A1–A4 | 同上；面板从右侧滑出，宽度 400px |
| A6 | 把 `dismissible` 设为 `false` 的示例（如页面已有）按 Esc / 点遮罩 | 面板不关闭，只有关闭按钮可用；若页面无此示例，跳过并记录 |
| A7 | `/components/Tooltip` 预览中把鼠标移出并用 Tab 离开触发元素 | 气泡消失；重新 focus 触发元素时气泡再次出现 |
| A8 | `/components/Popover` 点击触发元素 | 打开；按 Esc 关闭；再打开后点击页面空白处关闭 |
| A9 | `/components/Popconfirm` 点「取消」 | 气泡关闭，`onConfirm` 未触发（无删除动作发生） |
| A10 | `/components/Popconfirm` 点「删除」 | 气泡关闭 |

## 3. 减弱动效

在 DevTools 打开 `prefers-reduced-motion: reduce` 后逐项检查。

| # | 操作 | 期望 |
| --- | --- | --- |
| B1 | `/components/Progress` 切到 `indeterminate` | 进度条不再滑动，静止显示一段进度块，可读 |
| B2 | `/components/Skeleton` | 占位块不闪烁，结构仍可辨认 |
| B3 | `/components/Tooltip`、`/components/Popover` 显示浮层 | 无淡入过程，直接出现 |
| B4 | `/components/Modal`、`/components/Drawer` 打开 | 无淡入 / 无滑入，直接出现；内容与 `aria-modal` 正常 |
| B5 | `/components/Toast`、`/components/Notification` 触发 | 提示直接出现，不位移、不淡入；自动消失时长不变 |

## 4. 配色与主题

四种组合各走一遍 `/components/Modal`、`/components/Result`、`/components/Progress`、`/components/Skeleton`、`/components/Toast`。

| # | 检查 | 期望 |
| --- | --- | --- |
| C1 | Modal 遮罩 | 页面被压暗但仍能辨认轮廓；面板与遮罩边界清楚 |
| C2 | 浮层投影 | Modal / Drawer 用 `elevation.modal`，Tooltip / Popover 用 `elevation.overlay`，Toast / Notification 用 `elevation.toast`，四组合下都不糊成一片 |
| C3 | Progress 四种 tone | `brand` 用主操作色；`success` / `warning` / `danger` 与 Alert 的对应状态色一致 |
| C4 | Result 四种 tone | 图标底色与文字色同 Alert；图标与标题对比度达标 |
| C5 | Skeleton | 弱化块比页面底色略深，不抢正文；dark 下仍可辨认 |
| C6 | Toast / Notification 四种 tone | 图标颜色与 tone 对应；标题、描述在 dark 下不发灰到看不清 |
| C7 | zhixing 暗色 | `action.primary` 使用品牌 400/500，Progress 的 `brand` 与按钮主色一致 |

## 5. 受控行为与开关稳定性

预览页把 `open` 接回了预览状态，所以这里验的是「开关不打架、不残留」，而不是受控分支本身（受控分支由 `src/lib/overlay/useControllableOpen` 保证：传 `open` 时不写内部状态）。

| # | 操作 | 期望 |
| --- | --- | --- |
| D1 | `/components/Tooltip` 鼠标移入再移出触发元素 | 气泡跟随开合，不出现“关了又弹”的闪烁 |
| D2 | `/components/Popover` 依次用点击、Esc、点击外部关闭，再重新点击打开 | 三种关闭方式都生效；重新打开正常，无两份浮层叠加 |
| D3 | `/components/Modal` 与 `/components/Drawer` 点遮罩、按 Esc | 都经 `onClose` 关闭；关闭后不出现自行重开的抖动 |
| D4 | 任一浮层连续快速开关 5 次 | 无残留遮罩；`document.body.style.overflow` 为空；DOM 中不残留多余的浮层节点 |

## 6. 发版前自动化

按顺序执行，任一失败即停止发版：

```bash
pnpm --filter @ahomeyonglin/tokens build
UPDATE_SNAPSHOT=1 pnpm --filter @ahomeyonglin/tokens test
pnpm --filter @ahomeyonglin/ui lint
pnpm --filter @ahomeyonglin/ui typecheck
pnpm --filter @ahomeyonglin/ui build
pnpm --filter @ahomeyonglin/ui test
pnpm --filter @ahomeyonglin/ui build:registry
git diff --exit-code -- packages/ui/registry.json
pnpm --filter @ahomeyonglin/docs lint
pnpm --filter @ahomeyonglin/docs test
pnpm --filter @ahomeyonglin/docs build
VITE_BASE=/design-system/ pnpm --filter @ahomeyonglin/docs build
pnpm commit:check
pnpm changelog:write
pnpm changelog:check
pnpm release:prepare <patch|minor|major>
pnpm release:check
```

## 7. 记录

- 逐项结果回填到当批发版的 `validation.md`「证据记录」，写执行日期与结论。
- 人工项失败：先修实现，再重跑第 6 节全部自动化项。
- 本清单自身变更时，同步对应 `validation.md` 的引用，不复制条目内容。
