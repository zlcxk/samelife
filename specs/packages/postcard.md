<!-- SPDX-License-Identifier: Apache-2.0 -->
<!-- SPDX-FileCopyrightText: 2026 SubLang International <https://sublang.ai> -->

# postcard: 生活明信片与分享

## 意图

本规约包使用户能够把映射结果生成一张可保存、可分享、尊重人物和隐私的生活明信片。
它负责正反面成品、角色内容模块、实时预览、PNG 导出、分享链接与分享页还原，不负责匹配计算、内容生产审核或公开角色页。
它仅适用于当前项目。

## 外部行为

### postcard-1

给定一个映射结果 [[mapping-4](mapping.md#mapping-4)]，明信片应使用横向 3:2 成品布局：正面显示 SAME LIFE 品牌、`CHINA`、`SAME LIFE in China`、`Different lives. A shared country.` 和角色主图，背面显示角色标题、中文名、简介、用户选择的角色内容模块、Exploratory/illustrative 说明和品牌落款。

### postcard-2

当明信片提供内容模块，模块应限定为 Work & Income、Home & Housing、Family & Care 和 Public Support，内容应从当前角色的 `lifeProfile`、`geographicContext`、`lifeStory` 和 `publicSupport` 读取，并将 Work、Home、Family 作为有内容时的默认选中模块，Public Support 默认不选中。

### postcard-3

当用户勾选或取消内容模块，背面预览应即时更新；正文只保留角色标题、简介、选中模块和真实性说明，不在预览外重复显示一组模块内容。

### postcard-4

当系统生成分享链接，链接应包含角色 ID、内容版本和已选模块 ID，排除原始答案和可识别个人标识 [[privacy-7](privacy.md#privacy-7)]]，分享页应使用同一明信片模板还原有效模块并忽略未知模块。

### postcard-5

当明信片展示角色内容，明信片应使用角色群体层面的 Work、Housing、Family 和 Public Support 内容，不使用用户个人收入、资产、债务、家庭身份或原始答案。

### postcard-6

当明信片渲染角色图片和内容，明信片应使用该角色已发布的内容版本 [[content-studio-5](content-studio.md#content-studio-5)]]，并记录图片来源、作者、许可、使用范围、到期时间和准确 alt 文本 [[content-model-11](content-model.md#content-model-11)]]。

### postcard-7

当用户下载明信片，系统应导出正面和背面 PNG；PNG 应包含完整背景、角色图片、文字、装饰和用户所选模块，保持 3:2 比例，并与最终预览一致；导出失败应显示真实错误而不是提前显示成功。

### postcard-8

当用户分享明信片，系统应保留公开分享确认；系统分享不可用时，应回退为复制分享链接，且不自动替用户向社交平台发布 [[privacy-8](privacy.md#privacy-8)]]。

### postcard-9

当明信片呈现编辑、预览和分享操作，页面应在桌面展示正反面预览与选择区、在移动端先预览后选择，避免横向溢出；每个模块应有可访问名称的 checkbox，页面应只突出一个主动作并支持键盘操作 [[interaction-1](interaction.md#interaction-1)] [[interaction-3](interaction.md#interaction-3)] [[interaction-5](interaction.md#interaction-5)]。

## 验证

### postcard-10

给定一次映射结果，当用户生成明信片并检查正反面，明信片验证应断言正面包含品牌、CHINA、固定标题、副标题和角色图片，背面包含角色标题、中文名、简介、默认模块和 Exploratory/illustrative 说明 [[postcard-1](#postcard-1)] [[postcard-2](#postcard-2)]。

### postcard-11

给定用户勾选和取消模块，当验证检查背面预览和模块内容，明信片验证应断言预览即时变化，内容来自当前角色字段，未选模块不显示，且预览外不存在重复模块说明 [[postcard-2](#postcard-2)] [[postcard-3](#postcard-3)] [[postcard-5](#postcard-5)]。

### postcard-12

给定用户下载正面和背面，当验证检查 PNG 内容和失败状态，明信片验证应断言 PNG 包含角色图片、文字、装饰和所选模块，保持 3:2 比例并与预览一致，失败时显示错误 [[postcard-7](#postcard-7)]。

### postcard-13

给定用户生成分享链接并打开分享页，当验证检查 URL、模块还原和分享模板，明信片验证应断言链接只包含角色 ID、版本和模块 ID，有效模块被还原，未知模块被忽略，分享页无编辑控件且与预览使用同一模板 [[postcard-4](#postcard-4)] [[postcard-6](#postcard-6)]。

### postcard-14

给定用户公开分享和系统分享不可用，当验证检查确认步骤、回退和隐私，明信片验证应断言分享前有最终效果确认，系统分享不可用时复制链接，不自动发布，且链接和页面不含原始答案或可识别个人标识 [[postcard-8](#postcard-8)]。

### postcard-15

给定用户使用键盘、移动端或辅助技术操作明信片，当验证检查布局、控件和图片替代文本，明信片验证应断言正反面在桌面和移动端无横向溢出或截断，模块 checkbox 有可访问名称，页面一个视觉主操作，图片 alt 准确，且正反面均可见 [[postcard-9](#postcard-9)]。