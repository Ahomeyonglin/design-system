# 批次 6 · 实施计划

> 对应规格：`requirements.md`（已确认，2026-12-12）
> 目标版本：0.10.0（minor）· 分支 `feat/batch-6-layout-navigation-display`

## 0. 开工前置（可选但建议）

`specs/roadmap.md` 遗留项 `L1`：Modal / Drawer 的 Tab 逃逸未定性。本批 `Dropdown` 与 `Image` 预览复用同一套 `src/lib/overlay` 焦点逻辑，如果焦点捕获本身有缺陷，会在本批被放大。建议先花一次浏览器实测得出「缺陷 / 环境」结论，再开始本批；用户要求直接开工时跳过，L1 保持未关闭。

## 1. 交付顺序

| 阶段 | 内容 | 关键动作 | 验证 |
| --- | --- | --- | --- |
| P1 | 依赖与 token | 安装 `qrcode@1.5.4`（精确版本）；新增 `raw.size.600` / `raw.size.700` 与 `semantic.size.header` / `semantic.size.sider` / `semantic.size.sider-collapsed`；登记 `tech-stack.md` | `tokens build` + `UPDATE_SNAPSHOT=1 tokens test` 后复跑；`ui build` 产物含新变量 |
| P2 | 布局基础 | `Space`、`Row`、`Col`（24 栅格 + gutter 枚举 + offset 百分比） | gutter 映射 token、offset 非像素、无硬编码 |
| P3 | 应用外壳 | `Layout`、`Header`、`Sider`、`Content`、`Footer`（Sider 折叠过渡） | 折叠前后宽度、折叠按钮、`onCollapseChange` 受控 |
| P4 | 导航 | `Menu`（子菜单 / 分组 / 受控）、`Dropdown`（浮层命令列表）、`Anchor`（IntersectionObserver 高亮） | 子菜单展开、selectedKeys/openKeys、Esc 关闭、锚点高亮 |
| P5 | 展示一 | `Calendar`（复用 date lib）、`Image`（预览浮层）、`Carousel`（手动切换 + 指示点） | 月网格复用、预览 scrim、activeIndex 切换 |
| P6 | 展示二 | `ColorPicker`（色板浮层）、`QRCode`（qrcode 生成 SVG） | hex 回写、二维码可扫 |
| P7 | 收口 | `exports` 16 条、`registry.json`、四分类预览、`packages/ui/AGENTS.md` 边界 | registry diff 只含本批；docs 预览无 `NO_PREVIEW` |

## 2. 提交切分（沿批次 5 粒度）

1. `feat(tokens): 新增布局尺寸 token` —— 两个 raw 档位、三个 semantic 尺寸、快照
2. `feat(ui): 新增布局导航与展示类组件` —— 16 个组件、`qrcode` 依赖、exports、registry、预览
3. `docs(repo): 补充批次 6 规格与验收` —— 本目录三件套
4. `chore(repo): 更新变更日志` —— `changelog:write` 生成

## 3. 风险与预案

| 风险 | 预案 |
| --- | --- |
| 24 栅格在 375px 窄屏溢出 | `Col` 宽度用百分比 + `Row` 允许换行（flex-wrap）；预览在 375px 验证 |
| `Sider` 折叠宽度 80px 放不下图标 + 内边距 | 折叠态只保留折叠按钮与图标、隐藏文本；不接受时改本规格的 `raw.size.700` |
| `Layout` 检测 `Sider` 决定主轴方向误判 | 用 React `Children` 类型遍历（不依赖 `className`），`hasSider` 语义检测；单元覆盖 |
| `Menu` 子菜单展开与 roving tabindex 交互冲突 | 复用批次 4 `Tabs` / 批次 5 `Tree` 的 roving 模式；浏览器实测键盘路径 |
| `qrcode` 打包体积进入主包 | 只具名导入 `toString`；预览按分类懒加载；构建后核对 `display` chunk 体积 |
| `IntersectionObserver` 在 SSR / 无头环境缺失 | 组件内部 `typeof IntersectionObserver === 'undefined'` 时降级为「不高亮」；不抛错 |
| `Image` 预览浮层与 `Modal` 语义边界混淆 | 预览用独立轻量浮层（scrim + 大图 + close），不复用 `Modal`；meta 写明「纯图片预览用 Image，带标题操作用 Modal」 |
| 浮层焦点缺陷（`L1`）放大 | 见 §0；若实测为缺陷，先修 `src/lib/overlay` 再继续 |

## 4. 验收

沿用批次 5 的 `validation.md` 结构：自动化 V1–V12 同构 + 运行时冒烟，人工 V13–V16（四组合配色、键盘、768/375 窄屏、44px 密度）在发版前执行并当日回填；未执行不得记为通过。批次 4/5 的教训（`L2`/`L3`）是发版早于人工验收，本批要求人工项先在本地完成再执行 `release:prepare`。
