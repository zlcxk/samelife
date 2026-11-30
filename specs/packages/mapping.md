<!-- SPDX-License-Identifier: Apache-2.0 -->
<!-- SPDX-FileCopyrightText: 2026 SubLang International <https://sublang.ai> -->

# mapping: 跨国映射与可信度

## 意图

本规约包使用户能够获得可解释、可复现、限定在群体层面的中国社会位置匹配，并理解相似、差异、不可比和证据限制。
它负责变量标准化、原生位置计算、候选群体匹配、可信度表达、停止规则、模型卡、版本复现和数据许可约束，不负责测评采集、内容生产或分享卡片渲染。
它仅适用于当前项目。

## 外部行为

### mapping-1

当映射接收到标准化用户画像，映射应统一单位、时间、个人/家庭口径、地区层级和分类定义，并保留区间答案的范围。

### mapping-2

当映射计算原生社会位置，映射应在美国适当参照人群中计算收入、住房负担、职业、教育和家庭资源等相对位置，并保留区间而不伪造精确中点。

### mapping-3

当映射寻找目标群体，映射应使用中国真实联合样本、合规授权的微观调查或有依据的联合分布；不得用边缘分布拼凑人群，也不得让 AI 创造群体填补数据空白。

### mapping-4

当映射返回结果，结果应包含 1 个主匹配、仅在候选有实质差异时最多 1 个备选、相似/差异/不可比维度、Profile Coverage、Mapping Confidence 和 Data Quality / Data Freshness。

### mapping-5

当映射表达可信度，映射应分开表达 Distance/Similarity、Profile Coverage、Mapping Confidence 和 Content Confidence，并且在完成校准前不展示单一相似度百分比。

### mapping-6

当主候选接近，或结果对权重、收入区间端点或缺失值假设敏感，映射应显示多个候选或降级为探索性结果，不得强行唯一命中。

### mapping-7

当某项维度或制度无法直接比较，映射应将其标记为不可比，并解释差异，不强行换算。

### mapping-8

当数据不足以支持某个候选群体，映射应降低可信度或省略该候选，不得让 AI 生成内容填补空白。

### mapping-9

当一次映射运行完成，系统应记录 assessment_version、mapping_model_version、data_snapshot_version 和 content_version；相同答案和相同版本应产生相同结果。

### mapping-10

当映射使用一个数据集，系统应确认该数据集的许可允许拟定用途，并分别显示参考年份和最后核实日期。

### mapping-11

当用户打开方法入口，系统应展示模型卡，包括目标用途、训练/校准数据、数据时间、变量定义、排除规则、权重、距离方法、缺失处理、适用人群、已知局限、验证结果、公平性检查和变更记录。

### mapping-12

当映射结果页展示结论，页面应在该结论附近提供轻量反馈入口，覆盖结果准确、不准确、故事不代表该群体和地区细节缺失或错误。

### mapping-13

当映射返回主匹配，结果应链接到该角色已发布的公开档案页 [[atlas-2](atlas.md#atlas-2)]。

### mapping-14

当映射计算 Content Confidence，映射应使用该角色已发布内容版本的审核状态 [[content-studio-5](content-studio.md#content-studio-5)]。

### mapping-15

当映射保存或分享结果，映射应遵循单独同意和保留期限要求 [[privacy-2](privacy.md#privacy-2)]，生成不含原始答案和可识别个人标识的分享链接 [[privacy-7](privacy.md#privacy-7)]，并且不自动替用户发布 [[privacy-8](privacy.md#privacy-8)]。

### mapping-16

当映射呈现结果，结果页应使用户无需阅读方法说明即可理解主匹配、相似/差异/不可比分组和下一步 [[interaction-2](interaction.md#interaction-2)]，并以即时反馈和可展开证据组织信息 [[interaction-3](interaction.md#interaction-3)]，在加载、空或错误状态提供下一步动作 [[interaction-4](interaction.md#interaction-4)]，并支持键盘操作和非文本内容的文本替代 [[interaction-5](interaction.md#interaction-5)]。

### mapping-22

当映射返回试点 fixture 结果，结果应统一标记为 `Exploratory match`，用简短理由说明实际参与当前距离计算的维度，列出关键差异和不可比维度，并提供已发布角色的视觉预览，不显示 `Strong basis`、`Moderate basis`、`High confidence` 或相似度百分比。

### mapping-24

当映射计算距离、覆盖度、Why this match 和 material differences，映射应只使用 `mapping_input` 与候选数据；profile-only 字段缺失不得进入 whyMatch、materialDifferences 或候选排序。

## 验证

### mapping-17

给定包含区间答案的用户画像，当验证执行标准化、原生位置计算和目标群体匹配，映射验证应断言单位、时间、个人/家庭口径、地区层级和分类已统一，区间范围保留且不伪造中点，候选群体来自许可的中国联合样本或有依据的联合分布，而非边缘分布拼凑或 AI 生成群体 [[mapping-1](#mapping-1)] [[mapping-2](#mapping-2)] [[mapping-3](#mapping-3)]。

### mapping-18

给定一次映射结果，当验证检查结果字段和可信度表达，映射验证应断言结果包含主匹配、至多 1 个有实质差异的备选、相似/差异/不可比维度、Profile Coverage、Mapping Confidence 和 Data Quality / Data Freshness，四类可信度分开表达且无单一相似度百分比，不可比维度有差异解释，Content Confidence 取自已发布内容的审核状态 [[mapping-4](#mapping-4)] [[mapping-5](#mapping-5)] [[mapping-7](#mapping-7)] [[mapping-14](#mapping-14)]。

### mapping-19

给定主候选接近或权重、区间端点和缺失值假设发生变化的场景，当验证重新运行映射，映射验证应断言结果显示多个候选或降级为探索性结果，且数据不足的候选被降低可信度或省略，不使用 AI 生成内容填补 [[mapping-6](#mapping-6)] [[mapping-8](#mapping-8)]。

### mapping-20

给定相同的测评答案、模型版本、数据快照版本和内容版本，当验证重新运行映射并检查方法入口，映射验证应断言结果可复现，版本标识完整记录，所用数据集许可允许拟定用途，参考年份和最后核实日期分开显示，模型卡内容完整 [[mapping-9](#mapping-9)] [[mapping-10](#mapping-10)] [[mapping-11](#mapping-11)]。

### mapping-21

给定结果页展示主匹配并接受用户反馈，当验证检查反馈入口、角色链接、结果保存分享和页面交互，映射验证应断言反馈入口位于结论附近且覆盖四类反馈，角色链接指向已发布档案页，保存和分享遵循隐私要求，页面无需方法说明即可理解并可展开证据，且支持键盘操作和非文本内容的文本替代 [[mapping-12](#mapping-12)] [[mapping-13](#mapping-13)] [[mapping-15](#mapping-15)] [[mapping-16](#mapping-16)]。

### mapping-23

给定一次试点 fixture 主匹配结果，当验证检查结果解释和状态表达，映射验证应断言结果标记为 Exploratory match，whyMatch 只包含实际参与距离计算的维度，关键差异、不可比维度和已发布角色视觉预览可见，且不包含 Strong/Moderate basis、High confidence、相似度百分比或个人等价宣称 [[mapping-4](#mapping-4)] [[mapping-5](#mapping-5)] [[mapping-22](#mapping-22)]。

### mapping-25

给定访客只缺少 profile-only 字段或缺少一个 mapping input，当验证比较候选距离、排序、whyMatch 和 materialDifferences，映射验证应断言 profile-only 缺失不改变任何映射输出，mapping input 缺失只影响对应映射维度 [[mapping-24](#mapping-24)]。