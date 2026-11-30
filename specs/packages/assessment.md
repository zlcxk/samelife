<!-- SPDX-License-Identifier: Apache-2.0 -->
<!-- SPDX-FileCopyrightText: 2026 SubLang International <https://sublang.ai> -->

# assessment: 测评与画像

## 意图

本规约包使用户能够以可接受的问题负担建立多维社会经济画像，并知道画像的完整程度。
它负责 Quick/Deeper 测评、自适应分支、区间化采集、画像检查、覆盖度计算和向映射提交标准化画像，不负责匹配计算、内容展示或分享。
它仅适用于当前项目。

## 外部行为

### assessment-1

当访客开始 Quick Profile，测评应分步呈现 10–12 个问题，每步聚焦一个问题，并持续显示进度。

### assessment-2

当测评呈现问题，测评应将 Skip 和 Prefer not to say 作为直接可见的一等控件，而不是折叠链接或帮助文本。

### assessment-3

当 Quick Profile 完成，测评应计算并按以下等级记录 Profile Coverage，并在覆盖度允许时请求映射生成探索性结果 [[mapping-4](mapping.md#mapping-4)]；否则提示用户补充核心维度：

| 等级 | 条件 | 结果 |
| --- | --- | --- |
| Complete | 核心信息充分 | 可请求较细匹配 |
| Partial | 关键维度有缺失 | 降低结果粒度 |
| Limited | 信息不足 | 只提供一般探索入口 |

### assessment-4

当用户选择 Deeper Profile，测评应追加 8–16 个按先前答案触发的问题，覆盖家庭经济、劳动关系、住房和保障等维度。

### assessment-5

当用户答案表明其属于 Gig/Platform Worker、Self-employed、Retired、Unemployed、有儿童或老人的家庭或住房不稳定者，测评应追加解释该情形所需的补问。

### assessment-6

当测评采集收入，测评应区分 Individual Income 与 Household Income、区分税前/税后和收入周期、使用区间而非精确金额，并询问收入者数量、家庭规模、收入稳定性以及可跳过的资产和债务负担等级或区间。

### assessment-7

当用户跳过关键维度，测评应记录缺失维度，并降低结果粒度或标记结果为探索性，不得用平均值暗中填补。

### assessment-8

当用户查看画像，测评应展示区间化答案，允许修改，并在修改后重新计算 Profile Coverage。

### assessment-9

当用户确认画像并请求匹配，测评应将标准化画像、Profile Coverage 和缺失维度记录提交给映射 [[mapping-1](mapping.md#mapping-1)]。

### assessment-10

当测评保存或删除答案和结果，测评应遵循单独同意和保留期限要求 [[privacy-2](privacy.md#privacy-2)]，并在保留期限内删除答案和派生结果 [[privacy-9](privacy.md#privacy-9)]。

### assessment-11

当测评呈现步骤、进度、选择和错误状态 [[interaction-4](interaction.md#interaction-4)]，测评应只突出一个主动作 [[interaction-1](interaction.md#interaction-1)]，使用户无需阅读操作说明即可继续 [[interaction-2](interaction.md#interaction-2)]，以布局、控件和即时反馈表达状态 [[interaction-3](interaction.md#interaction-3)]，并支持键盘操作和非文本内容的文本替代 [[interaction-5](interaction.md#interaction-5)]。

### assessment-16

当访客完成 Quick Profile，测评应采集年龄带、宽泛地区、城乡背景、家庭规模、家庭结构、教育、就业状态与宽泛职业、家庭收入区间、收入稳定性和住房状态与负担；生命周期、收入者数量、社会保障、资产/债务和照护细节应在 Deeper Profile 采集。

### assessment-18

当基础问卷采集家庭信息，测评应新增且仅新增一个家庭结构问题并保留家庭人数问题；家庭结构选项应覆盖独居、与伴侣同住、与伴侣及孩子同住、单亲家庭、多代同堂、合住、其他和 Prefer not to say，且不得根据家庭人数推断家庭结构。

### assessment-19

当测评计算覆盖度并提交映射，测评应按字段用途区分 `mapping_input`、`profile_only` 和 `conditional_context`，并分别记录 `missingMappingDimensions` 与 `missingProfileFields`；只有 `mapping_input` 缺失应影响 mapping coverage、距离、候选排序或匹配原因。

### assessment-20

当测评采集收入，Basic 和 Deeper 的收入题应以年度、税前 USD 区间表述，并移除独立的 `tax_basis` 和 `income_period` 追问。

### assessment-21

当测评提供跳过和不披露，测评应区分 Skip this question 与 Prefer not to say；前者不记录回答值，后者记录独立 declined 状态，两者分别产生 `question_skipped` 与 `question_declined` 事件。

## 验证

### assessment-12

给定访客开始 Quick Profile 并决定是否追加 Deeper Profile，当验证走完问题和分支流程，测评验证应断言 Quick Profile 为 10–12 题且每步一题、进度持续可见，Skip 和 Prefer not to say 直接可见，Deeper Profile 追加 8–16 个触发问题，且 Gig、自雇、退休、失业、照护和住房不稳定情形出现对应补问 [[assessment-1](#assessment-1)] [[assessment-2](#assessment-2)] [[assessment-4](#assessment-4)] [[assessment-5](#assessment-5)]。

### assessment-13

给定访客提供收入答案并跳过至少一个关键维度，当验证检查答案、覆盖度和结果粒度，测评验证应断言收入区分个人/家庭、税前/税后和周期，使用区间并采集收入者数量、家庭规模、稳定性和可选资产/债务等级，缺失维度被记录且结果粒度降低或标记为探索性，不使用平均值填补，Quick 完成时计算 Profile Coverage 并记录为 Complete、Partial 或 Limited [[assessment-3](#assessment-3)] [[assessment-6](#assessment-6)] [[assessment-7](#assessment-7)]。

### assessment-14

给定访客在映射前查看并修改区间化答案，当验证检查画像检查页和提交给映射的载荷，测评验证应断言答案可查看和修改，Profile Coverage 在修改后重新计算，且标准化画像、覆盖度和缺失维度记录被提交给映射 [[assessment-8](#assessment-8)] [[assessment-9](#assessment-9)]。

### assessment-15

给定访客选择保存结果、请求删除，并在测评中遇到进度、校验和错误状态，当验证检查持久化、删除和交互行为，测评验证应断言保存前单独征求同意并说明保留期限，删除在期限内生效，界面以单一主动作、可见进度和即时状态反馈组织任务，错误状态提供下一步动作，并支持键盘操作和非文本内容的文本替代 [[assessment-10](#assessment-10)] [[assessment-11](#assessment-11)]。

### assessment-17

给定访客完成 Quick Profile，当验证检查题目、题目分组和标准化画像，测评验证应断言 Quick Profile 为 10–12 题并包含年龄带、宽泛地区、城乡、家庭规模、家庭结构、教育、就业、收入、稳定性和住房，生命周期、收入者数量和社会保障出现在 Deeper Profile，年龄带、地区或家庭结构缺失时计入画像缺失字段，且不以平均值填补 [[assessment-1](#assessment-1)] [[assessment-7](#assessment-7)] [[assessment-16](#assessment-16)] [[assessment-18](#assessment-18)]。

### assessment-22

给定访客只跳过年龄、地区、职业或家庭结构等 profile-only 字段，当验证比较该结果与全部填写的结果，测评验证应断言 mapping coverage、映射距离、候选排序和 Why this match 不因这些字段缺失而改变 [[assessment-19](#assessment-19)]。

### assessment-23

给定访客查看收入和收入补充问题，当验证检查题干、选项和 Deeper 流程，测评验证应断言收入为年度税前 USD 区间，且不再出现 tax_basis 或 income_period 问题 [[assessment-20](#assessment-20)]。

### assessment-24

给定访客分别跳过和拒绝披露同一问题，当验证检查回答状态、mapping coverage 和分析事件，测评验证应断言 Skip 不记录回答值、Prefer not to say 记录独立 declined 状态、两者都不参与距离计算，并分别产生 question_skipped 与 question_declined 事件 [[assessment-21](#assessment-21)]。