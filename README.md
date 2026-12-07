# README — 设计系统

一套可被 AI 消费的设计系统：token 定义视觉值，组件按规范消费 token，`registry.json` 作为 AI 的能力索引，文档站作为人的验收台。

## 约束入口

先读下面两处，再动手：

| 文件 | 作用 |
| --- | --- |
| `specs/mission.md` | 什么是成功、什么不做 |
| `specs/tech-stack.md` | 技术选型与合规约束 |
| `specs/roadmap.md` | 当前阶段与该阶段范围 |
| `AGENTS.md` | 给 AI 的常驻规则；包级规则见 `packages/ui/AGENTS.md` |

## 结构

```
specs/              宪法（3 份）+ 功能规格（每个功能一个日期目录）
specs/adr/          架构决策记录（只增不改，索引见 README）
packages/tokens/    源 token（DTCG），产出 CSS 变量与 JSON
packages/ui/        组件 + registry.json
apps/docs/          文档站（验收台 + 查询台）
.trae/skills/       AI 可执行流程
.github/workflows/  CI 门禁
```

## 开始

```bash
pnpm install
```

| 命令 | 用途 |
| --- | --- |
| `pnpm --filter @ahomeyonglin/tokens build` | 生成 token 产物 |
| `pnpm --filter @ahomeyonglin/tokens test` | 快照、色域与弃用门禁 |
| `pnpm --filter @ahomeyonglin/ui build:registry` | 聚合 `registry.json` |
| `pnpm --filter @ahomeyonglin/ui build` | 生成组件产物 |
| `pnpm --filter @ahomeyonglin/docs dev` | 启动文档站 |

## 分发

- 发布包：`@ahomeyonglin/tokens`、`@ahomeyonglin/ui`；`@ahomeyonglin/docs` 保持 private。
- 两个发布包采用 MIT 许可，`LICENSE` 随包发布。
- 发版：`pnpm release:prepare <patch|minor|major>` → 全量校验 → 提交 → 打 `v*` tag → 推送。
- 发布由 `.github/workflows/publish.yml` 在 tag 推送时执行，顺序 tokens → ui，已存在版本跳过。
- 下游须自行引入 tokens 的 CSS（建议顺序 `theme-light.css` → `theme-dark.css` → `brand-*.css`）；生成物位于 `@layer tokens.theme` / `tokens.brand`，层级由层保证，加载顺序不影响结果。
- 决策记录见 `specs/adr/0015-2026-11-22-public-npm-distribution.md`。

## 当前状态

S4（治理）进行中：CI 门禁、semver 与发版、token 弃用门禁与公共 npm 分发已完成，剩余跨仓升级 PR。第二品牌 `zhixing`（#183E7B）已接入，暗色下按品牌覆盖主操作语义色。

S5（组件全面化）进行中：阶段 0 基础设施（token 扩容、Icon、meta v2、预览映射、浮层底座）、批次 1（Tag / Badge / Link / Divider / Avatar / Empty / Alert / Spinner / Icon）、批次 2（Checkbox / CheckboxGroup / Radio / RadioGroup / Switch / Slider / InputNumber / Select，`TextField` 增加多行）与批次 3（Tooltip / Popover / Popconfirm / Modal / Drawer / Toast / Notification / Progress / Result / Skeleton）已落地；批次 4–6 与发版待做。规格见 `specs/2026-11-30-component-expansion/`。
