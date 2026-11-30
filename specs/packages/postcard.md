<!-- SPDX-License-Identifier: Apache-2.0 -->
<!-- SPDX-FileCopyrightText: 2026 SubLang International <https://sublang.ai> -->

# postcard: 生活明信片与分享

## 意图

本规约包使用户能够从映射结果生成尊重人物、保护隐私、可主动分享的生活明信片。
它负责明信片内容、预览、字段控制、导出、分享链接和媒体标注，不负责匹配计算、内容生产审核或公开角色页。
它仅适用于当前项目。

## 外部行为

### postcard-1

给定一个映射结果 [[mapping-4](mapping.md#mapping-4)]，明信片生成器应提供 1–2 个模板，并按下表生成正面和背面内容：

| 位置 | 内容 |
| --- | --- |
| 正面 | SAME LIFE 品牌、Your China Life Type、英文角色名称与中文副名 [[content-model-8](content-model.md#content-model-8)]、代表性生活场景图、一句有共鸣的生活摘要、United States → China、人口层面比较说明 |
| 背面或详情 | 3 个角色特征、1 个有证据支持的新奇事实、角色故事入口、数据年份或来源入口 |

### postcard-2

当用户预览明信片，预览应显示最终可见字段，并允许用户在分享前隐藏或修改这些字段。

### postcard-3

当用户准备分享，明信片应默认隐藏收入、资产、债务、家庭成员身份和原始答案。

### postcard-4

当用户导出或分享明信片，系统应支持高分辨率图片下载、复制链接，以及在浏览器支持时由用户主动触发系统分享。

### postcard-5

当系统生成明信片分享链接，链接和公开页面应排除原始答案和可识别个人标识 [[privacy-7](privacy.md#privacy-7)]，并且不自动替用户向社交平台发布 [[privacy-8](privacy.md#privacy-8)]。

### postcard-6

当用户从明信片进入角色故事，链接应指向该角色的已发布公开档案页 [[atlas-2](atlas.md#atlas-2)]。

### postcard-7

当明信片引用角色内容，明信片应使用该角色已发布的内容版本 [[content-studio-5](content-studio.md#content-studio-5)]。

### postcard-8

当明信片展示图片，系统应记录图片来源、作者、许可、使用范围和到期时间 [[content-model-11](content-model.md#content-model-11)]，并将 AI 生成图标记为示意图，且不将未授权人物照片与虚拟 Persona 绑定 [[content-model-12](content-model.md#content-model-12)]。

### postcard-9

当明信片呈现预览、字段控制和分享操作，页面应只突出一个主动作 [[interaction-1](interaction.md#interaction-1)]，使用户无需阅读说明即可完成分享 [[interaction-2](interaction.md#interaction-2)]，并以布局、控件和即时反馈表达状态 [[interaction-3](interaction.md#interaction-3)]，支持键盘操作和非文本内容的文本替代 [[interaction-5](interaction.md#interaction-5)]，并在公开分享前显示最终卡片效果并要求明确确认 [[interaction-6](interaction.md#interaction-6)]。

### postcard-10

当明信片呈现分享视觉，视觉重点应是生活场景和一句故事，不显示收入档位或社会阶层标签。

## 验证

### postcard-11

给定一次映射结果，当用户生成明信片并检查正反面内容，明信片验证应断言系统提供 1–2 个模板，正面和背面字段符合规定，且角色内容取自该角色已发布的内容版本 [[postcard-1](#postcard-1)] [[postcard-7](#postcard-7)]。

### postcard-12

给定用户预览并调整可见字段后分享明信片，当验证检查预览、默认字段和生成链接，明信片验证应断言预览显示最终字段，用户可隐藏或修改字段，收入、资产、债务、家庭成员身份和原始答案默认隐藏，链接和公开页面不含原始答案或可识别个人标识，且系统不自动发布 [[postcard-2](#postcard-2)] [[postcard-3](#postcard-3)] [[postcard-5](#postcard-5)]。

### postcard-13

给定用户下载、复制链接或触发系统分享，当验证检查导出和故事入口，明信片验证应断言高分辨率图片可下载、链接可复制、支持时系统分享可用，且故事链接指向已发布角色页 [[postcard-4](#postcard-4)] [[postcard-6](#postcard-6)]。

### postcard-14

给定明信片包含场景图和交互控件，当验证检查媒体记录和页面交互，明信片验证应断言图片来源、作者、许可、范围和到期时间已记录，AI 图标记为示意图，未授权人物照片未与虚拟 Persona 绑定，页面只有一个视觉主操作并以控件和即时反馈表达状态，支持键盘操作和非文本内容的文本替代，公开分享前显示最终卡片效果并要求明确确认 [[postcard-8](#postcard-8)] [[postcard-9](#postcard-9)]。

### postcard-15

给定用户查看分享卡视觉，当验证检查卡片主视觉和字段，明信片验证应断言视觉重点是生活场景和一句故事，且不显示收入档位或社会阶层标签 [[postcard-10](#postcard-10)]。