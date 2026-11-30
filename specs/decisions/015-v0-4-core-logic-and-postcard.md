<!-- SPDX-License-Identifier: Apache-2.0 -->
<!-- SPDX-FileCopyrightText: 2026 SubLang International <https://sublang.ai> -->

# DR-015: v0.4 映射语义、真实性边界与明信片成品化

## 状态

已接受。

本 DR 对齐 [SAME LIFE Next Iteration PRD v0.4](../../SAME_LIFE_Next_Iteration_PRD_v0.4.md)；基线为 `main` 的 `d869e02`。

## 背景

- `core` 同时包含画像字段和实际映射输入，导致跳过年龄、地区、职业或家庭结构会被误认为映射维度缺失。
- 收入题已有“before taxes”题干，却仍出现 `tax_basis` 和 `income_period` 追问；收入区间也未明确年度口径。
- 当前所有来源和证据都是 synthetic fixture，不能支撑 Supported Fact 或 Reasoned Synthesis。
- 结果页同时展示 Similar/Different/Not comparable 与 Where life differs，信息重复。
- Skip 与 Prefer not to say 共用同一按钮，无法区分暂时跳过和明确拒绝披露。
- Postcard 仍是描述型页面：图片是渐变占位、选项显示在卡片外、导出缺图、分享无法还原用户选择。

## 决策

### 映射输入与画像字段分离

- 在统一字段注册处显式标记 `mapping_input`、`profile_only`、`conditional_context`。
- 当前映射输入只包括：`household_income`、`household_size`、`housing_burden`、`education`、`income_stability`。
- 画像缺失与映射缺失分开记录：`missingProfileFields` 与 `missingMappingDimensions`。
- 只有 `mapping_input` 缺失才影响 mapping coverage、距离、候选排序和 `Why this match`。
- 同一维度下 profile-only 字段缺失不得让该映射维度被判为缺失。

### 收入口径

- Basic 和 Deeper 的收入题统一为年度、税前 USD 区间。
- 删除 `tax_basis` 和 `income_period` 用户可见问题及其对 NormalizedProfile 的无效依赖。
- 不增加问卷题目。

### 真实性标签与公共资源

- 当前 synthetic SourceRecord/EvidenceItem 只能支撑 `Illustrative Detail`。
- 当前所有由合成来源支撑的 `Reasoned Synthesis` 降级为 `Illustrative Detail`。
- `Supported Fact` 和 `Reasoned Synthesis` 只允许在引入可追溯非合成来源后使用。
- PublicSupportItem 引用的 evidence ID 必须存在；制度存在或可能适用必须有非合成来源。
- 无真实来源的公共资源统一标记为 `illustrative_scenario`，不得表述为实际资格或实际享有。

### 结果页

- 结果页主要结构收敛为 Why this match、Where life differs、Explore this life。
- 相似、差异、不可比细节收纳到折叠的 Method and data limits，不与主区域重复。
- 继续显示 Exploratory match，不显示未校准置信度或百分比。

### Skip 与 Prefer not to say

- Skip 不记录回答值；Prefer not to say 记录独立的 declined 状态。
- 两种状态分别记录 `question_skipped` 与 `question_declined` 事件。
- 两者都不提供映射输入值；内部记录保留不同原因。
- 只在适合不披露的题目上提供 Prefer not to say。

### 明信片

- 明信片按横向 3:2 成品设计，正面为品牌、`SAME LIFE in China`、`Different lives. A shared country.` 和角色主图。
- 背面为角色标题、中文名、简介、用户选择的模块和 Exploratory/illustrative 说明。
- 可选模块限定为 Work & Income、Home & Housing、Family & Care、Public Support；内容必须来自角色现有字段。
- 编辑预览、分享页和 PNG 导出共享同一 `PostcardConfig`/模板。
- 分享链接只包含角色 ID、版本和模块 ID，不含原始答案或隐私信息。
- 下载默认 PNG，包含图片、文字、装饰和所选模块，与最终预览一致。
- 不建设多模板编辑器、拖拽或字体选择器。

### 角色内容

- 只完善三个现有角色，不增加角色。
- 角色页按专题阅读组织，减少资料库式堆叠和重复；Life Story 归并为 Home & Family、Work & Money、Where They Live & Work、Everyday Life、Hopes & Choices。
- 故事应达到约 450–650 英文词，明确区分可支持判断与虚构综合人物细节。
- 不虚构地址、企业、精确通勤、收入或参保状态。

### 首页

- 保持 DR-014 的居中式首屏；本阶段只同步文档，不再次改版。

### 非目标

- 不新增角色或问卷题量。
- 不建设 crawler、复杂 CMS、证据图谱、地图或福利百科。
- 不引入未校准置信度、百分比或全国排名。
- 不开发社区、多模板编辑器或无关重构。

## 影响

- assessment、mapping、content-model、postcard、atlas 规约需要更新。
- NormalizedProfile、MappingResult、PostcardConfig 和分享路由需要调整。
- 当前合成内容标签、公共支持状态和来源展示需要修正。
- 新增 v0.4 验证矩阵、PNG 明信片截图和分享页证据。