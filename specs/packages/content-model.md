<!-- SPDX-License-Identifier: Apache-2.0 -->
<!-- SPDX-FileCopyrightText: 2026 SubLang International <https://sublang.ai> -->

# content-model: 角色内容模型

## 意图

本规约包定义角色内容的结构、证据边界、标记、命名和伦理要求。
它负责 Life Profile、Life Story、Composite Persona、内容类型、命名、代表性、双人复核和媒体记录，不负责内容工作流、状态机、公开页面渲染或映射计算。
它仅适用于当前项目。

## 外部行为

### content-model-1

给定一个角色，Life Profile 应覆盖以下字段：

| 字段 | 内容 |
| --- | --- |
| 定义 | 群体定义、纳入和排除条件 |
| 规模 | 人群规模与统计口径 |
| 人口 | 年龄、教育、家庭结构（数据允许时） |
| 工作 | 职业、行业、劳动关系和就业稳定性 |
| 收入 | 收入分布及收入构成 |
| 资产 | 资产、负债和家庭财务缓冲（有数据时） |
| 住房 | 住房、租赁、宿舍和住房负担 |
| 消费 | 食品、交通、教育、医疗等消费 |
| 保障 | 医保、养老、就业福利和公共服务 |
| 地理 | 地理分布和地区变体 |
| 流动 | 社会流动和生命周期差异 |
| 限制 | 数据限制 |

### content-model-2

给定一个角色，Life Story 应包含以下章节：

- A Life at a Glance；
- Where Home Is；
- Work & Survival；
- Money & Reality；
- A Day in Their Life；
- Family & Relationships；
- Mind, Culture & Free Time；
- Hopes, Choices & Challenges；
- Unexpected Details；
- Regional Variations。

### content-model-3

给定一个 Composite Persona，人物应包含背景、工作、收入或经济、住房、家庭、日常、文化休闲、期待和挑战。

### content-model-4

当创建或展示 Composite Persona，内容应明确标记其为 Composite Persona 或 Illustrative Profile，使用虚拟名称，并且不将其呈现为真实受访者。

### content-model-5

当描述人物经历，内容不得伪造真实采访、直接引语、精确工资或独特事件。

### content-model-6

当描述精神状态、心理感受或人生期待，内容应有访谈、调查或可靠研究支持；缺少证据时应标记资料有限。

### content-model-7

当陈述角色内容，内容应区分统计事实、研究发现、真实案例和综合场景。

### content-model-8

当为角色命名，内容应使用中性、易理解、不贬低的英文主名和用于解释的中文副名，不使用污名化或等级化标签。

### content-model-9

当呈现社会群体，内容应同时呈现优势、限制、差异和群体内部多样性，不以单一人物代表整个群体，并解释中国特有制度和概念。

### content-model-10

当内容涉及高影响社会处境，内容应经过独立第二人复核。

### content-model-11

当内容使用图片或媒体，内容应记录来源、作者、许可、使用范围和到期时间。

### content-model-12

当内容使用 AI 生成图或人物照片，内容应将 AI 生成图标记为示意图，并且不将未授权人物照片与虚拟 Persona 绑定。

### content-model-17

给定一个角色，角色记录应包含最后编辑日期，并且每个 Life Card 和 Evidence Item 应标记为 `supported_fact`、`reasoned_synthesis` 或 `illustrative_detail`。

### content-model-19

给定一个角色，角色应包含地理画像，覆盖居住地区域、住房类型、工作地区域、通勤方式和通勤影响；行政区字段缺失时不得用默认值填补，通勤时间必须标记来源或示意。

### content-model-21

当角色展示公共支持，每个项目应标记 `system_available`、`potentially_applicable` 或 `illustrative_scenario`，并说明资格因素、适用范围和限制；不得把可能适用写成实际享有。

### content-model-23

当内容引用来源，由 synthetic `SourceRecord` 或 `EvidenceItem` 支撑的内容应只标记为 `illustrative_detail`；`supported_fact` 和 `reasoned_synthesis` 应只引用可追溯的非合成来源。

### content-model-25

当角色展示公共支持，`system_available` 或 `potentially_applicable` 项目应引用已存在的非合成 evidence；合成来源或缺少真实来源的项目应标记为 `illustrative_scenario`，且每个 `evidenceId` 都应能解析。

## 验证

### content-model-13

给定一个已发布角色，当验证检查 Life Profile、Life Story 和 Composite Persona，内容模型验证应断言 Life Profile 覆盖规定字段，Life Story 包含规定章节，人物包含规定内容维度，且人物有 Composite Persona 或 Illustrative Profile 标记、虚拟名称且不被呈现为真实受访者 [[content-model-1](#content-model-1)] [[content-model-2](#content-model-2)] [[content-model-3](#content-model-3)] [[content-model-4](#content-model-4)]。

### content-model-14

给定角色内容包含人物经历、心理描述和事实陈述，当验证检查证据和内容类型，内容模型验证应断言不存在伪造采访、直接引语、精确工资或独特事件，心理状态和人生期待有访谈、调查或可靠研究支持或标记资料有限，且统计事实、研究发现、真实案例和综合场景可区分 [[content-model-5](#content-model-5)] [[content-model-6](#content-model-6)] [[content-model-7](#content-model-7)]。

### content-model-15

给定角色内容涉及命名、群体呈现和高影响社会处境，当验证检查命名、代表性和复核记录，内容模型验证应断言英文主名和中文副名中性且无污名化标签，内容呈现优势、限制、差异和内部多样性，不以单一人物代表群体并解释中国特有制度和概念，且高影响内容有独立第二人复核记录 [[content-model-8](#content-model-8)] [[content-model-9](#content-model-9)] [[content-model-10](#content-model-10)]。

### content-model-16

给定角色内容包含图片、AI 生成图或人物照片，当验证检查媒体记录和标记，内容模型验证应断言媒体来源、作者、许可、使用范围和到期时间已记录，AI 生成图标记为示意图，且未授权人物照片未与虚拟 Persona 绑定 [[content-model-11](#content-model-11)] [[content-model-12](#content-model-12)]。

### content-model-18

给定一个已发布角色，当验证检查角色记录、Life Cards 和 Evidence Items，内容模型验证应断言最后编辑日期非空，且每个 Life Card 和 Evidence Item 带有 supported fact、reasoned synthesis 或 illustrative detail 三类编辑标签之一 [[content-model-17](#content-model-17)]。

### content-model-20

给定一个角色包含地理画像，当验证检查居住、工作和通勤字段，内容模型验证应断言居住地区域、住房类型、工作地区域和通勤方式存在，行政区缺失时没有默认值填充，通勤时间带有来源或 `isIllustrative` 标记 [[content-model-19](#content-model-19)]。

### content-model-22

给定一个角色包含公共支持项目，当验证检查状态和文案，内容模型验证应断言每个项目使用 system available、potentially applicable 或 illustrative scenario 之一，并带有资格因素、适用范围或限制，且没有把可能适用写成实际享有 [[content-model-21](#content-model-21)]。

### content-model-24

给定角色内容引用合成来源，当验证检查 Evidence Item 和 Life Card 的编辑标签，内容模型验证应断言它们只使用 Illustrative Detail，且不存在由合成来源支撑的 Supported Fact 或 Reasoned Synthesis [[content-model-23](#content-model-23)]。

### content-model-26

给定角色展示公共支持项目，当验证检查状态、evidence 引用和来源类型，内容模型验证应断言每个 evidenceId 可解析，system available 或 potentially applicable 项目引用非合成来源，合成或无来源项目标记为 Illustrative Scenario，且没有把可能适用写成实际享有 [[content-model-25](#content-model-25)]。