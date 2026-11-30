# 组件扩容 — 实施计划（阶段 0 + 批次 1）

> 状态：待确认 v0.2 · 2026-11-30
> 对应需求：`specs/2026-11-30-component-expansion/requirements.md`（全量对标，约 60 个）
> 本计划只覆盖阶段 0 与批次 1；批次 2–6 各自另立计划。

## 1. 阶段 0 · 基础设施

### 0.1 token 扩容 POC

先验证再落地，避免把不支持的 DTCG 类型写进源文件。

1. 在 tokens 包加最小 fixture：一个 `shadow`、一个 `duration`、一个 `cubicBezier`。
2. 构建并检查产物：CSS 变量、JSON、类型声明是否符合预期。
3. POC 通过后按顺序加入：

| 类别 | 源 token | 语义 token |
| --- | --- | --- |
| 尺寸 | `raw.size.100`（44）、`raw.space.300` | `semantic.size.control`、`semantic.size.indicator` |
| 投影 | `raw.shadow.100 / 200 / 300` | `semantic.elevation.overlay / modal / toast` |
| 层级 | — | `semantic.z-index.dropdown / sticky / overlay / toast` |
| 动效 | `raw.motion.duration.fast / base / slow`、`raw.motion.easing.standard / enter / exit` | `semantic.motion.duration.*`、`semantic.motion.easing.*` |
| 描边 | `raw.border-width.100 / 200`（1 / 2） | `semantic.icon.stroke-width` |
| 颜色 | — | `semantic.color.text.link` / `link-hover`（亮 brand.700/800，暗 brand.300/200） |

4. 重新构建 + 更新快照：

```bash
pnpm --filter @ahomeyonglin/tokens build
UPDATE_SNAPSHOT=1 pnpm --filter @ahomeyonglin/tokens test
```

5. 文档站 `/space` 扩展为「尺寸 · 投影 · 层级 · 动效」四段，数据全部取自解析结果。

POC 失败的降级：对应类别暂缓，组件内用局部 CSS 常量并在本文件记录例外；不得悄悄写死。

**POC 结论（2026-11-30）**：解析器支持 `shadow` / `duration` / `cubicBezier` / `number`，`shadow` 的 `$value` 是数组（多投影）。原构建脚本因 `declarations()` 的 `switch` 未覆盖这些类型而静默丢弃；已在 `build.mjs` 补齐 formatter，四类均可输出合法 CSS，语义别名输出 `var(--raw-*)`。已知限制：投影颜色只有 hex 回退，不参与 `@supports` 的 oklch 覆盖与 sRGB 色域校验；接受该限制，后续如需投影颜色随品牌主题变化再扩展。

### 0.2 Icon 组件与固定图标集

- 目录 `src/components/Icon/`，三个文件。
- `name` 为字符串枚举：`chevron-down / chevron-up / chevron-left / chevron-right / check / close / search / plus / minus / info / success / warning / error / loading / more / calendar / upload / download / external / eye / eye-off`。
- 统一 1em、`currentColor`；`stroke-width` 消费 `semantic.icon.stroke-width`；`aria-hidden` 默认，需要语义时由调用方传 `label`。
- 新增图标必须改本规格；组件内不允许再出现自绘 SVG。

### 0.3 meta schemaVersion 2

| 文件 | 改动 |
| --- | --- |
| `packages/ui/scripts/build-registry.mjs` | 可选透传 `whenToUse`、`whenNotToUse`、`related`；`schemaVersion` 改为 2 |
| `packages/ui/scripts/lint-components.mjs` | 校验 `whenToUse` 非空字符串数组；`whenNotToUse` 每项含 `when` 与 `use`；`use` 与 `related` 必须命中已有组件 |
| 5 个存量 meta | 补写三段说明（Tag 改名后写） |
| `apps/docs/src/lib/registry.ts` | 类型补可选字段 |
| `apps/docs/src/sections/ComponentDetailPage.tsx` | 渲染三段说明 |

### 0.4 预览映射与完整性测试

- `previews.tsx` 改为 `Record<string, (state: PreviewState) => ReactNode>`。
- 新增测试：registry 中每个组件必须命中映射，或出现在显式 `NO_PREVIEW` 白名单。
- 预览容器尺寸只能改 `layout.css` 的 `--docs-*`。

### 0.5 浮层底座（批次 2 前必须完成）

- `src/lib/overlay`：封装 `@floating-ui/react` 的定位与翻转，提供 `useOverlay` 接口。
- 同时提供 portal 挂载、焦点捕获与还原、Esc、滚动锁定。
- 这是 lib 不是组件：不进 registry，不暴露给页面直接调用。
- 依赖版本精确锁定，并在 `tech-stack.md` 登记。

## 2. 批次 1 · 基础件（9 个）

顺序按依赖：Icon → Tag(改名) → Badge → Link → Divider → Avatar → Empty → Alert → Spinner → Button/TextField 统一控件高度。

| 组件 | 关键 props | 视觉与 token |
| --- | --- | --- |
| `Icon` | `name`（枚举）、`label?` | `currentColor`、1em |
| `Tag` | `tone`、`closable?`、`onClose?`、`children` | status.* / border / radius.pill / space |
| `Badge` | `variant: 'count' \| 'dot'`、`count?`、`maxCount?`、`label?`、`children?` | status.danger.bg / danger.text |
| `Link` | `href`、`external?`、`onClick?`、`children` | text.link / link-hover / border.focus |
| `Divider` | `orientation: 'horizontal' \| 'vertical'`、`children?` | border.subtle / space |
| `Avatar` | `src?`、`alt?`、`name?` | bg.subtle / text.secondary / border.subtle |
| `Empty` | `title?`、`description?`、`action?` | text.secondary / text.tertiary |
| `Alert` | `tone: 'info' \| 'success' \| 'warning' \| 'danger'`、`title`、`description?`、`action?` | status.* 三件套 |
| `Spinner` | `label?` | size.control / border / motion.duration.slow |

已有组件回填：

- `Button`：统一 44px 控件高度，走 `semantic.size.control`；不新增 `size` prop。
- `TextField`：同上；`multiline`、`prefix` / `suffix` 留到批次 2。

## 3. 每个组件的固定交付物

1. `src/components/<Name>/` 三件套
2. `packages/ui/package.json` 的 `exports`
3. 重新生成的 `registry.json`
4. meta 的 `$description` / `whenToUse` / `whenNotToUse` / `related` / `tokens`
5. 文档站预览映射与状态
6. `apps/docs` 组件详情页自动渲染（无需手写）

## 4. 验证

```bash
pnpm --filter @ahomeyonglin/tokens build
pnpm --filter @ahomeyonglin/tokens test
pnpm --filter @ahomeyonglin/ui build:registry
pnpm --filter @ahomeyonglin/ui typecheck
pnpm --filter @ahomeyonglin/ui lint
pnpm --filter @ahomeyonglin/ui test
pnpm --filter @ahomeyonglin/ui build
pnpm --filter @ahomeyonglin/docs lint
pnpm --filter @ahomeyonglin/docs test
pnpm --filter @ahomeyonglin/docs build
pnpm commit:check
pnpm changelog:check
pnpm release:check
```

判定：

- registry diff 只含本批组件；Tag 出现改名与 `closable` / `onClose` 新增。
- 故意写 hex 或 `--raw-*`，lint 必须失败。
- 组件地图无「暂无预览」；详情页可切 variant / tone 与状态。
- `/space` 新增三段 token 可复制变量名。
- light / dark / base / zhixing 四种组合人工确认。

## 5. 发版

- 批次 1 完成后 `pnpm changelog:write` → `pnpm release:prepare minor`（0.3.0 → 0.4.0）。
- 破坏性：`Badge` 改名 `Tag`。后续每批 `minor`；组件 API 稳定后再评估 1.0。

## 6. 风险

| 风险 | 应对 |
| --- | --- |
| shadow / duration 类型构建不支持 | 0.1 POC 先行，失败降级并记录 |
| 预览映射重构影响现有 5 个预览 | 先重构跑 `docs test`，再加组件 |
| Icon 枚举被业务滥用 | 新增图标必须改规格；lint 校验 `Icon` 的 `name` 在枚举内 |
| 批次 1 只有 9 个组件，后续批次依赖未落地 | 批次 2 只依赖阶段 0 的浮层底座，不被批次 1 阻塞 |

## 7. 本计划不做

- 批次 2–6 的组件与各自的验收。
- Form 校验状态机、Table 排序筛选、虚拟滚动、Upload 真实请求。
- 视觉回归基线自动化。
