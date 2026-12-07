# 批次 3 · 浮层与反馈组件 — 实施计划

> 上游：`requirements.md`（本目录）、`specs/2026-11-30-component-expansion/plan.md`

## 1. 分支与提交

- 从 `main` 切 `feat/batch-3-feedback`，一个功能一个分支。
- 提交按主题拆分，标题遵循 `type(scope): 描述`：
  - `feat(tokens): 新增浮层尺寸 token`
  - `feat(ui): 新增 ModalSurface 与全局提示队列底座`
  - `feat(ui): 新增 Tooltip、Popover 与 Popconfirm`
  - `feat(ui): 新增 Modal 与 Drawer`
  - `feat(ui): 新增 Toast 与 Notification`
  - `feat(ui): 新增 Progress、Result 与 Skeleton`
  - `chore(ui): 更新 registry 与预览`
  - 发版时按 `pnpm changelog:write` → `pnpm release:prepare minor` 执行，目标版本 0.7.0。

## 2. 实施顺序

每个组件都按 `.trae/skills/component-sync/SKILL.md` 的三件套流程执行：建目录 → 实现 → 样式 → meta → `build:registry` → lint。

1. **token**：`raw.size.200 / 300 / 400 / 500`，`semantic.size.tooltip / notice / drawer / modal`；重建产物并更新快照。
2. **ModalSurface**：`src/lib/overlay/ModalSurface.tsx`，组合 Floating UI 焦点管理、`useScrollLock`、Esc 关闭、`aria-modal`，暴露 `open` / `onClose` / `dismissible` / `labelledBy`。
3. **notice 队列**：`src/lib/notice/` 存放队列、计时器与 id 生成；`ToastProvider` / `NotificationProvider` 只做渲染与 `aria-live` 区域。
4. **Tooltip**：基于 `useOverlay` 的 hover / focus 交互，`content` 只渲染文本；Esc 关闭；`open` 未传时内部管理显隐，传入时完全受控。
5. **Popover**：`useOverlay` click 触发 + Esc / 外部关闭；`content` 渲染任意节点；受控 / 非受控两条路径同一套 `useOverlay`，受控时不合并内部状态。
6. **Popconfirm**：`Popover` + `Button` 组合，`confirmText` / `cancelText` 必填，`onConfirm` 后关闭；`open` / `onOpenChange` 原样透传给 `Popover`。
7. **Modal**：`ModalSurface` + `surface-raised` + `scrim`；标题 id 由 `title` 生成，`footer` 插槽不内置按钮。
8. **Drawer**：复用 `ModalSurface`，右侧滑出，宽度 `semantic.size.drawer`。
9. **Toast / Notification**：宿主组件 + `useToast()` / `useNotification()`；最多 3 条、默认时长 3s / 5s。
10. **Progress / Result / Skeleton**：纯展示组件；`Progress` 用 `motion` token 做不确定动画，`Skeleton` 用 `motion` 微光。
11. **收口**：`exports` 增加 10 条（含两个 Provider 与两个 hook 的导出路径）、`build:registry`、预览登记（`PREVIEW_IDS` + `feedback` 分类预览）、`validation.md` 回填。

## 3. 文件清单（预估）

| 类型 | 位置 |
| --- | --- |
| token | `packages/tokens/src/raw.tokens.json`、`semantic.tokens.json`、`packages/tokens/tests/__snapshots__/` |
| 组件 | `packages/ui/src/components/<PascalCase>/` 三件套 × 10 |
| 底座 | `packages/ui/src/lib/overlay/ModalSurface.tsx`、`packages/ui/src/lib/notice/` |
| 生成物 | `packages/ui/registry.json`（脚本产出） |
| 导出 | `packages/ui/package.json` 的 `exports` |
| 预览 | `apps/docs/src/lib/preview-registry.ts`、`apps/docs/src/lib/previews/feedback.tsx` |
| 文档 | `specs/2026-12-04-batch-3-feedback/validation.md`、根 `AGENTS.md` §3 阶段状态 |

## 4. 验证命令

```bash
pnpm --filter @ahomeyonglin/tokens build
UPDATE_SNAPSHOT=1 pnpm --filter @ahomeyonglin/tokens test
pnpm --filter @ahomeyonglin/ui lint
pnpm --filter @ahomeyonglin/ui test
pnpm --filter @ahomeyonglin/ui typecheck
pnpm --filter @ahomeyonglin/ui build
pnpm --filter @ahomeyonglin/docs lint
pnpm --filter @ahomeyonglin/docs test
pnpm --filter @ahomeyonglin/docs build
pnpm commit:check
pnpm changelog:check
pnpm release:check
```

## 5. 风险与应对

| 风险 | 应对 |
| --- | --- |
| 焦点捕获与还原在多层浮层下失效 | 先做单层 Modal / Drawer，验证 Tab 循环与焦点还原，再接入 Popconfirm |
| 队列计时器使测试不稳定 | 队列纯函数化（入队 / 出队 / 到期），计时器通过参数注入，测试用假定时器 |
| 浮层动画与 `prefers-reduced-motion` 冲突 | 动画只写在 `@media (prefers-reduced-motion: no-preference)` 内，降级路径无过渡 |
| 预览需要交互才能看到浮层，截图为空 | 预览默认关闭，浮层由点击 / 悬停打开，卡片只展示触发按钮。不采用「默认展开」：组件地图页会同时挂载全部预览，默认展开会叠加多个模态、锁死页面滚动并自动弹出提示 |
| 新增宽度 token 影响快照与展示页 | token 先行提交，快照与 `/space` 同步验证后再动组件 |
| 组件内直接引用 Floating UI 导致底座分裂 | 在 `scripts/lint-components.mjs` 新增检查：`src/components/**` 禁止 import `@floating-ui/react` |
