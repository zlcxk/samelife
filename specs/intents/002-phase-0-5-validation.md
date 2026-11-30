<!-- SPDX-License-Identifier: Apache-2.0 -->
<!-- SPDX-FileCopyrightText: 2026 SubLang International <https://sublang.ai> -->

# IR-002: Phase 0.5 验证执行

## 状态

部分完成

## 意图

本 IR 按 [Phase 0.5 验证 PRD](../../SAME_LIFE_Phase_0.5_Validation_PRD_v0.1.md) 执行 WP-0 工程验收，并为 WP-1–WP-6 建立可执行的验证材料。
它覆盖最新首页与 Atlas 改版的回归、响应式、可访问性、README/规约同步，以及研究、数据许可、Crosswalk、角色样板、分享、成本和合规的记录模板。
本 IR 不新增或改变产品对外行为；行为以规约条目为准，验证边界以 [DR-009](../decisions/009-phase-0-5-validation-scope.md) 为准。
它不完成真实用户研究、真实数据许可、真实中美映射、真实角色内容生产、真实分享测试或 Go / Revise / Stop 决策；这些必须由真实证据完成。
真实研究数据和受限数据不得进入公开仓库、提交、截图、测试 fixture 或公开日志。
不修改既有 [git](../packages/git.md) 与 [licensing](../packages/licensing.md) 规约包。

### 范围边界

| 在范围内 | 不在范围内 |
| --- | --- |
| WP-0 UI 验收、响应式检查、回归/可访问性测试、README/规约同步、证据包 | 真实用户访谈、真实数据许可、真实映射、真实角色内容、真实分享行为、成本实测、法律意见 |
| WP-1–WP-6 的记录模板、许可矩阵、Crosswalk 骨架、风险清单和决策模板 | 用示例数据或合成内容填充上述记录并标记为已完成 |

## 交付项

- [x] WP-0：最新 UI 的 typecheck、lint、单测、构建、E2E、A11y 和 Spec Lint 全部通过，并关联实际 commit SHA
- [x] WP-0：桌面 1440×900、平板 1024×768、移动 390×844 的首页与 Atlas 截图和溢出检查
- [x] WP-0：公开页面无 Studio 导航入口；首页保留原型/合成数据说明和单一主 CTA
- [x] WP-0：README、landing/atlas/analytics 规约与最新 UI 文案同步
- [x] WP-1–WP-6：用户研究协议、数据许可矩阵、变量 Crosswalk、角色样板清单、分享实验矩阵、成本/合规风险清单和决策模板
- [ ] WP-1：真实用户研究与概念测试证据（待执行）
- [ ] WP-2：真实 Quick / Deeper 负担测试证据（待执行）
- [ ] WP-3：真实数据许可、Crosswalk、联合分布与映射 Spike（待执行）
- [ ] WP-4：真实角色内容样板与证据矩阵（待执行）
- [ ] WP-5：真实分享行为测试（待执行）
- [ ] WP-6：真实内容成本、隐私、媒体和合规审查（待执行）
- [ ] WP-7：Go / Revise / Stop 决策记录（待执行）

## 任务

| # | 任务（一次提交） | 覆盖工作包 |
| --- | --- | --- |
| 1 | `docs(specs): add Phase 0.5 validation decision` — 新增 DR-009 和 map 索引 | WP-0 规约同步 |
| 2 | `docs(specs): sync landing atlas and analytics` — 原型披露、Atlas 搜索、原型事件标记 | WP-0 规约同步 |
| 3 | `feat(analytics): label prototype events` — 事件记录增加 prototype 环境标记 | WP-0 分析边界 |
| 4 | `test(ui): add responsive viewport checks` — 三种视口截图、溢出、关键操作与公开导航检查 | WP-0 |
| 5 | `docs(validation): add Phase 0.5 evidence templates` — 研究、数据、Crosswalk、内容、分享、合规和决策模板 | WP-1–WP-7 脚手架 |
| 6 | `docs: update README and IR-002 results` — 运行说明、证据索引和实际状态 | WP-0 / 全部 |

每个任务应包含相关测试或检查，并在提交前通过。
任务 3–4 的测试必须实际执行；未执行或失败时保持未完成。
任务 5 只建立模板，不得填入未经执行的研究数据、许可结论或角色内容。
任务 1–6 已完成；任务 5 只交付模板，不代表 WP-1–WP-6 已执行。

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

证据应保存在 `evidence/IR-002/`：

- `ui-acceptance.md`：视口、页面、截图和检查结果。
- `screenshots/`：桌面、平板和移动端截图。
- `unit.log`、`e2e.log`、`a11y.log`、`responsive.log`、`typecheck.log`、`lint.log`、`build.log` 和 `spec-lint.log`。
- `verification-matrix.md`：WP-0 条目与测试/证据的映射，以及 WP-1–WP-6 的未执行状态。
- `commit-sha.txt`：实际执行的 commit SHA。

验证规则：

- 只有命令实际执行并通过后，才勾选 WP-0 交付项。
- WP-1–WP-6 的真实证据未执行时保持未勾选；模板存在不等于研究或数据已完成。
- 合成数据不得被标记为真实数据；fixture mapping 不得被描述为真实匹配。
- 研究数据、受限数据、原始答案和可识别个人信息不得进入公开仓库、截图、测试 fixture 或公开日志。
- 所有测试记录关联实际 commit SHA；不得沿用旧日志。
- 业务逻辑不明或需要改变对外行为时，先确认再修订规约。

## 执行结果

- 工程验收执行于 `154591e376682fb341c0c0c670150d7f1e41fad6`。
- `npm run typecheck`、`npm run lint`、`npm run test`、`npm run build`、`npm run test:e2e`、`npm run test:a11y`、`npm run test:responsive` 和 `npx @sublang/spex lint` 均退出 0。
- Vitest：16 个测试文件、70 个测试通过。
- Playwright：13 个端到端测试通过；其中 7 个响应式测试覆盖 1440、1024、390 像素视口。
- 可访问性：3 个 axe 测试通过，0 个 WCAG A/AA 违规。
- WP-0 截图与检查记录见 `evidence/IR-002/ui-acceptance.md` 和 `evidence/IR-002/screenshots/`。
- WP-1–WP-6 的真实用户研究、数据许可、Crosswalk、映射 Spike、角色内容、分享行为和成本/合规审查尚未执行；模板见 `validation/phase-0-5/`。
- WP-7 Go / Revise / Stop 尚未决定。
- 原型仍只使用合成 fixtures；不得据此宣称真实的中美社会位置匹配。