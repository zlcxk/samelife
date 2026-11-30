<!-- SPDX-License-Identifier: Apache-2.0 -->
<!-- SPDX-FileCopyrightText: 2026 SubLang International <https://sublang.ai> -->

# IR-003: WP-2 研究埋点与匿名导出

## 状态

已完成

## 意图

本 IR 为 Phase 0.5 的 WP-2 问卷负担测试和 WP-5 分享测试提供最小、匿名的研究埋点。
它负责题目展示/作答/跳过的计时、匿名会话 ID、Deeper 选择、画像修改和分享渠道，以及研究人员可导出的匿名 JSON。
它不记录答案值、原始家庭收入、可识别个人信息或任何受限研究数据。
它不完成真实 Quick / Deeper 可用性研究、分享实验或 Go / Revise / Stop 决策；这些仍需真实参与者执行。
行为以 [analytics](../packages/analytics.md) 规约条目为准，范围边界以 [DR-009](../decisions/009-phase-0-5-validation-scope.md) 为准。
不修改既有 [git](../packages/git.md) 与 [licensing](../packages/licensing.md) 规约包。

### 范围边界

| 在范围内 | 不在范围内 |
| --- | --- |
| 匿名会话 ID、题目事件、用时、跳过、Deeper 选择、画像修改维度、分享渠道、匿名导出 | 记录答案值、真实参与者身份、真实收入、完整问卷答案、真实用户研究结果 |
| Studio 中的研究导出按钮和导出内容说明 | 生产分析平台、第三方 Analytics 接入、跨会话长期追踪 |

## 交付项

- [x] 分析事件记录题目展示、作答、跳过和用时，且不包含答案值
- [x] 每次原型会话分配匿名 ID，并在事件和导出中保留 prototype 环境标记
- [x] 记录 Deeper 选择、画像修改维度和分享渠道
- [x] Studio 提供匿名研究会话导出，并说明导出字段
- [x] 端到端测试验证导出包含题目计时、不含原始答案，并保留样例 JSON
- [x] analytics 规约、README 和证据更新

## 任务

| # | 任务（一次提交） | 覆盖规约 |
| --- | --- | --- |
| 1 | `docs(specs): add research instrumentation events` — 新增 analytics-14/15 与验证 16/17 | [analytics](../packages/analytics.md) |
| 2 | `feat(analytics): add anonymous research session export` — 会话 ID、题目事件和导出 | [analytics](../packages/analytics.md) |
| 3 | `feat(assessment): record question timing and skip` — 测评与画像修改埋点 | [assessment](../packages/assessment.md) |
| 4 | `feat(studio): add research export control` — 匿名 JSON 下载和字段说明 | [analytics](../packages/analytics.md) |
| 5 | `test(e2e): verify research export privacy` — 导出内容、计时段和无答案断言 | [analytics](../packages/analytics.md) |
| 6 | `docs: update README and IR-003 results` — 研究导出说明和实际状态 | 交付项与证据 |

## 验证

最终应运行以下命令：

- `npm run typecheck`
- `npm run lint`
- `npm run test`
- `npm run build`
- `npm run test:e2e`
- `npm run test:a11y`
- `npm run test:responsive`
- `npx @sublang/spex lint`

证据应保存在 `evidence/IR-003/`：

- `sample-research-export.json`：端到端测试生成的匿名样例导出。
- `unit.log`、`e2e.log`、`a11y.log`、`responsive.log`、`research.log`、`typecheck.log`、`lint.log`、`build.log` 和 `spec-lint.log`。
- `verification-matrix.md`：analytics-14/15/16/17 与测试的映射。
- `commit-sha.txt`：实际执行的 commit SHA。

验证规则：

- 导出和事件不得包含答案值、原始收入、职业值或可识别个人信息。
- 匿名会话 ID 由系统生成，不来自参与者姓名、邮箱或设备指纹。
- 研究导出只用于 WP-2/WP-5 的受控研究记录，不代表真实研究已完成。
- 未执行或失败的检查保持未完成。
- 业务逻辑不明或需要改变对外行为时，先确认再修订规约。

## 执行结果

- 研究埋点执行于 `9a3475d388e28527e194894bf852b1ecbbedbe87`。
- `npm run typecheck`、`npm run lint`、`npm run test`、`npm run build`、`npm run test:e2e`、`npm run test:a11y`、`npm run test:responsive`、`npm run test:research` 和 `npx @sublang/spex lint` 均退出 0。
- Vitest：16 个测试文件、71 个测试通过。
- Playwright：15 个端到端测试通过；其中 2 个验证研究导出和跳过事件。
- 样例导出包含 12 个题目的计时、Deeper 拒绝和匿名会话 ID，且不含 `50_75k`、`manufacturing`、`urban` 或 `employer_partial`。
- 该结果只证明研究工具可用，不证明 WP-2 真实可用性研究已完成。