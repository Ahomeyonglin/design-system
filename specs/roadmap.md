# Roadmap — 交付路线

> 状态：v0.3 · 最后更新 2026-11-30
> 原则：每个阶段都能独立验收，不做「半成品等最后一起来」的交付。

## 规格目录约定

每个功能一个目录，路径为 `specs/<YYYY-MM-DD>-<kebab-case-功能名>/`，内含 `requirements.md`、`plan.md`、`validation.md` 三件套。

- 只用日期，不用序号：日期本身即时间顺序，不需要额外维护计数器。
- 目录一经创建不改名，功能范围变化时改内容而不是改名字。
- 宪法三份（mission / tech-stack / roadmap）直接放在 `specs/` 根，不进入功能目录。

## 阶段总览

| 阶段 | 主题 | 核心交付 | 依赖 | 状态 |
| --- | --- | --- | --- | --- |
| S0 | 地基 | 宪法 + 仓库骨架 | 无 | 已完成 |
| S1 | 单一事实源 | token 包 + Color 页 | S0 | 已完成 |
| S2 | 组件可消费 | 最小组件集 + `registry.json` + component-sync | S1 | 已完成 |
| S3 | AI 可组装 | 文档站补全 + page-assembly | S2 | 已完成并上线 |
| S4 | 治理 | semver / changelog / 门禁 / 跨仓通知 | S3 | 进行中，剩跨仓升级 PR |
| S5 | 组件全面化 | 对标通用组件覆盖（约 60 个），分六批 | S2 / S4 | 已完成 |

顺序理由：token 是一切的输入，必须先稳定；组件是可复用单元，先于页面；治理放到最后，因为没有真实变更有治理对象时，规则只会写空。S5 的前置是 token 与规格，而不是页面需求，因此可与 S4 并行推进。

每个阶段的验收证据在对应规格目录的 `validation.md`；包名、版本、发布状态与文档站地址只在 `AGENTS.md` §3 与对应规格中定义，本文件不复述。

---

## S0 · 地基

**状态**：已完成。

**目标**：把「做什么、怎么算合规」写成可引用的文件，避免后续每一步重新争论。

**交付**
- 三份宪法：`mission.md`、`tech-stack.md`、`roadmap.md`
- 仓库骨架：pnpm workspace、三个包、skills 目录、CI 目录
- 根 `AGENTS.md`：项目级约定入口

**验收**
- 三份宪法无相互冲突的条款
- `pnpm -v` 环境就绪，workspace 能被 pnpm 识别

**不包含**：任何 token 值、任何组件、文档站页面。

---

## S1 · token 包 + Color 页

**状态**：已完成，规格见 `specs/2026-11-14-token-foundation/`。

**目标**：跑通「源文件 → 解析 → CSS/JSON → 页面展示」的最小闭环，并且闭环里没有硬编码。

**交付**
- `src/raw.tokens.json`：原始色阶
- `src/semantic.tokens.json`：语义 alias，`theme` 只做重映射
- `src/brands/<brand>.tokens.json`：品牌完整色阶
- `src/themes/{light,dark}.tokens.json`
- `src/resolver.json`：声明 theme × brand 组合与支持矩阵
- 非颜色基线 token（space / typography / radius）：与颜色同一链路，类别与命名规则待定
- `scripts/build`：产出 CSS 变量（`2 + N` 份）、JSON、6 位 hex 回退
- `tests/`：hex 快照 + 超 sRGB 色域校验 + 非颜色值快照
- `apps/docs`：可运行骨架 + Color 页

**验收**
- `src/**` 中 `grep` 不到 hex
- 构建产出 `2 + N` 份 CSS（S1 只有 1 个品牌，即 3 份），切换 theme 生效
- Color 页所有色块与色值来自解析结果，无手写值
- 可一键复制变量名
- 单品牌下不渲染品牌切换器；仅 light 品牌的禁用逻辑由测试 fixture 验证
- 非颜色 token 出现在 CSS / JSON 产物中，并在 Color 页有对应区块
- 故意改一个颜色或间距 → 快照测试失败

**不包含**：Type / Space / Themes / Changelog 页、第二个品牌、非颜色 token 的独立页面、组件、AI skill。

---

## S2 · 组件最小集 + registry

**状态**：已完成，规格见 `specs/2026-11-19-component-foundation/`。

**目标**：让组件成为 AI 能读懂的单元，而不是只能被人肉搜索的代码。

**交付**
- 5 个原子组件（覆盖文本、操作、表单、容器、标记五类）
- Button / TextField 所需的交互状态 token：hover / disabled / focus / invalid
- 每个组件目录含实现、样式、`component.meta.json`
- `scripts/build-registry`：聚合成固定排序的 `registry.json`，**生成后提交**
- `packages/ui/AGENTS.md`：组件使用规则
- `.trae/skills/component-sync`：新增/修改组件的执行规则
- 组件 lint：禁止直接引用 `raw` token、禁止硬编码间距
- `apps/docs` 的组合预览改用真实组件（不新增组件预览页）

**验收**
- 新增一个组件后重新生成 registry，diff 稳定且可读
- 手改 registry 会被 CI 拦下
- 故意在组件里写死色值 → lint 失败
- 按 component-sync 流程走一遍，产出符合规范
- 组合预览全部由真实组件渲染，切换主题后组件颜色与边框同步变化

**不包含**：页面级组合、文档站的组件地图与组件详情页。

---

## S3 · 文档站补全 + page-assembly

**状态**：已完成并上线，规格见 `specs/2026-11-20-docs-site-and-page-assembly/`。

**目标**：验证「AI 只读规范就能拼页」这一核心假设。

**交付**
- 文档站补齐总览 / Type / Space / Themes / Changelog
- Components 页：组件地图 + 组件详情，全部由 `registry.json` 渲染
- 搜索、锚点、品牌与模式状态进 URL
- 文档站自身完全用本套 token 构建
- 静态构建并部署到固定 URL，链接可分享
- `.trae/skills/page-assembly`：从需求到页面的组装规则
- 一个真实页面作为样板

**验收**
- 给 AI 一段页面需求，产出页面无需人工改颜色/间距
- 页面中 `grep` 不到硬编码样式值
- 所有页面的值均来自解析结果
- 新增一个组件后，组件地图自动多一项，无需改页面代码
- 静态产物可部署，他人通过 URL 即可访问

**不包含**：视觉回归基线自动化（只在人工确认后更新基线）。

---

## S4 · 治理

**状态**：进行中。已完成 CI 门禁与变更日志生成、semver 与发版规则、token 弃用过渡与移除门禁、公共 npm 分发，以及第二品牌 zhixing 接入；剩余跨仓升级 PR，待出现真实下游仓库后启动。规格见 `specs/2026-11-20-governance/`、`specs/2026-11-22-semver-and-release/`、`specs/2026-11-22-token-deprecation/`、`specs/2026-11-22-distribution/`、`specs/2026-11-23-second-brand/`。

**目标**：让这套系统在持续变更下不腐化。

**交付**
- semver 策略与 `$deprecated` 过渡流程
- `CHANGELOG.md` 由变更自动生成
- CI 完整门禁：hex 快照、色域、registry 漂移、token 引用完整性、lint
- 跨仓变更的通知与升级 PR 流程（只通知 + 提 PR，不自动改下游视觉基线）

**验收**
- 一次破坏性改名能完整走完「弃用 → 迁移 → 移除」
- 下游仓库收到升级 PR 且能单独回滚

---

## S5 · 组件全面化

**状态**：已完成，六批全部发版（最新 v0.10.0），规格见 `specs/2026-11-30-component-expansion/`。

**目标**：把组件库从 5 个基础件扩到对标 Ant Design / TDesign 的通用覆盖，让 AI 组装页面时不需要内联实现任何控件。

**交付**
- 组件范围规格与六批清单（约 60 个，排除移动端、强业务与纯装饰组件）
- 基础设施：固定图标集、浮层定位与焦点管理、meta schemaVersion 2、文档站预览映射校验
- token 扩容：控件尺寸、投影、层级、动效
- 每批独立验收并发版

**验收**
- 标准中后台页面（列表、详情、设置、创建表单、危险操作）全部由 registry 内组件组装，无内联控件
- 页面内 `grep` 不到硬编码视觉值
- 组件地图全部有预览，详情页含「何时不用 / 改用什么」

**不包含**：移动端组件、强业务组件（Watermark / Guide / Comment / Swiper）、设计稿解析、视觉回归自动化。

---

## 遗留项（跨批跟踪）

> 每条必须有归属规格与关闭条件；关闭时改这里的状态并回填对应 `validation.md`，不同步两处视为未关闭。

| # | 事项 | 来源 | 状态 | 关闭条件 |
| --- | --- | --- | --- | --- |
| L1 | 批次 3 `V15` 的 Tab 逃逸未定性：Modal / Drawer 打开后 `Tab` / `Shift+Tab` 是否锁在面板内，尚不能判断是组件缺陷还是无头环境问题 | `specs/2026-12-04-batch-3-feedback/validation.md` | 未处理，经确认推迟 | 浏览器人工实测得出「缺陷」或「环境」结论；若为缺陷则修复并回填 `V15` |
| L2 | 批次 4 `V13`–`V16` 人工验收未在发版前执行，组件已随批次 4 发版上线 | `specs/2026-12-09-batch-4-navigation-and-display/validation.md` §6 | 未执行 | 四组合配色、键盘路径、768 / 375 窄屏、44px 密度四项结论回填 `V13`–`V16` |
| L3 | 批次 5 `V13`–`V16` 人工验收未在发版前执行，组件已随批次 5（v0.9.0）发版上线 | `specs/2026-12-12-batch-5-date-and-form/validation.md` | 未执行 | 四组合配色、键盘（日期 / 树 / 时间列）、768 / 375 窄屏、44px 密度四项结论回填 `V13`–`V16` |
| L4 | 批次 6 `V13`–`V16` 人工验收未在发版前执行，组件已随批次 6（v0.10.0）发版上线 | `specs/2026-12-12-batch-6-layout-navigation-display/validation.md` | 未执行 | 四组合配色、键盘（Menu / Calendar / Image）、768 / 375 窄屏、44px 密度四项结论回填 `V13`–`V16` |

## 风险

| 风险 | 影响 | 应对 |
| --- | --- | --- |
| DTCG 格式仍是 Final Report，可能再变 | 解析链路返工 | 锁版本 + 快照测试，把差异显性化 |
| 品牌色阶在 oklch 下重算后观感与旧版不一致 | 需要重新审色 | 品牌色确认后再进 S1，不在链路里做折中 |
| AI 生成质量不稳定 | 能否验收变模糊 | 每个 skill 都带可执行校验，用校验结果而非观感判定 |
