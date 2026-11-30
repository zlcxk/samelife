<!-- SPDX-License-Identifier: Apache-2.0 -->
<!-- SPDX-FileCopyrightText: 2026 SubLang International <https://sublang.ai> -->

# atlas: 中国生活图集

## 意图

本规约包使任何访客能够浏览和阅读已发布的中国社会群体档案与生活故事，并理解证据来源和内容边界。
它负责公开目录、角色页、人物标记、事实来源展示、内容类型区分、公开元数据和页面可访问性，不负责内容生产审核、映射计算或明信片生成。
它仅适用于当前项目。

## 外部行为

### atlas-1

当访客打开 Atlas，Atlas 应显示以下顶层领域导航，允许按关键词搜索，并按职业、家庭、地域、经济和人生阶段筛选，展示角色卡，不得按社会阶层排序：

| 顶层领域 | 用途 |
| --- | --- |
| Rural & Agricultural Life | 乡村与农业生活 |
| Migrant & Mobile Life | 流动与迁移生活 |
| Industrial & Skilled Labor | 工业与技能劳动 |
| Platform & Gig Economy | 平台与零工经济 |
| Service & Care Work | 服务与照护工作 |
| County & Community Life | 县域与社区生活 |
| Salaried & Professional Life | 受薪与专业生活 |
| Business & Self-Employment | 经营与自雇 |
| Youth & Education | 青年与教育 |
| Retirement & Vulnerable Living | 退休与脆弱处境 |

### atlas-2

当访客打开已发布角色页，页面应展示 Life Profile 的必需字段 [[content-model-1](content-model.md#content-model-1)] 和 Life Story 的必需章节 [[content-model-2](content-model.md#content-model-2)]，并按解释力优先渐进展开长内容。

### atlas-3

当角色页展示内容，页面应只展示状态为 Published 且带版本号的内容 [[content-studio-5](content-studio.md#content-studio-5)]。

### atlas-4

当角色或内容缺少证据或尚未发布，页面不得展示占位事实，也不得将该角色列为已发布。

### atlas-5

当页面展示 Composite Persona，页面应明确标记其为 Composite Persona 或 Illustrative Profile，使用虚拟名称，并且不将其呈现为真实受访者 [[content-model-4](content-model.md#content-model-4)]。

### atlas-6

当页面展示统计事实、研究发现、真实案例或综合场景，页面应区分这四类内容 [[content-model-7](content-model.md#content-model-7)]。

### atlas-7

当页面展示关键事实，页面应显示其来源、参考年份和地域。

### atlas-8

当公开角色页被搜索引擎或社交平台访问，页面应提供可索引的标题和描述、Open Graph 元数据、图片替代文本和图片版权说明 [[content-model-11](content-model.md#content-model-11)]。

### atlas-9

当访客打开公开角色页或分享链接，页面应只展示已发布内容 [[privacy-7](privacy.md#privacy-7)]，并且不包含原始测评答案或可识别个人标识 [[privacy-10](privacy.md#privacy-10)]。

### atlas-10

当角色页和目录呈现导航、内容与状态，页面应只突出一个主动作 [[interaction-1](interaction.md#interaction-1)]，通过布局、控件和即时反馈表达状态 [[interaction-3](interaction.md#interaction-3)]，并支持键盘操作和非文本内容的文本替代 [[interaction-5](interaction.md#interaction-5)]。

### atlas-15

当角色页展示地理画像和公共支持，页面应显示居住地、工作地、通勤关系以及公共支持项目的状态、资格条件和限制；字段缺失时使用安全降级，不生成虚假地址或政策资格。

### atlas-17

当角色页展示 Life Story，页面应将故事字段归并为 Home & Family、Work & Money、Where They Live & Work、Everyday Life 和 Hopes & Choices，并减少与 Life details 的重复；Group profile 应作为折叠补充资料。

## 验证

### atlas-11

给定访客打开 Atlas 并使用搜索和筛选，当验证检查目录和排序，Atlas 验证应断言顶层领域作为导航出现，关键词搜索生效，职业、家庭、地域、经济和人生阶段筛选生效，角色卡展示短定义和内容范围，且不存在社会阶层排序 [[atlas-1](#atlas-1)]。

### atlas-12

给定访客打开已发布角色页，当验证检查内容、人物和事实展示，Atlas 验证应断言 Life Profile 和 Life Story 可阅读并渐进展开，只展示 Published 且带版本号的内容，无证据角色不出现占位事实，Composite Persona 有明确标记和虚拟名称且不被呈现为真实受访者，四类内容可区分，关键事实显示来源、参考年份和地域 [[atlas-2](#atlas-2)] [[atlas-3](#atlas-3)] [[atlas-4](#atlas-4)] [[atlas-5](#atlas-5)] [[atlas-6](#atlas-6)] [[atlas-7](#atlas-7)]。

### atlas-13

给定搜索引擎和社交平台抓取公开角色页，且访客通过分享链接进入，当验证检查公开元数据和页面字段，Atlas 验证应断言页面有可索引标题和描述、Open Graph 元数据、图片替代文本和版权说明，且页面不含原始测评答案或可识别个人标识 [[atlas-8](#atlas-8)] [[atlas-9](#atlas-9)]。

### atlas-14

给定访客使用键盘和辅助技术浏览目录与角色页，当验证检查交互和可访问性，Atlas 验证应断言页面只有一个视觉主操作，状态由布局、控件和即时反馈表达，焦点顺序逻辑且非文本内容有文本替代 [[atlas-10](#atlas-10)]。

### atlas-16

给定角色页包含地理画像和公共支持，当验证检查这些区块，Atlas 验证应断言居住地、工作地、通勤关系和公共支持状态可见，公共支持带有资格/限制说明，字段缺失时页面不渲染虚假地址、企业或资格结论 [[atlas-15](#atlas-15)]。

### atlas-18

给定角色页展示 Life Story，当验证检查叙事分组、重复内容和折叠资料，Atlas 验证应断言五个叙事章节可见，Life details 不与主故事重复同一信息，Group profile 作为折叠补充出现 [[atlas-17](#atlas-17)]。