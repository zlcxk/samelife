<!-- SPDX-License-Identifier: Apache-2.0 -->
<!-- SPDX-FileCopyrightText: 2026 SubLang International <https://sublang.ai> -->

# DR-007: 内容生产、审核与轻量后台

## 状态

已接受

## 背景

- 高质量角色内容需要来源发现、数据核验、人物与故事编辑、英文本地化和独立复核。
- AI 可以加速研究和起草，但不能对事实、叙事、文化解释和发布负责。
- 自动抓取后自动发布、AI 自行将内容设为 Verified，都会破坏信任和证据链。
- 内容生产成本和维护成本必须被实测，否则无法判断产品是否可持续。
- 本 DR 规定内容工作流、状态机、人工职责、轻量后台范围和成本记录要求。

## 决策

### 人工责任

人类必须确认核心数据、生活细节、人物叙事、文化解释和发布版本。

AI 只能创建候选来源、提取草稿和内容草稿；AI 不能将未核实内容设为 Verified，也不能批准或发布内容。

### 工作流

内容生产应遵循：Research Task → Source Candidate → Human Source Review → Data Extraction Draft → Human Fact Verification → AI Content Draft → Human Editorial Review → Approval → Publish。

AI 草稿的每个事实性主张应关联来源，或明确标记"无证据待核实"。

### 内容状态

内容状态应为 `Idea → Researching → Source Review → Extracted Draft → Fact Verification → Verified → Editorial Review → Approved → Published`。

辅助状态应为 `Rejected`、`Needs Update`、`Stale`、`Withdrawn`。

Verified 必须具备人工核验记录。

Approved 必须有审核人。

Published 必须有发布人和版本号。

已发布内容不能静默覆盖。

### 轻量后台

MVP 后台至少应提供 Source Registry、Evidence / Fact Manager、Archetype Manager、Persona / Story Editor、Review Workflow、Version & Audit、Dependency Register 和 Feedback Queue。

Source Registry 应记录来源、许可、时间、适用范围和访问条件。

Evidence / Fact Manager 应记录事实原子、指标、年份、地域和来源。

Dependency Register 应记录来源或指标被哪些角色和故事引用。

Feedback Queue 应接收用户纠错和内容反馈，并进入研究或编辑队列。

MVP 不建设自动网页大规模抓取、复杂 AI Agent、自动影响分析可视化、全自动数据清洗和定时自动发布。

### 角色分工

早期可由一人兼任 Researcher、Editor、Reviewer 和 Publisher，但高影响内容需要独立第二人复核。

Researcher 负责来源和数据研究。

Editor 负责故事、英文表达和文化解释。

Reviewer 负责事实、版权和敏感内容审查。

Publisher 负责批准发布、下线和回滚。

### 更新与影响分析

MVP 先以依赖关系表和人工任务实现来源更新影响分析。

来源更新时，应找到引用该来源的事实、指标、角色和故事，并创建待复核任务。

没有可靠 API 或稳定数据格式的来源，不承诺完全自动抓取。

### 成本记录

Phase 0.5 应记录一个样板角色从零到上线的实际成本，并拆分来源发现与许可确认、数据下载与核验、角色定义与指标整理、生活细节研究、综合人物与故事编辑、英文母语编辑或本地化、图片检索/授权/生成、独立复核和季度维护。

MVP 阶段应按实际工时和现金支出形成每个角色的一次性生产成本和每季度维护成本。

在没有实测前，不得承诺固定人力成本或全自动更新能力。

### 质量硬门槛

未经人工批准的 AI 内容公开数量应为 0。

无来源的公开关键事实数量应为 0。

无授权图片公开使用数量应为 0。

原始问卷答案出现在分享 URL 的数量应为 0。

虚构采访或虚构直接引语应为 0。

过期核心指标未标记数量应为 0。

结果版本缺失数量应为 0。

## 影响

- 内容生产能力和成本成为与数据可行性并列的放行条件。
- 轻量后台是证据与审计工具，不是自动化发布流水线。
- AI 供应商的数据使用、留存和训练条款必须在上线前审核，并与隐私决策一致。
- 已发布内容的更新、下线和回滚必须留下版本与审核记录。