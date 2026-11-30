<!-- SPDX-License-Identifier: Apache-2.0 -->
<!-- SPDX-FileCopyrightText: 2026 SubLang International <https://sublang.ai> -->

# analytics: 漏斗、反馈与质量指标

## 意图

本规约包使产品团队能够衡量测评、阅读、明信片和推荐漏斗，以及理解、纠错和分享质量。
它负责漏斗事件、推荐归因、阅读信号、质量指标、反馈记录和向内容复核队列的转交，不负责用户画像计算、内容生产或分享卡片渲染。
它仅适用于当前项目。

## 外部行为

### analytics-1

当用户完成一个已定义的漏斗动作，分析应记录该动作事件且不包含原始答案：

| 漏斗动作 | 绑定行为 |
| --- | --- |
| 访问首页 | [[landing-1](landing.md#landing-1)] |
| 开始 Quick Profile | [[assessment-1](assessment.md#assessment-1)] |
| 完成 Quick Profile | [[assessment-3](assessment.md#assessment-3)] |
| 选择 Deeper Profile | [[assessment-4](assessment.md#assessment-4)] |
| 查看映射结果 | [[mapping-4](mapping.md#mapping-4)] |
| 打开角色档案 | [[atlas-2](atlas.md#atlas-2)] |
| 阅读角色故事 | [[atlas-2](atlas.md#atlas-2)] |
| 创建明信片 | [[postcard-1](postcard.md#postcard-1)] |
| 执行分享动作 | [[postcard-4](postcard.md#postcard-4)] |

### analytics-2

当访客通过分享链接进入并开始或完成测评，分析应记录推荐访问、推荐测评启动和推荐测评完成，且不使用个人标识。

### analytics-3

当用户提交结果反馈，分析应记录反馈类别并关联结果版本，且不直接改变算法或公开内容 [[mapping-12](mapping.md#mapping-12)]。

### analytics-4

当用户阅读角色故事，分析应使用滚动深度、章节打开和停留的组合判断有意义阅读，而不是只看停留时长 [[atlas-2](atlas.md#atlas-2)]。

### analytics-5

当分析报告产品质量，报告应包含结果理解正确率、匹配解释理解度、来源透明度信任评分、事实纠错率和严重错误率、过期内容数量、高风险内容双人复核覆盖率、不同地区/家庭/职业群体的模型误差差异以及分享后悔或删除请求。

### analytics-6

当分析向第三方发送数据，分析应不向广告平台发送测评答案 [[privacy-5](privacy.md#privacy-5)]，并且只使用数据条款已审核的供应商 [[privacy-6](privacy.md#privacy-6)]。

### analytics-7

当反馈需要内容修正，分析应将反馈转入内容工作室的研究或编辑复核队列 [[content-studio-9](content-studio.md#content-studio-9)]。

### analytics-12

当原型记录分析事件，分析应将事件标记为 prototype，并与真实线上用户事件分开。

### analytics-14

当研究会话开始，分析应分配匿名会话 ID，并在不记录答案值的情况下记录每题展示、作答、跳过和用时 [[assessment-1](assessment.md#assessment-1)] [[assessment-2](assessment.md#assessment-2)]。

### analytics-15

当研究人员导出研究记录，分析应只导出匿名会话 ID、事件、题目用时、跳过计数、Deeper 选择和分享动作，并包含环境和构建版本，不得包含答案值。

## 验证

### analytics-8

给定用户依次开始测评、完成测评、查看结果、打开角色页、创建明信片并执行分享，当验证检查漏斗事件和事件载荷，分析验证应断言每个漏斗动作产生对应事件，且事件不包含原始答案 [[analytics-1](#analytics-1)]。

### analytics-9

给定访客通过分享链接进入并开始或完成测评，当验证检查推荐归因，分析验证应断言推荐访问、推荐测评启动和推荐测评完成被分别记录，且归因数据不含个人标识 [[analytics-2](#analytics-2)]。

### analytics-10

给定用户提交结果反馈并阅读角色故事，当验证检查反馈记录、阅读信号和质量报告，分析验证应断言反馈类别和结果版本被记录，有意义阅读由滚动深度、章节打开和停留组合判断，质量报告包含结果理解正确率、匹配解释理解度、来源透明度信任评分、纠错率与严重程度、过期内容数量、双人复核覆盖率、不同群体的模型误差差异和分享后悔或删除请求 [[analytics-3](#analytics-3)] [[analytics-4](#analytics-4)] [[analytics-5](#analytics-5)]。

### analytics-11

给定分析工具和 AI 供应商配置，且用户提交需要内容修正的反馈，当验证检查外发请求和反馈去向，分析验证应断言广告平台不接收测评答案，供应商条款已审核，且反馈进入内容工作室的研究或编辑复核队列 [[analytics-6](#analytics-6)] [[analytics-7](#analytics-7)]。

### analytics-13

给定原型记录漏斗事件，当验证检查事件载荷，分析验证应断言每个事件带有 prototype 环境标记，且不包含原始答案 [[analytics-1](#analytics-1)] [[analytics-12](#analytics-12)]。

### analytics-16

给定用户在测评中展示、作答和跳过题目，当验证检查研究事件和导出，分析验证应断言每题产生展示、作答或跳过事件，题目用时被记录，匿名会话 ID 稳定，且事件和导出不包含答案值 [[analytics-14](#analytics-14)]。

### analytics-17

给定研究人员导出研究记录，当验证检查导出内容，分析验证应断言导出包含匿名会话 ID、环境、构建版本、事件、题目用时、跳过计数、Deeper 选择和分享动作，且不含答案值或可识别个人标识 [[analytics-15](#analytics-15)]。