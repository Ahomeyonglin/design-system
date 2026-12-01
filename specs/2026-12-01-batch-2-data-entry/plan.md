# 批次 2 · 数据录入组件 — 实施计划

> 上游：`requirements.md`（本目录）、`specs/2026-11-30-component-expansion/plan.md`

## 1. 分支与提交

- 从 `main` 切 `feat/batch-2-data-entry`，一个功能一个分支。
- 提交按主题拆分，标题遵循 `type(scope): 描述`：
  - `feat(ui): 新增 Checkbox、Radio 与分组组件`
  - `feat(ui): 新增 Switch、Slider 与 InputNumber`
  - `feat(ui): 新增 Select 并扩展 TextField 多行`
  - `chore(ui): 更新 registry 与预览`
  - 发版时按 `pnpm changelog:write` → `pnpm release:prepare minor` 执行，目标版本 0.5.0。

## 2. 实施顺序

每个组件都按 `.trae/skills/component-sync/SKILL.md` 的三件套流程执行：建目录 → 实现 → 样式 → meta → `build:registry` → lint。

1. **Checkbox**：原生 `input[type=checkbox]` + `Icon name="check"`；独立使用受控。
2. **CheckboxGroup**：`value: string[]`，Context 下发 `value` / `onChange` / `disabled`；组内 `Checkbox` 忽略自身 `checked`。
3. **Radio**：原生 `input[type=radio]`，脱离 `RadioGroup` 时在开发期抛错。
4. **RadioGroup**：`value: string`，Context 下发 `name` / `value` / `onChange`。
5. **Switch**：`button role="switch"` 或原生 `input`，二选一以实现简单为准；键盘 Space / Enter 可切换。
6. **Slider**：原生 `input[type=range]` 打底，轨道与填充用 `semantic.color.action.primary.*`；只做单值。
7. **InputNumber**：`text` 输入 + `plus` / `minus` 按钮；不引入数值格式化依赖，`min` / `max` / `step` 在组件内钳制。
8. **Select**：基于 `useOverlay` + `OverlayPortal`；单选 / 多选 / 可搜索；多选标签用 `Tag`；键盘符合 combobox 模式。
9. **TextField multiline**：`multiline` 切 `<textarea>`，自动高度；error / disabled 沿用现有分支。
10. **收口**：`exports`、`build:registry`、预览登记（`PREVIEW_IDS` + `form` 分类预览）、`validation.md` 回填。

## 3. 文件清单（预估）

| 类型 | 位置 |
| --- | --- |
| 组件 | `packages/ui/src/components/<PascalCase>/` 三件套 × 8 |
| 生成物 | `packages/ui/registry.json`（脚本产出） |
| 导出 | `packages/ui/package.json` 的 `exports` 增加 8 条 |
| 预览 | `apps/docs/src/lib/preview-registry.ts`、`apps/docs/src/lib/previews/form.tsx` |
| 文档 | `specs/2026-12-01-batch-2-data-entry/validation.md`、根 `AGENTS.md` §3 阶段状态 |

## 4. 验证命令

```bash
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

token 未改动，不需要重跑快照；若确需新增 token，先改 `requirements.md` 再执行 `UPDATE_SNAPSHOT=1 pnpm --filter @ahomeyonglin/tokens test`。

## 5. 风险与应对

| 风险 | 应对 |
| --- | --- |
| `Select` 键盘与 ARIA 组合复杂 | 先做单选打通 combobox 模式，再加多选与搜索；每步跑 lint / typecheck |
| 组与子项状态重复 | 只允许 Context 单一数据源；子项受控属性在组内被忽略 |
| 文档站预览膨胀 | 已按分类懒加载，新组件归入 `form` chunk，不再影响主包 |
| `Radio` 脱离 `RadioGroup` 误用 | 开发期抛错并在 meta 的 `whenNotToUse` 写明 |
| 新增组件遗漏预览导致 docs test 失败 | 每加一个组件立即登记 `PREVIEW_IDS` 与预览函数 |
