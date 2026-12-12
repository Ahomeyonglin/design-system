# AGENTS.md — @ahomeyonglin/ui 组件使用与新增规则

本文件约束 `packages/ui` 内的所有工作。根目录 `AGENTS.md` 的规则同样有效，冲突时以本文件为准（更具体）。

## 1. 定位

组件库的核心产物不是代码，而是**可被 AI 检索的能力清单**。代码能用但 `registry.json` 里查不到，等于组件不存在。

用法分三处承载，不互相抄：单个组件的 API 事实在 `component.meta.json`；跨组件规则与陷阱在本文；带示例的用法讲解在文档站组件详情页（读 `registry.json` 自动生成）。

## 2. 必读顺序

写任何组件代码之前，按顺序读：

1. `registry.json` —— 现有组件、props、可用变体
2. 目标组件的 `component.meta.json` —— 精确的 API 与依赖 token
3. 根 `specs/tech-stack.md §4` —— 目录与命名约定

**不要跳过第 1 步直接写代码。** 需要的能力可能已有组件，也可能只差一个变体。

## 3. 目录结构

```
src/components/<PascalCase>/
├── <PascalCase>.tsx
├── <PascalCase>.css        # 只引用语义 token 变量
└── component.meta.json     # 名称、props、变体、依赖的 token
```

- 目录与文件一律 PascalCase，一个组件一个目录，不建 `index.ts` 桶文件。
- `component.meta.json` 与实现同目录，不允许集中放在别处。
- 可以消费已在 `registry.json` 登记、且不反向依赖自己的组件（如 `Alert` 使用 `Icon`），依赖必须单向且只能 import 组件与类型；共享逻辑与浮层定位、焦点管理、滚动锁定仍抽到 `src/lib`，未登记的内部实现禁止引用（见 ADR-0018）。

## 4. 硬规则

1. 只使用 `registry.json` 中存在的组件；缺能力时先补组件，不要在页面里内联实现。
2. 样式只引用语义 token 变量，禁止 hex、禁止写死 px 间距与圆角。
3. 禁止直接引用 core 层（`raw.color.red.500` 这类），只用 `semantic` / `comp`。
4. 禁止手改 `registry.json`；改动后运行 `pnpm --filter @ahomeyonglin/ui build:registry`。
5. 组件不承载业务逻辑，不主动发起网络请求，不含文案常量；异步能力（如上传）只通过调用方回调注入，组件内部仅管理展示状态。
6. 变体只做真实存在的需求，不预埋 `size="xl"` 这类无人使用的取值。
7. 禁止消费带 `$deprecated` 的 token；lint 同时检查组件样式与 `component.meta.json`。
8. 控件高度统一 44px，映射 `semantic.size.control`；不暴露 `size`，禁止组件自定义像素高度。
9. 图标统一来自 `Icon` 的固定图标集，禁止组件内自绘图标或引入图标库。
10. 导航类组件按语义分工，不互相替代：内容分区用 `Tabs`，同一份数据的视图 / 密度切换用 `Segmented`，层级路径用 `Breadcrumb`，流程进度用 `Steps`，常驻导航（侧栏 / 顶栏）用 `Menu`，点击触发的命令列表用 `Dropdown`，页内锚点用 `Anchor`。
11. `Table` 不含分页、排序、筛选与行点击：分页由 `Pagination` 与调用方组合，单元格内交互放在 `columns[].render` 里，不要给 `Table` 加业务参数。
12. 日期与时刻是两个字段：`DatePicker` 只采集 `YYYY-MM-DD`，`TimePicker` 只采集 `HH:mm`，`DateRangePicker` 采集两端日期；需要日期加时刻时并排两个字段，不要让任一组件同时返回两者。
13. `Form` / `FormItem` 只做排版与错误展示，不含校验状态机：校验由调用方完成后通过 `error` 传入；字段自带 `error` 时优先用字段自己的，`FormItem` 的 `error` 留给分组控件。
14. `TreeSelect` 的浮层必须复用 `Tree`，禁止另写一份「精简树」；`Tree` 只支持单选与展开，需要复选、半选或虚拟滚动时先改规格，不要在组件里预埋。
15. 布局类组件按语义分工，不互相替代：一行内联元素的等间距用 `Space`，多栏栅格排版用 `Row` / `Col`（`Col` 只能放 `Row` 内），整页应用外壳用 `Layout` / `Header` / `Sider` / `Content` / `Footer`。
16. `Calendar` 复用 `src/lib/date` 的月网格与 `calendar.css`，禁止另写一份精简月网格；常驻月视图选日用 `Calendar`，需要触发器 + 浮层选日期用 `DatePicker`。

## 5. 新增组件的流程

按 `.trae/skills/component-sync/SKILL.md` 执行，不要凭经验自由发挥。最少包含：

1. 确认 registry 中确实没有可复用能力
2. 建目录与三个文件
3. 写实现与样式（只用 token 变量）
4. 写 `component.meta.json`，字段齐全，`$description` 写清「什么时候用」
5. 重新生成 `registry.json` 并检查 diff 是否只包含预期变更
6. 跑 lint，确认没有硬编码值与 `raw` token 引用

## 6. registry.json 规则

- 由脚本生成，**生成后提交入库**，与代码同版本可追溯。
- 字段与排序固定，保证 diff 稳定；排序变化视为脚本 bug，不是内容变更。
- CI 会用 `git diff --exit-code` 校验漂移，本地忘记重新生成会直接失败。
- 新增组件的描述文字写给 AI 看：说清使用场景，而不是外观。

## 7. 不要做

- 不要在组件里写死任何视觉值，哪怕只出现一次。
- 不要引入第三方 UI 库来「省事」。
- 不要新增文档说明组件怎么用——用法属于 `registry.json` 与 `component.meta.json`。
- 不要在组件里自绘 SVG 图标；需要新图标先加进 `Icon` 的固定集合。
- 不要为了让某个页面好看而单独定制某个组件；那是变体或新组件的决策，需要先确认。

## 8. 发布产物与下游接入

- 发布内容来自 `pnpm --filter @ahomeyonglin/ui build` 生成的 `dist`；`dist` 不入库，不手改。
- 新增组件时同步 `package.json` 的 `exports`：`"./<PascalCase>"` 的 `types` 指向 `dist/components/<PascalCase>/<PascalCase>.d.ts`，`default` 指向同名 `.js`。
- 下游安装后必须自行引入 tokens 的 CSS，顺序为 `theme-light.css` → `theme-dark.css` → `brand-*.css`。
- `ui` 不声明对 `tokens` 的依赖；缺 CSS 时组件不报错但会失去颜色，这是预期行为。
