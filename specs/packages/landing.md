<!-- SPDX-License-Identifier: Apache-2.0 -->
<!-- SPDX-FileCopyrightText: 2026 SubLang International <https://sublang.ai> -->

# landing: 首页与入口

## 意图

本规约包使首次访客能够理解产品价值、结果边界和下一步行动，并进入测评或 Atlas。
它负责首页内容、样例标注、边界说明、隐私与方法入口和主 CTA，不负责测评流程、匹配计算或角色内容生产。
它仅适用于当前项目。

## 外部行为

### landing-1

当访客加载首页，首页应展示大标题 `Your life, seen from another side.`、一句价值表达、隐私承诺、方法入口和 1 个主 CTA。

### landing-2

当访客激活主 CTA，系统应开始 Quick Profile [[assessment-1](assessment.md#assessment-1)]。

### landing-3

当访客选择浏览 Atlas，系统应打开公开目录 [[atlas-1](atlas.md#atlas-1)]。

### landing-4

当首页展示样板结果，页面应将其标记为例示，说明当前结果为原型演示数据，并不将其呈现为访客的结果。

### landing-5

当首页说明产品边界，页面应说明结果是人口层面比较而非移居预测，且不宣称中国生活更便宜或更好。

### landing-6

当首页提供隐私和方法入口，页面应链接到免注册和会话计算说明 [[privacy-1](privacy.md#privacy-1)]、保存同意说明 [[privacy-2](privacy.md#privacy-2)]，以及模型卡和数据来源 [[mapping-11](mapping.md#mapping-11)]。

### landing-7

当首页呈现首屏和操作，页面应只突出一个主 CTA [[interaction-1](interaction.md#interaction-1)]，并使用户无需阅读说明即可进入测评或 Atlas [[interaction-2](interaction.md#interaction-2)]，支持键盘操作和非文本内容的文本替代 [[interaction-5](interaction.md#interaction-5)]。

### landing-11

当访客加载首页，首页首屏应以居中的大标题 `Your life, seen from another side.`、一句价值表达和入口组织，只保留主入口、Atlas 次入口和必要的隐私/原型说明，不得包含主视觉配图、How it works、重复 CTA、重复领域卡片或顶部重复入口。

## 验证

### landing-8

给定首次访客加载首页，当验证检查首屏内容，首页验证应断言大标题、价值表达、隐私承诺、方法入口和 1 个主 CTA 可见，首页不展示主视觉配图或样板结果，边界说明区分人口层面比较与移居预测，且没有中国生活更便宜或更好的宣称 [[landing-1](#landing-1)] [[landing-4](#landing-4)] [[landing-5](#landing-5)] [[landing-11](#landing-11)]。

### landing-9

给定访客激活主 CTA、选择浏览 Atlas 或打开隐私与方法入口，当验证检查导航和链接目标，首页验证应断言主 CTA 开始 Quick Profile，浏览入口打开公开目录，隐私与方法入口分别指向免注册和会话计算说明、保存同意说明、模型卡和数据来源 [[landing-2](#landing-2)] [[landing-3](#landing-3)] [[landing-6](#landing-6)]。

### landing-10

给定访客使用键盘和辅助技术浏览首页，当验证检查首屏交互，首页验证应断言页面只有一个视觉主 CTA，访客无需阅读操作说明即可进入测评或 Atlas，且支持键盘操作和非文本内容的文本替代 [[landing-7](#landing-7)]。

### landing-12

给定首次访客加载首页和顶部导航，当验证检查首屏内容，首页验证应断言大标题、价值表达和入口居中排列，页面只保留主入口、Atlas 次入口和必要说明，不存在主视觉配图、How it works、重复 CTA、重复领域卡片或顶部重复入口，Atlas 仍可从首页进入 [[landing-3](#landing-3)] [[landing-7](#landing-7)] [[landing-11](#landing-11)]。