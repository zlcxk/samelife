<!-- SPDX-License-Identifier: Apache-2.0 -->
<!-- SPDX-FileCopyrightText: 2026 SubLang International <https://sublang.ai> -->

# DR-006: 中国生活图集与内容模型

## 状态

已接受

## 背景

- 用户需要的不只是一个角色名称，而是工作、住房、经济、家庭、文化和挑战等多维生活解释。
- 社会群体内容容易滑向刻板印象、贫困奇观或单一人物代表群体。
- 综合人物是虚构的，但不能被误认为真实受访者；心理状态和人生期待不能从收入或职业推断。
- 本 DR 规定 Atlas 结构、角色内容分层、综合人物规则、叙事边界和内容验收基线。

## 决策

### Atlas 结构

China Life Atlas 应是公开的中国社会生活探索目录，测评用户从匹配结果进入，非测评用户也能直接探索。

顶层领域应作为浏览导航，而不是互斥人口类别。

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

同一个人群可同时带有职业、家庭、经济、地区和人生阶段标签。

### 内容分层

每个角色应包含 Life Profile 和 Life Story 两层内容。

Life Profile 是客观群体档案，至少覆盖定义与纳入/排除条件、人群规模与统计口径、年龄/教育/家庭结构、职业/行业/劳动关系/稳定性、收入分布与构成、资产/负债/缓冲、住房与负担、消费、保障与公共服务、地理分布与地区变体、社会流动与生命周期差异、数据限制。

Life Story 是真实生活解释，章节包括 A Life at a Glance、Where Home Is、Work & Survival、Money & Reality、A Day in Their Life、Family & Relationships、Mind, Culture & Free Time、Hopes, Choices & Challenges、Unexpected Details、Regional Variations。

精神状态、心理感受和人生期待不得从收入或职业标签推断。

缺少访谈、调查或可靠研究支持时，应标记资料有限，而不是补写合理猜测。

### MVP 内容基线

MVP 应发布 3–4 个经过验证、证据充分、具有内容差异的角色，而不是以角色数量为目标。

每个首发角色至少包含清楚的群体定义和边界、核心指标及数据来源、2 个差异明确的 Composite Persona、1 篇完整生活故事、约 6 张经过审核的生活细节卡、工作/住房/经济/家庭/文化休闲等维度内容、至少一个数据支持的区域差异或明确说明其不可获得、事实-证据矩阵、素材版权记录和英文编辑记录。

角色数量不是上线 KPI；证据不足的角色不发布。

### Composite Persona

每个人物应明确标记为 Composite Persona 或 Illustrative Profile，并使用虚拟名称。

人物应体现真实群体内部差异，例如年龄阶段、家庭结构、就业关系、住房和地区，但不得为凑数机械组合特征。

每个人物应包含背景、工作、收入或经济、住房、家庭、日常、文化休闲、期待和挑战。

每个重要事实应关联 Evidence Item。

人物不得伪造真实采访、直接引语、精确工资或独特事件。

图片应明确为授权真实场景素材或 AI 示意图。

人物用于解释群体内部差异，不是用户的第二层精确匹配对象。

### 叙事边界

内容应区分统计事实、研究发现、真实案例和综合场景。

不得用单一人物代表整个群体。

应同时呈现优势、限制、差异和群体内部多样性。

应解释中国特有制度和概念，避免把美国制度直接套用。

### 命名与伦理

英文主名应采用中性、易理解、不贬低的表达；中文副名用于解释，不使用污名化标签。

不得将社会群体称为"低等""失败者"等等级化名称。

不得把贫困、无家可归或劳动者生活做成猎奇视觉。

高影响社会处境内容应执行双人复核。

## 影响

- 角色内容的深度由证据、用户阅读反馈和维护成本决定，不机械追求所有角色同等篇幅。
- 没有证据链的角色即使符合 Atlas 领域，也不进入发布范围。
- 综合人物和故事编辑必须以证据矩阵为约束，不能以叙事流畅度替代事实核验。
- 角色页、Atlas 卡片和分享卡的角色名称与摘要受本 DR 的命名和叙事边界约束。