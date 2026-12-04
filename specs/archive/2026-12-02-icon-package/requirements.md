# Requirements — 独立图标包与组件图标能力

> **状态：已取消（2026-12-04）**。本规格未进入实现，`packages/icons` 素材与「线性 → Material 实心」迁移已全部移除，仓库回到 `v0.6.0` 的自有 21 个线性图标。取消理由与重新评估条件见 [ADR-0019](../../adr/0019-2026-12-04-own-icon-set.md)。以下内容仅作历史记录保留，不再作为执行依据。
>
> 阶段：S5（组件全面化）· 状态：已确认 v1.3（2026-12-03）· 创建 2026-12-02
> 上游约束：`specs/mission.md`、`specs/tech-stack.md`、`specs/roadmap.md`、根 `AGENTS.md`
> 前置：`specs/2026-11-30-component-expansion/` 已交付 `Icon` 与 21 个语义图标；`specs/2026-11-22-distribution/` 已建立 tokens → ui 的发布流水线。
> 事实核验（2026-12-02）：npm 上 `@ahomeyonglin/ui` 最新为 `0.5.0`，其 `exports` 已含 `./Icon`；`@ahomeyonglin/icons` 尚未被占用；仓库 `packages/icons` 下已有 453 个 Material Icons 实心 SVG；图标源为 Figma Community 的 Material Design Icons 官方贴纸表（Google Fonts 团队维护，文件 ID `1014241558898418245`）。
> 范围声明：本规格覆盖 Material 图标选型、图标包拆分、图标清单检索与 `Button` 的图标 API；不含新增语义图标、Material 运行时依赖、iconOnly 与其它组件的图标能力。

## 1. 问题

| 现状 | 后果 |
| --- | --- |
| `Icon` 与 21 个图标放在 `packages/ui` 内，与业务组件同包发版 | 图标集合无法独立复用与独立演进，任何图标调整都混在 ui 的变更里 |
| 现有图标是手写的线性 SVG 路径，没有独立 SVG 源 | 无法按 Material 资产统一生成，新增图标仍是手描 |
| 已放入 453 个 Material 实心 SVG，但没有选型与命名映射 | 直接全量接入会撑大 `IconName`、包体积与 AI 检索面 |
| `registry.json` 的 `Icon` 条目没有图标名清单 | AI 不知道 `name` 能填什么，只能猜 |
| `Button` 没有图标参数，只能在 `children` 里混排 `<Icon>` | 图标与文字的间距、对齐由调用方各自处理 |
| `@ahomeyonglin/ui/Icon` 已在 0.5.0 公开发布 | 拆分涉及已承诺的导入路径，且图标体系从线性改为实心 |

## 2. 已定决策

| # | 决策 | 结论 |
| --- | --- | --- |
| D1 | 包归属 | 新建 `@ahomeyonglin/icons`，`Icon` 组件整体迁出（实现、样式、meta、图标数据） |
| D2 | 图标 API | 固定集合 + `IconName` 枚举；不接受任意 SVG、路径或 `ReactNode` |
| D3 | 组件消费 | `ui` 依赖 `icons`，组件只通过 `IconName` 消费图标 |
| D4 | Button API | 增加 `icon?: IconName` 与 `iconPosition?: 'start' \| 'end'`，默认 `start` |
| D5 | 图标检索 | `registry.json` 的 `Icon` 条目改指向 `@ahomeyonglin/icons/Icon`，新增 `iconNames` |
| D6 | Alert 边界 | 继续按 `tone` 内部映射图标，不开放图标覆盖 |
| D7 | 渲染契约 | 改为 Material 实心体系：尺寸 `1em`、颜色 `currentColor`；不提供 `size` / `color`；不再消费 `semantic.icon.stroke-width` |
| D8 | 首批范围 | 只给 `Button` 增加图标能力；其它组件留给真实需求 |
| D9 | 公开入口兼容 | `@ahomeyonglin/ui/Icon` 在 0.6.0 直接移除，不保留转发；CHANGELOG 标记破坏性变更 |
| D10 | 版本策略 | 五包锁步：根、`tokens`、`icons`、`ui`、`docs` 同版本；icons 不独立发版 |
| D11 | 图标演进 | 新增图标按 minor 处理，只更新 icons 与 catalog；改名或删除属破坏性变更 |
| D12 | 图标源 | 使用仓库内 Material Icons 实心 SVG；首批只接入 21 个语义图标，沿用 Material 原名作为 `IconName` |
| D13 | 图标池 | 全部 453 个 SVG 保留为图标池；只有选中的 21 个进入构建与发布，其余不构建、不发布 |
| D14 | 命名迁移 | 旧 `IconName` 直接替换为 Material 名，不保留别名；CHANGELOG 提供旧名 → 新名映射表 |
| D15 | 生成链路 | `SVG → SVGO → 生成器 → 组件 + catalog.json`；生成物不手改；`fill="black"` 归一为 `currentColor`，移除 `width` / `height` |
| D16 | 许可证 | 图标本体按 Material Icons 的 Apache-2.0 归属；Figma 社区源文件按 CC BY 4.0 署名 Google Fonts；包内保留 `THIRD_PARTY_NOTICES.md`、两份许可证文本与修改说明 |

## 3. 范围

**做**

- 从 453 个 Material SVG 中选型 21 个语义图标，补齐缺失的官方文件
- 新建 `packages/icons`：`assets/icons/` 放选中的 21 个，`assets/pool/` 放其余图标池
- 加入 SVG 优化与生成脚本，产出 JS、`.d.ts`、CSS、`catalog.json` 与许可证说明
- `packages/ui` 声明对 `icons` 的 workspace 依赖，删除 `./Icon` 出口，内部引用改为 icons
- `Button` 增加 `icon` / `iconPosition`，同步样式、meta 与文档站预览
- `build-registry` 合并图标清单，`registry.json` 增加 `iconNames`
- 组件 lint 改从 `icons` 读取合法图标名，新增 SVG 源格式、图标池排除与反向依赖校验
- CI、发布与版本脚本纳入 `icons`，版本保持五包锁步
- 根 `AGENTS.md`、`packages/ui/AGENTS.md`、新增 `packages/icons/AGENTS.md`、`tech-stack.md`、ADR 与 CHANGELOG 同步

**不做**

- 新增 21 个语义之外的图标（图标池只保留素材，不接入 `IconName`）
- Material 图标库运行时依赖、图标字体、SVG sprite、按需加载与分包
- `ui/Icon` 的兼容转发层
- `iconOnly` 纯图标按钮
- `Tag`、`Alert`、`Link`、`Empty` 等组件的图标参数
- icons 独立版本、图标池发布、非 Web 端产物与跨仓升级 PR

## 4. 功能需求

### R1 图标选型、独立图标包与构建

- 首批只接入以下 21 个语义图标，`IconName` 使用 Material 原名：

| 旧 IconName | 新 IconName（Material） | 文件状态 |
| --- | --- | --- |
| `chevron-down` | `expand_more` | 需补 |
| `chevron-up` | `expand_less` | 需补 |
| `chevron-left` | `chevron_left` | 需补 |
| `chevron-right` | `chevron_right` | 需补 |
| `check` | `done` | 已有 |
| `close` | `close` | 需补 |
| `search` | `search` | 已有 |
| `plus` | `add` | 需补 |
| `minus` | `remove` | 需补 |
| `info` | `info` | 已有 |
| `success` | `check_circle` | 已有 |
| `warning` | `report_problem` | 已有 |
| `error` | `error` | 需补 |
| `loading` | `autorenew` | 已有 |
| `more` | `more_horiz` | 需补 |
| `calendar` | `calendar_today` | 已有 |
| `upload` | `file_upload` | 需补 |
| `download` | `file_download` | 需补 |
| `external` | `open_in_new` | 已有 |
| `eye` | `visibility` | 已有 |
| `eye-off` | `visibility_off` | 已有 |

- 需补的 11 个文件必须来自官方 Material Icons，不得用近似图标替代：`expand_more`、`expand_less`、`chevron_left`、`chevron_right`、`close`、`add`、`remove`、`error`、`more_horiz`、`file_upload`、`file_download`。
- 选中的 21 个 SVG 放入 `packages/icons/assets/icons/`；其余 SVG 移入 `packages/icons/assets/pool/`，图标池不参与构建、lint 与发布。
- 新建 `packages/icons`，`Icon` 三件套与生成逻辑同目录；`package.json` 使用 `@ahomeyonglin/icons`，版本与其他包锁步，`license: MIT`，附与 `tokens` / `ui` 一致的 MIT `LICENSE`，`type: module`，`sideEffects: ["**/*.css"]`。
- `files` 只包含 `dist`、`assets/icons`、`LICENSE`、`LICENSES`、`THIRD_PARTY_NOTICES.md`；不包含 `assets/pool`。
- `exports` 只提供 `"./Icon"`；`react` 为 `peerDependencies`，不打包 React。
- 构建链路为 `SVG → SVGO → 生成器 → 组件 + catalog.json`：移除 `width` / `height`，保留 `viewBox="0 0 24 24"`，把 `fill="black"` 归一为 `currentColor`，清理 `id` / `class` / `style` / `transform`。
- `catalog.json` 含 `schemaVersion`、按稳定顺序排列的 `names`，以及中文名、描述、关键词等元数据。

**验收**：21 个 SVG 齐备且通过格式校验；`pnpm --filter @ahomeyonglin/icons build` 成功；`npm pack --dry-run` 不含图标池；`catalog.json` 的 `names` 与 `IconName` 完全一致。

### R2 图标清单进入 registry

- `registry.json` 的 `Icon` 条目：`importPath` 改为 `@ahomeyonglin/icons/Icon`，新增 `iconNames: string[]`，内容来自 `catalog.json`。
- `schemaVersion` 保持 `2`；`iconNames` 为新增可选字段。
- `build-registry` 读取 `packages/icons/dist/catalog.json`；缺失或无法解析时直接失败并提示先构建 icons。
- `registry.json` 继续由脚本生成并入库，CI 漂移检查覆盖新增字段。

**验收**：重新生成后 `Icon` 条目含 21 个 Material 名称；删除 `catalog.json` 后生成失败；`git diff --exit-code -- packages/ui/registry.json` 通过。

### R3 ui 接入与公开入口移除

- `packages/ui/package.json` 增加 `dependencies: { "@ahomeyonglin/icons": "workspace:*" }`。
- 删除 `exports["./Icon"]` 与 `packages/ui/src/components/Icon/`，不保留转发文件或别名。
- `ui` 内部所有 `Icon` 引用改为从 `@ahomeyonglin/icons/Icon` 导入，并把旧图标名替换为 Material 名。
- `CHANGELOG.md` 由 `pnpm changelog:write` 生成破坏性变更条目，包含导入路径与 21 个旧名 → Material 名映射。
- `packages/ui/AGENTS.md` 写明旧入口已移除、新的导入路径与命名变化。

**验收**：`@ahomeyonglin/ui` 不再导出 `./Icon`；旧路径导入失败；`ui lint`、`typecheck`、`build` 通过；CHANGELOG 有完整映射说明。

### R4 Button 图标能力

- `ButtonProps` 增加 `icon?: IconName` 与 `iconPosition?: 'start' | 'end'`，`iconPosition` 默认 `'start'`。
- 仅在传入 `icon` 时渲染 `<Icon name={icon} />`，图标对辅助技术隐藏。
- 图标与文字间距使用 `semantic.space.inline.sm`；禁用态颜色随按钮文字继承，不新增专属 token。
- 不新增 `iconSize`、`iconColor`、`iconAriaLabel`；图标大小跟随字号，颜色跟随 `currentColor`。
- 同步 `component.meta.json` 与 `registry.json`；文档站 `Button` 预览补一个带图标的静态示例。

**验收**：`ui lint`、`typecheck`、`test` 通过；文档站 Button 详情页能看到 `icon` / `iconPosition` 与示例；不传 `icon` 时 DOM 与 0.5.0 一致。

### R5 lint、SVG 格式与依赖方向

- 组件 lint 的图标名提取路径改为 `packages/icons` 的图标源。
- 保留规则：组件内的字面量 `name` 必须命中 `IconName`，未登记名称报错。
- 新增 SVG 源校验：`viewBox` 固定 `0 0 24 24`；禁止 `width` / `height`、颜色字面量、`<style>`、`class`、多余 `id`、`transform` 与背景层。
- 新增图标池校验：`assets/pool/**` 不进入构建、lint 与发布产物。
- 新增规则：`packages/icons` 不得导入 `@ahomeyonglin/ui` 或其相对路径。
- 新增测试：`catalog.json`、`IconName` 与生成 glyph 集合三者一致；任一漂移即失败。

**验收**：未登记图标名 lint 失败；icons 导入 ui lint 失败；不合格 SVG 被拦截；图标池不出现在产物中；一致性测试通过。

### R6 文档站

- `apps/docs/package.json` 增加 `@ahomeyonglin/icons` 的 workspace 依赖。
- `previews/icon.tsx` 的导入改为 `@ahomeyonglin/icons/Icon`，默认示例改为合法 Material 名称。
- `predev` / `prebuild` 顺序为 tokens → icons → ui。
- `Icon` 详情页展示 `iconNames`，至少提供可读清单。

**验收**：`docs lint`、`docs test`、`docs build` 与带 base 的构建全部通过；`/components/Icon` 不再依赖 ui 的图标实现。

### R7 发布、版本与 CI

- `publish.yml` 顺序改为 tokens → icons → ui；icons 发布前做版本存在性检查，已存在则跳过。
- `scripts/release.mjs` 的版本文件清单从 4 个扩为 5 个，五包版本锁步；`release:check` 覆盖 `ui → icons` 的 `workspace:*`。
- `ci.yml` 在 registry 生成与 ui 类型检查前增加 icons 构建；文档站构建沿用现有顺序。
- `CHANGELOG.md` 只能通过 `pnpm changelog:write` 生成。

**验收**：模拟 tag 发布顺序正确且可幂等重跑；`pnpm release:check` 通过；全量 CI 通过。

### R8 规则、许可证与决策记录

- 根 `AGENTS.md`：仓库结构补 `packages/icons/`；硬规则「图标统一来自 Icon 固定集合」改为「图标统一来自 `@ahomeyonglin/icons` 的固定集合」；连带责任表补图标包。
- `packages/ui/AGENTS.md`：目录结构、必读顺序、硬规则与新增组件流程同步改写，注明旧入口已移除。
- 新增 `packages/icons/AGENTS.md`：写明 Material 图标池、选型与命名、新增图标规则、`THIRD_PARTY_NOTICES.md` 与禁止自绘 SVG。
- `specs/tech-stack.md`：包清单、依赖方向（icons 不依赖 ui，ui 依赖 icons）与 Apache-2.0 / CC BY 4.0 归属同步。
- `THIRD_PARTY_NOTICES.md` 同时记录 Material Icons（Apache-2.0）、Figma 源文件（CC BY 4.0，Google Fonts）、源链接与 21 个 SVG 的修改说明。
- 新增 ADR-0019，记录「图标包独立 + Material 实心体系」的决策、备选方案、取舍与重新评估条件，并在 `specs/adr/README.md` 登记。
- `specs/2026-11-30-component-expansion/requirements.md` 中「新增图标必须改规格」改为「新增图标按 minor 记录，不改规格；改名或删除才改规格」。

**验收**：仓库内不再出现「图标放在 ui 内」的现行陈述；ADR 索引可跳转；许可证文件与来源说明齐备。

### R9 选型、映射与视觉验收

- 21 个语义图标与 Material 文件一一对应；缺失文件按 R1 补齐，不使用近似替代。
- 生成旧名 → 新名映射表，作为 CHANGELOG 与迁移说明的依据。
- 对 21 个实心图标做一次视觉复核：在 `1em` + `currentColor` 下检查对齐、留白与识别度；与旧线性图标的差异属于预期变更，但需记录。
- `validation.md` 记录选型表、补齐文件、视觉复核结论与未采纳的候选。

**验收**：21 个图标全部可渲染；映射表完整；`validation.md` 有选型与视觉结论；无未登记的图标名。

## 5. 不变量

- 21 个图标的语义、数量与用途不变；`IconName` 取值替换为 Material 原名，不保留别名。
- 图标渲染契约：`1em`、`currentColor`、不提供 `size` / `color`；`Icon` 不再消费 `semantic.icon.stroke-width`，该 token 本规格不弃用。
- 不引入 Material 图标库的运行时依赖、图标字体或 SVG sprite。
- 图标池 `assets/pool/**` 不进入构建与发布。
- Material Icons 以 Apache-2.0 归属，保留 `THIRD_PARTY_NOTICES.md`。
- `ui` 仍不依赖 `tokens`；`icons` 只消费 CSS 变量，不引入 tokens 的 JS 依赖。
- 除 `@ahomeyonglin/icons` 外不新增运行时依赖；`react` 仍为 peer。
- `@ahomeyonglin/ui` 的 `exports` 不再包含 `./Icon`，且不保留别名或转发实现。
- 根、`tokens`、`icons`、`ui`、`docs` 五包版本锁步，包间依赖固定 `workspace:*`。
- 不手改 `packages/icons/dist/**`、`packages/ui/registry.json` 与 `CHANGELOG.md`。
- 版本号仍只由 `pnpm release:prepare` 修改。
- 不改 `Alert`、`Tag`、`Select` 等组件的行为，只替换其图标来源与视觉。

## 6. 已收敛的输入

| 问题 | 结论 |
| --- | --- |
| 图标体系 | Material 实心图标替换现有线性图标 |
| 首批范围 | 只接入 21 个语义图标 |
| 命名 | 保留 Material 原名，直接替换旧 `IconName`，不保留别名 |
| 缺失图标 | 补齐官方 Material 文件，不使用近似替代 |
| 其余 432 个 SVG | 全部保留为 `assets/pool/` 图标池，不构建、不发布 |
| 已发布的 `@ahomeyonglin/ui/Icon` | 0.6.0 直接移除，不保留转发；CHANGELOG 标记破坏性变更 |
| 版本策略 | 五包锁步；icons 不独立发版 |
| 新增图标规则 | 按 minor 处理，只更新 icons 与 catalog；改名或删除才改规格 |
| Button 范围 | 只做 `icon` + `iconPosition`，不连带 Tag，不做 iconOnly |
| 许可证 | 图标本体 Apache-2.0；Figma 源文件 CC BY 4.0 署名 Google Fonts；保留 `THIRD_PARTY_NOTICES.md` 与两份许可证文本 |
