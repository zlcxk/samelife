<!-- SPDX-License-Identifier: Apache-2.0 -->
<!-- SPDX-FileCopyrightText: 2026 SubLang International <https://sublang.ai> -->

# content-studio: 内容生产与审核

## 意图

本规约包使研究、编辑和审核人员能够以可追溯的证据链生产、审核、发布和维护角色内容。
它负责来源、事实、证据、角色、人物、故事、状态、版本、依赖、反馈和成本记录，不负责公开页面的浏览体验或映射计算。
它仅适用于当前项目。

## 外部行为

### content-studio-1

当研究人员登记来源，内容工作室应记录来源、许可、时间、适用范围、访问条件、参考年份和最后核实日期。

### content-studio-2

当研究人员创建事实或指标，内容工作室应记录原子主张、指标、年份、地域和来源；无来源的主张应标记为未核实。

### content-studio-3

当编辑角色、人物或故事，内容工作室应要求每个重要事实性主张关联证据条目，或标记为未核实。

### content-studio-4

当内容在状态之间流转，内容工作室应只允许以下主状态顺序和辅助状态：

| 类型 | 状态 |
| --- | --- |
| 主状态 | `Idea → Researching → Source Review → Extracted Draft → Fact Verification → Verified → Editorial Review → Approved → Published` |
| 辅助状态 | `Rejected`、`Needs Update`、`Stale`、`Withdrawn` |

### content-studio-5

当内容推进到 Verified、Approved 或 Published，内容工作室应要求与该状态对应的人工记录：

| 状态 | 必需记录 |
| --- | --- |
| Verified | 人工核验记录 |
| Approved | 审核人 |
| Published | 发布人和版本号 |

### content-studio-6

当已发布内容被修改，内容工作室应创建新版本并保留旧版本，不得静默覆盖。

### content-studio-7

当来源或指标被角色、人物或故事引用，内容工作室应登记该依赖关系。

### content-studio-8

当已登记来源更新，内容工作室应为引用该来源的事实、指标、角色、人物和故事创建待复核任务。

### content-studio-9

当用户提交内容纠错，内容工作室应将该反馈排入研究或编辑复核队列，且不直接改变算法或已发布内容。

### content-studio-10

当 AI 创建候选来源、提取草稿或内容草稿，内容工作室不得允许 AI 设置 Verified、Approved 或 Published 状态。

### content-studio-11

当样板角色从零到上线完成，内容工作室应记录来源发现与许可确认、数据下载与核验、角色定义与指标整理、生活细节研究、综合人物与故事编辑、英文母语编辑或本地化、图片检索/授权/生成、独立复核和季度维护的实际工时与现金成本。

### content-studio-12

当内容工作室保存用户反馈，它应按隐私契约在保留期限内删除反馈中的个人数据 [[privacy-9](privacy.md#privacy-9)]。

### content-studio-13

当内容进入 Editorial Review，内容工作室应按内容模型检查并放行以下项目：

| 检查项 | 内容模型 |
| --- | --- |
| Life Profile、Life Story 和 Composite Persona 结构 | [[content-model-1](content-model.md#content-model-1)] [[content-model-2](content-model.md#content-model-2)] [[content-model-3](content-model.md#content-model-3)] |
| 人物标记、虚构边界和心理证据 | [[content-model-4](content-model.md#content-model-4)] [[content-model-5](content-model.md#content-model-5)] [[content-model-6](content-model.md#content-model-6)] |
| 内容类型标记 | [[content-model-7](content-model.md#content-model-7)] |
| 命名与群体呈现 | [[content-model-8](content-model.md#content-model-8)] [[content-model-9](content-model.md#content-model-9)] |
| 高影响内容独立复核 | [[content-model-10](content-model.md#content-model-10)] |
| 媒体记录与 AI 标记 | [[content-model-11](content-model.md#content-model-11)] [[content-model-12](content-model.md#content-model-12)] |

### content-studio-14

当内容从研究任务推进到发布，内容工作室应遵循 Research Task → Source Candidate → Human Source Review → Data Extraction Draft → Human Fact Verification → AI Content Draft → Human Editorial Review → Approval → Publish 的顺序。

### content-studio-15

当内容进入审核，内容工作室应记录 Researcher、Editor、Reviewer 和 Publisher 的职责。

## 验证

### content-studio-16

给定研究人员登记来源并创建事实、指标、角色、人物和故事，当验证检查来源登记、事实记录和证据关联，内容工作室验证应断言来源许可、时间、范围、参考年份和最后核实日期完整，事实含年份、地域和来源，且每个重要主张关联证据或标记为未核实 [[content-studio-1](#content-studio-1)] [[content-studio-2](#content-studio-2)] [[content-studio-3](#content-studio-3)]。

### content-studio-17

给定内容从草稿推进到发布并被修改，当验证检查状态流转、人工记录和版本历史，内容工作室验证应断言状态顺序和辅助状态受约束，Verified、Approved 和 Published 具备规定的人工记录，AI 不能设置这些状态，且新版本保留旧版本 [[content-studio-4](#content-studio-4)] [[content-studio-5](#content-studio-5)] [[content-studio-6](#content-studio-6)] [[content-studio-10](#content-studio-10)]。

### content-studio-18

给定来源被多个角色引用后发生更新，且用户提交内容纠错，当验证检查依赖登记、复核任务和反馈队列，内容工作室验证应断言依赖关系可追溯，更新会为所有依赖项创建待复核任务，反馈进入研究或编辑队列且不直接改变算法或已发布内容，反馈中的个人数据按保留期限删除 [[content-studio-7](#content-studio-7)] [[content-studio-8](#content-studio-8)] [[content-studio-9](#content-studio-9)] [[content-studio-12](#content-studio-12)]。

### content-studio-19

给定一个样板角色完成上线，当验证检查成本记录，内容工作室验证应断言各生产环节的实际工时与现金成本已记录，并可汇总为一次性生产成本和季度维护成本 [[content-studio-11](#content-studio-11)]。

### content-studio-20

给定内容进入 Editorial Review，当验证检查结构、标记、证据、命名、复核和媒体记录，内容工作室验证应断言 Life Profile、Life Story 和 Composite Persona 结构完整，人物标记和虚构边界正确，心理与期待有证据或标记资料有限，内容类型可区分，命名和群体呈现符合规范，高影响内容有独立第二人复核，媒体记录和 AI 标记完整 [[content-studio-13](#content-studio-13)]。

### content-studio-21

给定内容从研究任务推进到发布，当验证检查工作流顺序和阶段记录，内容工作室验证应断言 Research Task、Source Candidate、Human Source Review、Data Extraction Draft、Human Fact Verification、AI Content Draft、Human Editorial Review、Approval 和 Publish 按顺序出现，且 AI 草稿阶段不能跳过人工核验 [[content-studio-14](#content-studio-14)]。

### content-studio-22

给定内容进入审核，当验证检查角色记录，内容工作室验证应断言 Researcher、Editor、Reviewer 和 Publisher 的职责有记录 [[content-studio-15](#content-studio-15)]。