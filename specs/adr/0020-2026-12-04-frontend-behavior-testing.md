# ADR-0020 前端运行时行为不做浏览器自动化，改由发版前人工清单覆盖

- 状态：Accepted
- 决策日期：2026-12-04
- 记录日期：2026-12-04
- 决策者：项目所有者
- 关联：`specs/2026-12-04-batch-3-feedback/validation.md`、`specs/release-checklist.md`、`specs/tech-stack.md` §6

## 背景

批次 3（浮层与反馈）的验收里有四项拿不到运行时证据：

- **V13 减弱动效**：需要浏览器执行 `prefers-reduced-motion: reduce` 媒体查询，确认动画关闭。
- **V14 受控状态**：需要真实 DOM 与 React 事件，断言传入 `open` 后 hover / click / Esc 只调用 `onOpenChange`。
- **V15 键盘与焦点**：需要断言 Tab 在面板内循环、Esc 后 `document.activeElement` 回到触发元素、`body.overflow` 还原。
- **V16 配色**：需要真实渲染计算颜色对比度，覆盖 light / dark × base / zhixing。

现有测试栈只有 `node --test`：`packages/ui` 无 DOM、无组件渲染器，`import` 组件还会被 CSS 副作用导入阻断；`apps/docs` 只有路由与预览登记的纯函数测试。

为此评估并试装过 Playwright 方案，实测确认了三项固定成本：

1. 两个开发依赖：`@playwright/test` 1.65.2、`@axe-core/playwright` 4.14.1（仅进 `apps/docs` 的 `devDependencies`，不进产物）。
2. 一个非 npm 依赖的浏览器二进制：`playwright install chromium` 下载约 130MB 到 `~/Library/Caches/ms-playwright`，本机与 CI 各一次。
3. 持续维护：Playwright 与 Chromium 大致每月一升级，版本不匹配会直接报错。

本机未安装 Google Chrome，也没有 Playwright 浏览器缓存，无法借用系统浏览器绕过第 2 项。最终在装浏览器二进制前停下并回退了两个依赖（`package.json` 与 `pnpm-lock.yaml` 已恢复原状）。

## 备选方案

**A. Playwright + axe-core**：在 `apps/docs` 上加浏览器层测试，跑 31 个组件的 a11y 扫描与四主题巡检，再补焦点、Esc、减弱动效用例。覆盖 V13 / V15 / V16，V14 仍需 jsdom 层。代价是上述三项固定成本，加上 CI 时长（约 60–150 个页面加载）。

**B. Vitest + Testing Library + jsdom**：只覆盖 V14 与 V12 的 hook 行为。jsdom 没有布局，既不执行媒体查询也算不准对比度，V13 / V15 / V16 仍要人工。

**C. A + B**：完整最佳实践分层，但新引入两套测试基建与两条 CI 门禁，且 jsdom 与 Playwright 的组件测试会大量重复。

**D. 不引入浏览器测试，改人工清单**：自动化边界停在「纯函数、token 快照、lint、类型、构建、注册表漂移」；运行时行为写成分步可执行的发版前清单 `specs/release-checklist.md`，结果回填当批 `validation.md`。

**E. 视觉基线截图对比**：Playwright 截图做像素差。中文渲染在不同机器存在差异，基线会持续假失败，且仓库已规定不得自动更新视觉基线，维护成本高于收益。

## 决策

采用 **D**：

1. 不引入 Playwright、Vitest、jsdom 或任何浏览器测试依赖；仓库测试栈维持 `node --test` 纯 Node。
2. 运行时行为（键盘焦点、减弱动效、四主题配色、浮层开关稳定性）按 `specs/release-checklist.md` 在发版前人工执行，逐项回填当批 `validation.md` 的「证据记录」。
3. `validation.md` 中相应条目标为「待人工 / 代码审查」，不得标为通过；这是记录状态，不是豁免。
4. 不采纳方案 E：截图仅作人工查看，不作为门禁基线。
5. 自动化边界写进 `specs/tech-stack.md` §6，新增组件批次默认把同类检查项追加进清单。

## 理由

1. **当前风险与成本不匹配**：0.6.0 已发布，浮层组件的失败模式主要是焦点与滚动，人工走一遍清单即可发现，尚未出现线上缺陷。
2. **二进制成本无法折中**：本机无 Chrome、无缓存，Playwright 必须自带 Chromium；130MB 下载与每月版本联动是长期负担。
3. **避免两套测试基建并存**：只做 Playwright 留下 V14 缺口，只做 jsdom 留下布局与配色缺口，做两套又重复维护同一批断言。
4. **清单已覆盖判断类项目**：「遮罩压得够不够暗」「对比度是否舒适」本身是审美判断，自动化只能校验阈值，最终仍需人看。
5. **可逆**：不引入依赖意味着随时可以重新开工，不需要先拆除任何东西。

## 后果

- **正**：零新增依赖与 CI 时长；发版前有明确、可执行、可回填的人工步骤；`tech-stack.md` 与 `AGENTS.md` 对测试边界的表述一致。
- **负**：V13 / V15 / V16 的回归只能靠人；每次发版增加一轮人工验收；无 a11y 合规证明能力。
- **负**：人工项容易被跳过。缓解方式是把清单挂在 `AGENTS.md` §6 的「发版前」责任行上，并要求回填 `validation.md`。
- 组件数量继续增长（S5 目标约 60 个）后，清单会变长，需要按组件类别抽样而不是逐页全走。

## 重新评估的触发条件

1. 出现一次由焦点捕获、滚动锁定或浮层开关引起的线上缺陷。
2. 发版频率提高到每周一次以上，人工验收成为瓶颈。
3. 需要对外出具无障碍合规证明，或客户要求提供 axe / 对比度报告。
4. CI 已具备浏览器缓存与并行执行能力，新增 job 的边际成本显著下降。
5. 组件数超过 40 个，逐页人工已不现实。

## 参考

- 附录：重新引入 Playwright 需要执行的操作

```bash
pnpm --filter @ahomeyonglin/docs add -D @playwright/test @axe-core/playwright
cd apps/docs && pnpm exec playwright install chromium
```

- `specs/2026-12-04-batch-3-feedback/validation.md` V13–V16 的当前标记
- `specs/release-checklist.md` 第 2–5 节
- `specs/tech-stack.md` §6 验收与 CI

## 补充（2026-12-04 同日复核）

原「背景」中「本机未安装 Google Chrome……无法借用系统浏览器绕过第 2 项」**不成立**：当时只查了 Chrome，漏查 Edge。本机已安装 Microsoft Edge 158.0.4370.45，Playwright 支持 `channel: 'msedge'`，可跳过浏览器二进制下载。

据此做了最小验证，结果为：

- `@playwright/test` 装包与本机 Edge 均可运行，无需 `playwright install`；GitHub Actions 的 `ubuntu-latest` 也预装 Chrome 与 Edge，CI 侧同样无下载成本。
- Modal 用例得到两条通过结论：点击打开后 `aria-modal="true"`、焦点进入面板、`body.overflow` 为 `hidden`、Esc 关闭后恢复为空。
- 一条失败：连续按 Tab 约 4 次后焦点逃出面板，焦点守卫未生效。尚未区分是组件缺陷还是测试写法问题（`FloatingFocusManager` 在 `FloatingPortal` + `StrictMode` 下的行为未排查完）。
- 另观察到预览挂载即展开时焦点是否进入面板不稳定（两次运行结果不一致）。
- 副作用：`channel: 'msedge'` 会启动本机 Edge 进程，macOS 上出现 Dock 图标与短暂窗口。

**决策不变**：不把浏览器测试纳入仓库，已再次移除依赖与 `e2e` 目录，`apps/docs/package.json` 与 `pnpm-lock.yaml` 回到原状。理由 2 的表述修正为：技术上可用 Edge 跑通，但会在本地启动系统浏览器进程、浏览器版本随用户自动更新而不可控，暂不接受这两项代价。

「重新评估的触发条件」第 1 条（出现由焦点引起的缺陷）已有候选证据：上述 Tab 逃逸现象记录在批次 3 的 V15。人工复核确认是组件缺陷时，应优先按本 ADR 的附录重开浏览器验证。
