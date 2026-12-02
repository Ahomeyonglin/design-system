# 文档站响应式布局 — 实施计划

> 上游：`requirements.md`（本目录）、`specs/2026-11-20-docs-site-and-page-assembly/requirements.md` R11 / D22

## 1. 分支与提交

- 从 `main` 切 `feat/docs-responsive-layout`，一个功能一个分支。
- 提交按主题拆分，标题遵循 `type(scope): 描述`：
  - `fix(ui): 收口 InputNumber、Select 与 TextField 的最小宽度`
  - `feat(docs): 新增响应式断点与移动端导航`
  - `fix(docs): 修复组件地图卡片内容溢出`
  - `test(docs): 覆盖媒体查询 lint 豁免`
  - `docs(repo): 回填响应式布局验收证据`
- 发版在验收通过后按 `pnpm changelog:write` → `pnpm release:prepare minor` 执行，不手改版本号。

## 2. 实施顺序

1. **lint 先行**：给 `lint-docs.mjs` 加 `@media` 条件行豁免，补 `tests/fixtures/media`（合法）与 `tests/fixtures/media-decl`（块内写死 padding）两份 fixture，先让 `docs test` 覆盖新规则。
2. **布局变量**：`styles/layout.css` 增加 `--docs-card-min: 240px`、`--docs-content-inset`，移除 `--docs-preview-min`；顶部注释登记 768 / 1024 两个断点；同步替换 `overview.css`、`color.css`、`components.css` 的引用。
3. **组件收缩**：`InputNumber.css`、`Select.css`、`TextField.css` 根节点补 `min-inline-size: 0` 与 `max-inline-size: 100%`；`InputNumber__control` 允许窄容器内收缩；跑 `ui` 四个命令并确认 `registry.json` 无 diff。
4. **外壳响应式**：`AppShell.css` 增加 768 / 1024 两档媒体查询（内容内边距、页头控件、侧栏形态）；`Sidebar.tsx` 用 `<details>` 包裹导航；`Header.tsx` 为需要隐藏的文字节点补类名，不改变交互逻辑。
5. **组件地图修复**：`components.css` 改用 `--docs-card-min` 与 `min()` 网格、补 `min-width: 0` 与预览 `max-inline-size` 兜底、卡片头部允许换行。
6. **其余页面收口**：`OverviewPage.tsx` 给支持矩阵加滚动容器；`component-detail.css` 移动端控件纵排；`token-row.css` 移动端单列；`themes.css` 矩阵滚动；检查 `/changelog` 与样板页长文本。
7. **规格与文档同步**：旧规格 D23 处补「已被 2026-12-02-docs-responsive-layout 取代」注记；根 `AGENTS.md` §3 阶段状态与 §6 连带责任表如有需要一并更新；实现完成后新建本目录 `validation.md` 并回填证据。

## 3. 文件清单（预估）

| 类型 | 位置 |
| --- | --- |
| 组件样式 | `packages/ui/src/components/{InputNumber,Select,TextField}/*.css` |
| 断点与变量 | `apps/docs/src/styles/layout.css` |
| 外壳 | `apps/docs/src/layout/{AppShell.css,Sidebar.tsx,Header.tsx}` |
| 组件地图 | `apps/docs/src/sections/{ComponentsPage.tsx,components.css}` |
| 其他页面 | `apps/docs/src/sections/{overview.css,themes.css,component-detail.css,space.css,color.css}`、`apps/docs/src/ui/token-row.css`、`apps/docs/src/sections/OverviewPage.tsx` |
| lint 与测试 | `apps/docs/scripts/lint-docs.mjs`、`apps/docs/tests/lint.test.mjs`、`apps/docs/tests/fixtures/media*` |
| 规格 | 本目录 `validation.md`、旧规格 D23 注记、根 `AGENTS.md` |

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

token 未改动，不需要重跑快照；`ui build` 后确认 `git diff packages/ui/registry.json` 为空。

## 5. 浏览器验收矩阵

在 dev server 下逐档检查，每次记录 `documentElement.scrollWidth` 与 `clientWidth`：

| 档位 | 视口 | 必测页面 | 通过条件 |
| --- | --- | --- | --- |
| 桌面 | 1440 / 1280 | `/components`、`/`、`/components/Select` | 3 列、逐卡无溢出、桌面视觉无回归 |
| 桌面下限 | 1024 | `/components` | 2 列、逐卡无溢出 |
| 平板 | 900 / 768 | `/components`、`/space` | 1–2 列、token 行不被挤压 |
| 移动 | 390 / 320 | 九条路由 | 单列、页头不横向滚动、导航可展开 |
| 极窄 | 320 | `/components/InputNumber`、`/examples/project-settings` | 控件不溢出、按钮可点击 |

组件地图逐卡判定：`card.scrollWidth <= card.clientWidth` 且预览区直接子元素右边缘 `<=` 预览区右边缘。

## 6. 风险与应对

| 风险 | 应对 |
| --- | --- |
| `@media` 豁免扩大到声明级 | 只跳过条件行；fixture 专门覆盖块内写死 padding 仍失败 |
| `<details>` 在桌面被 UA 默认隐藏导航 | 桌面用作者样式强制展示导航，仅移动端受开合控制；两档分别验收 |
| 组件样式改动影响桌面渲染 | 只加最小/最大宽度收口，不改 padding、字体与颜色；用组件详情页与组件地图做桌面回归 |
| 文档站消费 dist 导致看不到样式变更 | 改动后先跑 `ui build`；`predev` / `prebuild` 已自动触发 |
| 断点字面量在多文件重复 | 只允许 768 / 1024 两个值，`layout.css` 注释声明唯一事实源，验收 grep 校验 |
| 页头换行后高度变化影响锚点偏移 | `scroll-margin-top` 继续引用 `--docs-header-height`，必要时在移动端同步该变量 |
| 发版与 npm 权限问题叠加 | 本规格不包含 npm 发布；发布仍由 `v*` tag 与仓库 NPM_TOKEN 决定，失败不阻塞布局验收 |
