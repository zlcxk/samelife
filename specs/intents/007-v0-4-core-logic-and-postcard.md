<!-- SPDX-License-Identifier: Apache-2.0 -->
<!-- SPDX-FileCopyrightText: 2026 SubLang International <https://sublang.ai> -->

# IR-007: v0.4 核心逻辑修正与明信片成品化

## 状态

进行中

## 意图

本 IR 按 [SAME LIFE Next Iteration PRD v0.4](../../SAME_LIFE_Next_Iteration_PRD_v0.4.md) 完成 FIX-01 至 FIX-06 和 DOC-01。
它覆盖字段用途分离、收入口径、真实性标签、公共资源校验、结果页收敛、Skip/Decline 状态和明信片正反面成品。
它不新增角色或问卷题量，不建设 crawler、复杂 CMS、证据图谱、地图或福利百科。
范围边界以 [DR-015](../decisions/015-v0-4-core-logic-and-postcard.md) 为准。

### 范围边界

| 在范围内 | 不在范围内 |
| --- | --- |
| 映射/画像缺失分离；收入口径；Skip/Decline；标签与公共资源校验；结果页三层结构；Postcard 正反面/PNG/分享还原；规约、测试和证据 | 新角色；新题量；真实政策来源；复杂后台；地图/福利中心；多模板编辑器；未校准置信度 |

## 交付项

- [ ] 字段用途注册与 missingProfileFields/missingMappingDimensions 分离
- [ ] 只有 mapping input 影响距离、覆盖度、候选排序和 Why this match
- [ ] 收入题统一年度税前 USD，删除 tax_basis/income_period
- [ ] Skip 与 Prefer not to say 分离状态和 analytics 事件
- [ ] 合成来源内容全部降级为 Illustrative Detail；来源/公共资源 evidence 校验
- [ ] 结果页收敛为 Why this match、Where life differs、Explore this life
- [ ] Postcard 正反面设计、模块选择、实时预览、PNG 下载、分享还原
- [ ] 角色故事与详情页减少重复、按专题组织
- [ ] README、DR、spec、v0.4 验证矩阵和截图同步
- [ ] 真实非合成来源、真实用户测试和 Go / Revise / Stop 仍待执行

## 任务

| # | 任务（一次提交） | 覆盖工作项 |
| --- | --- | --- |
| 1 | `docs(specs): add v0.4 core logic and postcard contract` — DR-015、assessment/mapping/content-model/postcard/atlas 更新、IR-007 和索引 | 规约同步 |
| 2 | `feat(assessment): separate field purposes and answer states` — 字段用途、映射缺失、收入口径、Skip/Decline | FIX-01、FIX-02、FIX-05 |
| 3 | `feat(content): enforce illustrative labels and support evidence` — 标签降级、来源校验、公共资源状态、角色页收敛 | FIX-03、FIX-04 |
| 4 | `feat(result): converge result sections` — 三层结果结构和折叠方法信息 | FIX-05 |
| 5 | `feat(postcard): build front/back product card` — config、预览、模块、PNG、分享还原 | FIX-06 |
| 6 | `test(e2e): cover mapping separation and postcard flow` — 单元、E2E、响应式、分享和下载 | 全部 |
| 7 | `docs: add v0.4 verification evidence` — v0.4 matrix、截图、README 和实际状态 | DOC-01 |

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

证据应保存在 `evidence/IR-007/`：

- `verification-matrix.md`：FIX-01–FIX-06 验收项与测试映射。
- 测试日志、首页/结果页/三角色/Postcard 正反面/移动端/Shared Postcard 截图。
- 下载 PNG 样例、分享 URL 检查、commit SHA。

验证规则：

- 跳过 profile-only 字段不改变距离、排序或 Why this match。
- 跳过 mapping input 只影响对应维度；同维度 profile-only 缺失不污染映射维度。
- 合成来源不产生 Supported Fact 或 Reasoned Synthesis。
- 公共资源条目引用可校验，无真实来源时保持 illustrative_scenario。
- 明信片预览、PNG 和分享页使用同一配置；分享 URL 不含原始答案。
- Basic 题量不增加；Skip 与 Prefer not to say 事件分开。
- 未执行的真实来源/用户测试保持未完成。