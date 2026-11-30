<!-- SPDX-License-Identifier: Apache-2.0 -->
<!-- SPDX-FileCopyrightText: 2026 SubLang International <https://sublang.ai> -->

# DR-012: v0.3 核心体验收敛与角色内容完善

## 状态

已接受。

本 DR 对齐 [SAME LIFE 下一阶段 PRD v0.3](../../SAME_LIFE_Next_Iteration_PRD_v0.3.md)；PRD 为 P0 本阶段范围。

首页标题、配图和顶部导航部分由 [DR-013](013-home-editorial-refinement.md) 部分修订；其余决策保持有效。

## 背景

- 首页仍包含 How it works、领域卡片和重复 CTA，稀释了开始画像和 Atlas 两个入口。
- 结果页展示 `Strong basis` 和多个技术置信度字段，容易让用户误以为试点 fixture 已具备经过校准的统计能力。
- 三个合成角色的故事仍偏概括，缺少居住地、工作地、通勤关系、公共资源和完整日常叙事。
- 角色内容的真实性标签存在边界风险：合成角色不能作为社会事实的来源。
- 基础问卷有家庭人数，但没有家庭成员关系结构。
- 本阶段不扩大功能边界，只收敛现有主流程和内容质量。

## 决策

### 首页

- 首页只保留：SAME LIFE 标题、一句价值表达、主入口 `Find my China life`、次入口 Atlas、主视觉和必要的隐私/原型说明。
- 删除 How it works 区块、重复领域卡片、重复 CTA 和冗余说明。
- 顶部导航移除 How it works；Atlas 保持可访问。
- 不新建页面来承载被删除内容。

### 映射结果

- 当前试点 fixture 结果统一标记为 `Exploratory match`。
- 不展示 `High confidence`、`Strong basis`、`Moderate basis` 或未校准的相似度百分比。
- `Why this match` 只描述实际参与当前距离计算的维度；家庭结构等仅用于画像的字段不得写成匹配依据。
- 主要区域按匹配、匹配原因、生活差异和角色入口组织；方法、数据质量、覆盖度和版本收纳在折叠说明中。
- 角色入口统一为进入对应角色详情页的单一明确动作。

### 真实性标签

- `Supported Fact` 只能用于有直接、可追溯来源支持的事实。
- 合成角色本身不能成为社会事实的来源。
- 由多项资料综合出的群体判断标记为 `Reasoned Synthesis`。
- 虚拟人物的家庭安排、作息、消费选择和生活片段标记为 `Illustrative Detail`。
- 无法判断的内容降级为 `Illustrative Detail` 或删除，不得默认提升为事实。
- 当前原型来源为合成 fixture，因此不得继续把无真实来源支持的声明展示为 `Supported Fact`。

### 角色内容

- 只完善现有三个角色，不新增角色。
- 每个角色形成连贯的生活叙事，覆盖家庭、住房、工作、收入、日常、公共支持、期待和约束。
- 每个角色保留两个有差异的 Composite Persona，并明确标记为虚拟综合人物。
- 每个角色配置封面、居住、工作和日常四类不同图片；图片不得复用同一 URL 表示不同场景；缺图时使用版式降级。

### 地理画像与公共支持

- 角色增加 `geographicContext`：居住地区域、住房类型、工作地区域、通勤方式和影响。
- 地理粒度只到省份/城市/县级或区域类型；不展示门牌、真实小区、具体企业或虚构坐标。
- 通勤时间必须标记来源或 `isIllustrative`。
- 角色增加 `publicSupport`：只展示与该角色相关的项目。
- 公共支持状态分为 `system_available`、`potentially_applicable`、`illustrative_scenario`；不得把制度存在写成实际享有，不得把可能适用写成已获得待遇。
- 不建设独立地图页、福利百科或政策查询模块。

### 家庭结构

- Basic Assessment 新增且仅新增一个 `household_structure` 问题，保留家庭人数问题。
- 两者独立保存，不互相推断。
- 为保持 Basic 10–12 题，`lifecycle` 移入 Detailed Assessment。
- 家庭结构目前只用于画像描述，不进入 fixture 距离；不得在 `Why this match` 中声称其影响匹配。

### 非目标

- 不建设 crawler、复杂 CMS、证据图谱、多 Agent 研究平台、独立地图或福利中心。
- 不新增大量角色或扩大问卷题量。
- 不展示未校准百分比、全国排名或精确匹配置信度。
- 不伪造真实地址、企业、政策资格或真实采访。

## 影响

- landing、mapping、assessment、content-model、atlas 规约需要更新。
- `Archetype` 增加可选 `geographicContext` 和 `publicSupport`；补充缺失时需安全降级。
- 三个角色需要扩展故事、地理、公共支持、图片和标签。
- Basic Assessment 保持 12 题，家庭结构进入 Quick，lifecycle 移入 Deeper。
- 当前 fixture 结果统一 Exploratory，不再显示 Strong/Moderate basis。
- 真实研究、真实图片授权和用户测试仍不在本阶段完成范围内。