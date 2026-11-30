<!-- SPDX-License-Identifier: Apache-2.0 -->
<!-- SPDX-FileCopyrightText: 2026 SubLang International <https://sublang.ai> -->

# IR-006: v0.3 核心体验与角色内容收敛

## 状态

部分完成

## 意图

本 IR 按 [SAME LIFE 下一阶段 PRD v0.3](../../SAME_LIFE_Next_Iteration_PRD_v0.3.md) 完成六个 P0 收敛项。
它收敛首页入口、结果页探索性表达、真实性标签、三个角色故事、地理画像与公共支持，并在基础问卷中补充家庭结构。
它不新增角色、不扩大问卷题量、不新增地图/福利百科/复杂后台，也不伪造真实地址、政策资格或真实采访。
范围边界以 [DR-012](../decisions/012-next-iteration-core-content.md) 为准；首页标题、配图和顶部入口由 [DR-013](../decisions/013-home-editorial-refinement.md) 部分修订。

### 范围边界

| 在范围内 | 不在范围内 |
| --- | --- |
| 首页入口化；Exploratory 结果；标签修正；三角色故事；地理/公共支持；家庭结构；规约、测试和证据 | 新角色；新问卷题量；爬虫/CMS/证据图谱；地图/福利中心；真实政策资格；真实用户测试 |

## 交付项

- [x] 首页只保留标题、价值表达、主入口、Atlas 次入口、主视觉和必要说明
- [x] 导航和结果页移除 How it works 主入口
- [x] 结果页统一展示 Exploratory match，隐藏 Strong/Moderate basis 和百分比，方法信息折叠
- [x] Why this match 只描述实际参与 fixture 距离的维度
- [x] 真实性标签规则修正，无法支持的声明降级
- [x] 三个角色补充完整生活故事、地理画像、公共支持和差异化图片
- [x] 基础问卷新增家庭结构，保持 12 题，lifecycle 移入 Detailed
- [x] 详细问卷字段用途审计记录
- [x] 规约、测试、README 和证据更新
- [ ] 真实用户测试和角色研究仍待执行

## 任务

| # | 任务（一次提交） | 覆盖工作项 |
| --- | --- | --- |
| 1 | `docs(specs): add v0.3 next iteration contract` — DR-012、landing/mapping/assessment/content-model/atlas 更新、IR-006 和索引 | 规约同步 |
| 2 | `feat: implement v0.3 core experience` — 类型、三角色内容、地理/公共支持、标签、家庭结构、首页、结果页、角色页和测试 | SL-01–SL-06 |
| 3 | `docs: add v0.3 evidence and field audit` — 字段审计、README、证据和实际状态 | 交付项与验证 |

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

证据应保存在 `evidence/IR-006/`：

- `verification-matrix.md`：v0.3 验收项与测试映射。
- 测试日志、首页/结果/角色截图和 commit SHA。
- `field-audit.md`：详细问卷字段用途审计。

验证规则：

- Basic Assessment 保持 12 题；家庭人数与家庭结构分别保存。
- 当前 fixture 结果只显示 Exploratory，不显示 Strong/Moderate 或百分比。
- Why this match 不得把家庭结构等 profile-only 字段写成匹配依据。
- 每个 Supported Fact 必须有直接来源；无真实来源支持的声明降级。
- 地理信息缺失时不得生成虚假地址、企业或通勤数据。
- 公共支持状态与文案一致，不把可能适用写成实际享有。
- 未执行的真实用户测试和角色研究保持未完成。

## 执行结果

- v0.3 代码执行于 `066c7cb4553be752324ff11ffa4f94b9c19b8160`。
- `npm run typecheck`、`npm run lint`、`npm run test`、`npm run build`、`npm run test:e2e`、`npm run test:a11y`、`npm run test:responsive`、`npm run test:research` 和 `npx @sublang/spex lint` 均退出 0。
- Vitest：16 个测试文件、76 个测试通过。
- Playwright：16 个端到端测试通过；3 个 axe 测试通过，0 个 WCAG A/AA 违规；7 个响应式测试通过；2 个研究导出测试通过。
- 首页、结果页、Atlas、角色页和移动端截图见 `evidence/IR-006/`。
- 首页按 DR-013 使用大标题 `Your life, seen from another side.`，移除主视觉配图和顶部重复入口。
- 当前合成内容中 `supported_fact` 数量为 0；无真实来源支持的声明已降级为 reasoned synthesis 或 illustrative detail。
- 三个角色均包含地理画像、公共支持、完整故事、2 个 Persona、6 张 Life Card 和 4 张图片。
- Basic Assessment 保持 12 题，新增家庭结构；`lifecycle` 移入 Detailed。
- 详细问卷字段审计见 `evidence/IR-006/field-audit.md`。
- 真实用户测试、真实政策/地理来源、图片授权和 Go / Revise / Stop 仍未完成。