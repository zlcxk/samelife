<!-- SPDX-License-Identifier: Apache-2.0 -->
<!-- SPDX-FileCopyrightText: 2026 SubLang International <https://sublang.ai> -->

# DR-011: 试点角色库与编辑真实性标签

## 状态

已接受。

本 DR 对齐 [Core Experience & Social Mapping PRD v0.2](../../SAME_LIFE_Core_Experience_Social_Mapping_PRD_v0.2.md) 的 Phase B；本轮按产品要求不阻塞于信息和图片授权。

## 背景

- 当前 Atlas 只有一个合成的工厂角色，无法验证“不同社会经济处境的中国角色”是否可浏览、可区分、可映射。
- PRD v0.2 要求先证明少量高质量角色，而不是先扩大角色数量。
- 角色必须区分 supported fact、reasoned synthesis 和 illustrative detail，并包含最后编辑日期。
- 本轮不进行真实访谈、真实统计核验或图片生产授权；因此内容只能作为明确标记的合成/示意样板，不能冒充真实研究成果。
- 不阻塞于信息和图片授权不等于可以把未核验内容标记为真实事实或生产授权。

## 决策

### 试点角色库

本轮建立 3 个完整、明确标记的合成试点角色，覆盖不同的社会经济处境：

| 角色 | 领域 | 处境 |
| --- | --- | --- |
| Factory Shift Worker Household | Industrial & Skilled Labor | 珠三角工业园的轮班工人家庭 |
| County Service Worker | Service & Care Work | 内陆县域的商店、清洁与照护从业者 |
| Rural Commuting Household | Rural & Agricultural Life | 内陆农业县的多代通勤家庭 |

每个角色应包含完整定义、Life Profile、Life Story、2 个差异明确的 Composite Persona、6 张 Life Card、证据项、4 张示意图片和最后编辑日期。

### 编辑真实性标签

每个 Life Card 和 Evidence Item 应带有一个内部标签：

- `supported_fact`：有可信研究或数据支持的主张。
- `reasoned_synthesis`：综合多项证据的谨慎解释。
- `illustrative_detail`：为使故事具体而使用的虚构或综合细节。

用户界面应显示这些标签，但不得用标签数量替代事实核验。合成内容仍须明确标记为非真实研究证据。

### 图片与授权

- 本轮图片为 Unsplash 原型占位素材，未完成生产授权核验。
- 图片只用于受控研究原型，不得作为生产发布素材。
- 媒体记录保留来源、作者、许可、使用范围和到期时间字段，占位字段必须明确为 prototype-only。
- 用户要求本轮不阻塞于图片授权；该指示不改变生产发布前的授权要求。

### 角色与映射

- 3 个角色均应作为 Published 出现在 Atlas。
- 映射候选应链接到对应已发布角色；没有内容证据的角色不得发布。
- 角色内容为合成样板，不得据此宣称真实统计代表性。

### 非目标

- 不建立 6–8 个真实研究角色。
- 不建设 crawler、复杂证据图、完整 CMS 或自动发布流程。
- 不伪造真实采访、直接引语、精确工资或人口统计结论。
- 不把合成角色标记为真实研究成果。

## 影响

- Archetype 增加 `updatedAt`；Life Card 和 Evidence Item 增加 editorial label。
- Atlas 从 1 个角色扩展到 3 个角色，映射候选均可链接到已发布角色。
- 内容模型和 Atlas 验证需要覆盖 3 个角色与真实性标签。
- 真实角色研究、图片授权和用户测试仍在后续阶段执行。