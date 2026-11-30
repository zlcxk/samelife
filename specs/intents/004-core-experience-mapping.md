<!-- SPDX-License-Identifier: Apache-2.0 -->
<!-- SPDX-FileCopyrightText: 2026 SubLang International <https://sublang.ai> -->

# IR-004: 核心体验与映射结果对齐

## 状态

部分完成

## 意图

本 IR 按 [Core Experience & Social Mapping PRD v0.2](../../SAME_LIFE_Core_Experience_Social_Mapping_PRD_v0.2.md) 的 Phase A/C 实现核心体验与映射结果契约。
它覆盖 Basic Assessment 的年龄带与宽泛地区、Detailed Assessment 的题目迁移、映射结果的选择理由、纯语言证据充分度、关键差异和角色视觉预览。
它不实现真实角色研究、三到八个试点角色、真实图片授权、用户测试或 Go / Revise / Stop 决策。
它不修改既有 [git](../packages/git.md) 与 [licensing](../packages/licensing.md) 规约包。
范围边界以 [DR-010](../decisions/010-core-experience-and-mapping-contract.md) 为准；合成 fixture 必须继续明确标记。

### 范围边界

| 在范围内 | 不在范围内 |
| --- | --- |
| 基本画像补齐年龄带/地区；收入者与保障移入 Detailed；映射解释与纯语言置信度；角色预览；规约、测试和证据 | 真实角色研究、真实角色库、真实图片、真实用户研究、真实数据许可、Go / Revise / Stop 决策 |

## 交付项

- [x] Basic Assessment 采集年龄带、宽泛美国地区、城乡、家庭规模、教育、就业、收入、稳定性和住房
- [x] 收入者数量和社会保障移入 Detailed Assessment，Basic 仍保持 10–12 题
- [x] NormalizedProfile 保存年龄带和宽泛地区，缺失时降低覆盖度
- [x] MappingResult 提供 whyMatch、confidenceBasis 和 materialDifferences
- [x] 结果页展示“Why this match”、纯语言证据充分度、关键差异和角色视觉预览
- [x] assessment/mapping 规约、核心体验契约文本、README 和证据更新
- [ ] 真实角色库和用户研究仍待执行

## 任务

| # | 任务（一次提交） | 覆盖规约 |
| --- | --- | --- |
| 1 | `docs(specs): add core experience contract` — DR-010、assessment/mapping 条目、IR-004 和索引 | [assessment](../packages/assessment.md)、[mapping](../packages/mapping.md) |
| 2 | `feat: align basic profile and mapping result` — 年龄带/地区、Detailed 迁移、whyMatch/confidenceBasis/materialDifferences、结果页预览和测试 | [assessment](../packages/assessment.md)、[mapping](../packages/mapping.md) |
| 3 | `docs: add core experience contract evidence` — 契约文本、README、证据和实际状态 | 交付项与验证 |

## 验证

最终应运行：

- `npm run typecheck`
- `npm run lint`
- `npm run test`
- `npm run build`
- `npm run test:e2e`
- `npm run test:a11y`
- `npm run test:responsive`
- `npm run test:research`
- `npx @sublang/spex lint`

证据应保存在 `evidence/IR-004/`：

- `verification-matrix.md`：assessment/mapping 条目与测试的映射。
- 测试日志、结果页截图和 commit SHA。
- `../validation/phase-0-5/core-experience-contract.md`：Basic/Detailed 问题审计、映射结果契约和角色模板。

验证规则：

- Basic Assessment 必须保持 10–12 题；Detailed 保持可选和条件化。
- 结果不得显示未校准百分比；证据充分度使用纯语言标签。
- 年龄带和地区缺失会降低覆盖度，不得静默填补。
- 角色预览必须明确为 illustrative；不得把合成 role 冒充真实研究。
- 未执行的真实角色/用户研究保持未完成。
- 业务逻辑不明或需要改变对外行为时，先确认再修订规约。

## 执行结果

- 核心体验代码执行于 `a24d43ef6afec5811acefab36c54dce1e20dbc66`。
- `npm run typecheck`、`npm run lint`、`npm run test`、`npm run build`、`npm run test:e2e`、`npm run test:a11y`、`npm run test:responsive`、`npm run test:research` 和 `npx @sublang/spex lint` 均退出 0。
- Vitest：16 个测试文件、72 个测试通过。
- Playwright：15 个端到端测试通过；3 个 axe 测试通过，0 个 WCAG A/AA 违规；7 个响应式测试通过；2 个研究导出测试通过。
- 结果页截图和完整闭环截图见 `evidence/IR-004/`。
- Basic Assessment 保持 12 题；年龄带和地区已采集；`earners`/`protection` 已移入 Detailed。
- 结果页展示 whyMatch、confidenceBasis、关键差异和角色视觉预览，且不显示百分比。
- 真实角色库、三到八个试点角色、真实图片和用户测试仍未执行。