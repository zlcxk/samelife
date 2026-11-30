<!-- SPDX-License-Identifier: Apache-2.0 -->
<!-- SPDX-FileCopyrightText: 2026 SubLang International <https://sublang.ai> -->

# IR-001: Phase 0.5 可验证垂直切片

## 状态

已完成

## 意图

本 IR 规划一个可运行的 Phase 0.5 垂直切片，用明确标记的合成数据和样板内容验证从首页到明信片分享的核心闭环。
它覆盖 [landing](../packages/landing.md)、[assessment](../packages/assessment.md)、[mapping](../packages/mapping.md)、[atlas](../packages/atlas.md)、[postcard](../packages/postcard.md)、[content-model](../packages/content-model.md)、[content-studio](../packages/content-studio.md)、[privacy](../packages/privacy.md)、[interaction](../packages/interaction.md) 和 [analytics](../packages/analytics.md) 的 Phase 0.5 子集。
本 IR 不新增或改变任何对外行为；行为以规约条目为准，阶段门和发布规则以 [DR-003](../decisions/003-phase-gated-validation.md) 为准。
不实现真实中美数据授权、真实角色内容生产、生产部署、法律审查、Privacy Impact Assessment、多国家、账户、社区、好友比较和完整 CMS。
合成数据和样板内容必须在界面、模型卡和证据材料中标记为非生产数据；映射结果不得宣称严谨的个人跨国匹配。
不修改既有 [git](../packages/git.md) 与 [licensing](../packages/licensing.md) 规约包。

### 实现方式

| 项目 | 选择 |
| --- | --- |
| 语言 | TypeScript |
| UI | React + Vite |
| 单元与集成测试 | Vitest |
| 端到端与可访问性 | Playwright |
| 数据 | 仓库内合成 fixtures，浏览器会话内加载 |
| 存储 | sessionStorage；保存需单独同意 |
| 提交 | 初始化 Git；每个任务对应一次提交 |

### 范围边界

| 在范围内 | 不在范围内 |
| --- | --- |
| 可运行前端、合成 fixtures、测评、映射、Atlas、明信片、内容工作室样例、隐私、交互和分析 | 真实数据、真实内容生产、生产部署、法律审查、PIA、多国家、账户、社区、好友比较和完整 CMS |

### 前置与风险

- 提交前必须按 [[git-1](../packages/git.md#git-1)] 确认 `user.name` 和 `user.email`；缺失时暂停任务 1 并确认，不创建提交。
- 合成数据只能验证流程和交互，不能证明跨中美映射的统计有效性。
- 内容工作室在浏览器内以实现和测试为主，不代表多用户生产后台。
- Playwright 浏览器和依赖需要在执行前安装；安装失败时保持相关任务未完成。

## 交付项

- [x] 可运行的 React + Vite + TypeScript 应用与测试脚手架
- [x] 合成 fixture 数据包：美国参照样本、中国候选群体、1 个角色、2 个综合人物、1 篇故事、6 张生活卡、证据项和媒体记录
- [x] 交互契约原语与可访问性测试基础
- [x] 隐私控制：免注册、会话计算、保存同意、删除、分享链接脱敏
- [x] 内容模型与内容工作室：来源、证据、状态、版本、依赖、反馈和成本记录
- [x] Quick/Deeper 测评引擎与画像检查
- [x] 基于 fixture 的映射管线、可信度分离、停止规则、模型卡和版本记录
- [x] 首页、测评、结果、Atlas、角色页和明信片 UI
- [x] 分析事件、漏斗、推荐归因、质量指标和反馈转交
- [x] 端到端闭环、键盘可访问性和分享隐私测试
- [x] 证据包：测试日志、覆盖率、Playwright 报告、截图和验证矩阵
- [x] 运行说明与 IR 完成状态更新

## 任务

| # | 任务（一次提交） | 覆盖规约 |
| --- | --- | --- |
| 1 | `chore: scaffold app and test stack` — 初始化 package、Vite、TypeScript、Vitest、Playwright、ESLint 和应用壳 | 脚手架，无行为条目 |
| 2 | `feat(data): add types and synthetic fixtures` — 共享领域类型、fixture 校验、非生产数据标记 | [content-model](../packages/content-model.md)、[mapping](../packages/mapping.md)、[atlas](../packages/atlas.md) 的 fixture 基础 |
| 3 | `feat(privacy): add session storage and consent` — 会话存储、保存同意、删除、分享链接编解码 | [privacy](../packages/privacy.md) 全部外部行为与验证 |
| 4 | `feat(interaction): add accessible UI primitives` — 单一主动作、状态表达、焦点、ARIA、确认 | [interaction](../packages/interaction.md) 全部外部行为与验证 |
| 5 | `feat(content): add model and studio workflow` — 来源、证据、状态机、版本、依赖、反馈、成本 | [content-model](../packages/content-model.md)、[content-studio](../packages/content-studio.md) 全部外部行为与验证 |
| 6 | `feat(assessment): add quick and deeper engine` — 题库、分支、收入、覆盖度、画像检查、提交映射 | [assessment](../packages/assessment.md) 外部行为与验证 |
| 7 | `feat(mapping): add fixture-backed pipeline` — 标准化、原生位置、候选匹配、可信度、停止规则、模型卡、版本 | [mapping](../packages/mapping.md) 外部行为与验证 |
| 8 | `feat(landing): add home page and entry actions` — 价值主张、样例、边界、隐私与方法入口、主 CTA | [landing](../packages/landing.md) 外部行为与验证 |
| 9 | `feat(assessment): add assessment UI and review` — 分步测评、Skip、进度、画像检查、错误状态 | [assessment](../packages/assessment.md) 的 UI 行为与验证 |
| 10 | `feat(result): add result page and feedback` — 主匹配、相似/差异/不可比、可信度、反馈、模型卡入口 | [mapping](../packages/mapping.md) 的结果与交互行为 |
| 11 | `feat(atlas): add directory and archetype pages` — 目录、筛选、角色页、人物标记、证据与公开元数据 | [atlas](../packages/atlas.md) 全部外部行为与验证 |
| 12 | `feat(postcard): add preview and share flow` — 模板、预览、字段控制、导出、分享链接、媒体标注 | [postcard](../packages/postcard.md) 全部外部行为与验证 |
| 13 | `feat(analytics): add funnel and quality ledger` — 事件、推荐归因、阅读信号、质量指标、反馈转交 | [analytics](../packages/analytics.md) 全部外部行为与验证 |
| 14 | `test(e2e): add loop privacy and a11y checks` — 完整闭环、键盘、分享隐私、无自动发布 | 各包验证条目的端到端覆盖 |
| 15 | `docs: add runbook evidence and IR status` — 运行说明、证据索引、验证矩阵和 IR 完成状态 | 交付项与验证记录 |

每个任务应包含该任务相关的 Vitest 测试，并在提交前通过。
任务 14 应覆盖 Playwright 端到端测试和可访问性检查。
任务 15 只记录实际执行结果，不把未执行或失败的项标记为完成。

## 验证

每个任务提交前应运行该任务相关的测试。
最终验证应运行以下命令：

- `npm run typecheck`
- `npm run lint`
- `npm run test`
- `npm run test:e2e`
- `npm run test:a11y`
- `npx @sublang/spex lint`

证据应保存在 `evidence/IR-001/`：

- `verification-matrix.md`：每个规约验证条目到测试文件、用例和结果的映射。
- `unit.log`、`e2e.log`、`a11y.log`、`typecheck.log`、`lint.log`、`build.log`、`spec-lint.log` 和 `coverage.log`。
- `coverage/`、`playwright-report/` 和 `test-results/`：本地生成，未提交。
- `full-loop.png`：完整闭环截图；本轮无失败，因此没有失败截图或追踪。
- `url-privacy-check.txt`、`synthetic-data-labels.md` 和 `commit-hashes.txt`。
- 每个任务的提交哈希。

验证规则：

- 只有命令实际执行并通过后，才勾选对应交付项。
- 未执行或失败的项保持未勾选，并在 `verification-matrix.md` 记录原因。
- 合成数据不得被标记为真实数据，映射结果不得宣称严谨的个人跨国匹配。
- 分享链接不得包含原始答案或可识别个人标识；自动测试和人工 URL 检查都要覆盖。
- 提交遵循 [git](../packages/git.md)；提交信息遵循 [[git-2](../packages/git.md#git-2)]，AI 协助提交包含 [[git-4](../packages/git.md#git-4)] 规定的尾注。
- 业务逻辑不明或需要改变对外行为时，先确认再修订规约，不以实现反推规约。

## 执行结果

- 2026-11-30：任务 1–15 完成；首页 entry 测试作为任务 14 的补充提交。
- `npm run typecheck`、`npm run lint`、`npm run test`、`npm run build`、`npm run test:e2e`、`npm run test:a11y` 和 `npx @sublang/spex lint` 均退出 0。
- Vitest：16 个测试文件、69 个测试通过。
- Playwright：6 个端到端测试通过。
- 可访问性：3 个 axe 测试通过，0 个 WCAG A/AA 违规。
- 覆盖率报告已生成：`All files 40.52% statements`；未设置覆盖率门槛，覆盖率不作为统计有效性证据。
- 提交历史见 `evidence/IR-001/commit-hashes.txt`，验证映射见 `evidence/IR-001/verification-matrix.md`。
- 未实现：真实数据授权、真实内容生产、生产部署、法律审查、PIA、多国家、账户、社区、好友比较和完整 CMS。
- 原型只使用合成 fixtures，不能据此宣称真实的跨中美社会位置匹配。