<!-- SPDX-License-Identifier: Apache-2.0 -->
<!-- SPDX-FileCopyrightText: 2026 SubLang International <https://sublang.ai> -->

# DR-010: 核心体验与映射结果契约

## 状态

已接受。

本 DR 对齐 [Core Experience & Social Mapping PRD v0.2](../../SAME_LIFE_Core_Experience_Social_Mapping_PRD_v0.2.md) 的 Phase A；PRD 仍为 Draft for product alignment。

## 背景

- 现有原型可以完成测评、fixture 映射、角色页和明信片闭环，但结果页主要列出相似/差异维度，未用一句话解释“为什么是这个角色”。
- 现有 Basic Assessment 缺少年龄带和宽泛美国地区，收入者数量和社会保障放在快速题中，问题重心与 PRD 的最小坐标集不完全一致。
- PRD v0.2 将核心体验定义为“小量有意义的问题 → 可信的原生社会画像 → 可解释的中国角色映射 → 连贯的角色故事 → 可选细化”。
- 结果必须同时表达相似、关键差异、不可比和证据充分度，且不得显示未经校准的百分比。
- 角色库、真实角色研究和用户测试仍不能在本次代码增量中伪造。

## 决策

### 产品承诺与旅程

- 产品承诺为 **Your life, placed in another society.**。
- 核心旅程为 Home → Basic Assessment → Mapping Result → China Role Story → Personas → Optional Detailed Assessment → Refined Mapping → Postcard / Share。
- Atlas 保持独立可浏览，用户不必先完成测评。

### Basic Assessment 最小坐标

Basic Assessment 应采集以下最小坐标，并保持约 10–12 题：

| 坐标 | 采集方式 |
| --- | --- |
| 生命周期 / 年龄带 | 年龄带单选，保留 Skip / Prefer not to say |
| 宽泛地区 | 美国 Northeast / Midwest / South / West 单选 |
| 城乡背景 | Urban / Suburban / Rural 单选 |
| 家庭构成 | 家庭规模；收入者数量移至 Detailed |
| 教育 | 最高学历层级 |
| 就业 | 就业状态与宽泛职业类别 |
| 收入 | 家庭收入区间；个人收入与税前/税后移至 Detailed |
| 收入稳定性 | Stable / Variable / Uncertain |
| 住房 | 住房状态与住房负担 |

- 收入者数量、社会保障、资产/债务、照护等细节由 Detailed Assessment 采集。
- 缺失答案降低 Profile Coverage，不表示社会地位更低，也不得被静默填补。

### Detailed Assessment

- Detailed Assessment 保持可选，追加按答案触发的问题。
- 追加问题必须能改善画像或映射解释；不得把测评变成财务审计。
- 用户应能理解追加信息改变了什么。

### Mapping Result 契约

结果应包含：

1. 1 个主匹配角色；仅在有实质权衡时显示 1 个备选。
2. 选择该角色的简短理由，指出最强可比维度。
3. 关键差异和缺失信息。
4. 不可直接比较的维度及原因。
5. 纯语言证据充分度：`Strong basis`、`Moderate basis`、`Exploratory`。
6. 角色代表性视觉预览和进入完整角色故事的路径。
7. 不显示未经校准的相似度百分比，不宣称个人等价或移居预测。

### 角色模板与真实性

- 角色应覆盖群体定义、典型情境、社会经济画像、工作与收入、住房、家庭、日常、压力、期待、内部差异、图片、故事、映射特征、来源说明、置信度和更新时间。
- 内部编辑标签采用 `Supported fact`、`Reasoned synthesis`、`Illustrative detail`。
- Composite Persona 必须标记为综合型虚拟人物，不得伪造真实采访、引语或精确工资。
- 角色库扩展必须先完成研究和编辑审核；本次不批量添加角色，不以合成内容冒充真实研究成果。

### 非目标

- 不建设 crawler、搜索引擎、复杂证据图、完整 CMS、生产分析平台或自动发布流水线。
- 不扩展多国家、账户、社区、好友比较或实时价格指数。
- 不把 fixture mapping 升级为真实统计等价模型。

## 影响

- `NormalizedProfile` 增加年龄带和宽泛地区；Basic Assessment 问题顺序和测试辅助函数需要同步。
- `MappingResult` 增加选择理由、证据充分度和关键差异；结果页需要新增解释与角色预览。
- assessment、mapping 规约需要新增对应行为与验证。
- 角色库研究、真实图片和用户测试仍在后续阶段执行；不得把本次合成 fixture 当作已完成研究。