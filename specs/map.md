<!-- SPDX-License-Identifier: Apache-2.0 -->
<!-- SPDX-FileCopyrightText: 2026 SubLang International <https://sublang.ai> -->
<!-- spex-i18n-source: map.md sha256-5dbf6d5bf1f09c74f8bf71209986eca460723957c6861f0a73654b88d9e522d9 -->

# 规约地图

用于快速定位决策和规约包的索引。
规约条目是事实来源。
开发过程中，代码可能与规约暂时不一致。

## 编写和审阅规约

在编写、修改或审阅 DR、IR 或条目前，先了解 [`meta.md`](meta.md) 中的规则。

## 目录结构

```text
decisions/    决策记录（DRs）
intents/      意图记录（IRs）
packages/     规约包（每包一个文件）
map.md        本索引
meta.md       规约的规约
```

## 决策

| ID | 文件 | 摘要 |
| --- | --- | --- |
| [DR-000](decisions/000-spec-structure-format.md) | 000-spec-structure-format.md | 规约结构、格式和命名约定 |
| [DR-001](decisions/001-product-positioning-and-minimal-mvp.md) | 001-product-positioning-and-minimal-mvp.md | 产品定位、核心原则与 MVP 边界 |
| [DR-002](decisions/002-interaction-first-design.md) | 002-interaction-first-design.md | 交互优先、减少说明文字的设计原则 |
| [DR-003](decisions/003-phase-gated-validation.md) | 003-phase-gated-validation.md | Phase 0.5 验证、阶段门与发布硬规则 |
| [DR-004](decisions/004-assessment-and-profile-coverage.md) | 004-assessment-and-profile-coverage.md | 双层测评、核心维度与画像覆盖度 |
| [DR-005](decisions/005-mapping-confidence-and-data-governance.md) | 005-mapping-confidence-and-data-governance.md | 跨国映射、可信度表达与数据治理 |
| [DR-006](decisions/006-atlas-and-content-model.md) | 006-atlas-and-content-model.md | Atlas 结构、角色内容与综合人物 |
| [DR-007](decisions/007-content-production-and-review.md) | 007-content-production-and-review.md | AI 辅助、人工审核与轻量内容后台 |
| [DR-008](decisions/008-privacy-sharing-and-media.md) | 008-privacy-sharing-and-media.md | 隐私、分享、反馈与媒体使用 |
| [DR-009](decisions/009-phase-0-5-validation-scope.md) | 009-phase-0-5-validation-scope.md | Phase 0.5 验证范围、证据边界与非代码工作包 |
| [DR-010](decisions/010-core-experience-and-mapping-contract.md) | 010-core-experience-and-mapping-contract.md | 核心体验、基本画像与映射结果契约 |
| [DR-011](decisions/011-pilot-role-library-and-editorial-labels.md) | 011-pilot-role-library-and-editorial-labels.md | 三个合成试点角色、编辑真实性标签与图片占位边界 |
| [DR-012](decisions/012-next-iteration-core-content.md) | 012-next-iteration-core-content.md | v0.3 首页收敛、探索性结果、地理/公共支持与家庭结构 |
| [DR-013](decisions/013-home-editorial-refinement.md) | 013-home-editorial-refinement.md | 首页大标题、无配图与顶部入口收敛 |
| [DR-014](decisions/014-centered-hero-layout.md) | 014-centered-hero-layout.md | 首页居中大标题、注释与入口布局 |
| [DR-015](decisions/015-v0-4-core-logic-and-postcard.md) | 015-v0-4-core-logic-and-postcard.md | v0.4 映射语义、真实性边界与明信片成品化 |

## 规约包

| 文件 | 摘要 |
| --- | --- |
| [landing.md](packages/landing.md) | 首页价值主张、样例、边界与入口 |
| [assessment.md](packages/assessment.md) | Quick/Deeper 测评、画像覆盖度与画像检查 |
| [mapping.md](packages/mapping.md) | 跨国映射、可信度、模型卡与数据治理 |
| [atlas.md](packages/atlas.md) | 公开角色目录、档案与生活故事展示 |
| [content-model.md](packages/content-model.md) | 角色内容结构、证据边界、命名与媒体伦理 |
| [content-studio.md](packages/content-studio.md) | 来源、证据、内容状态、审核与版本 |
| [postcard.md](packages/postcard.md) | 明信片生成、隐私预览、导出与分享 |
| [analytics.md](packages/analytics.md) | 漏斗、推荐归因、反馈与质量指标 |
| [privacy.md](packages/privacy.md) | 隐私默认、同意、删除与分享脱敏 |
| [interaction.md](packages/interaction.md) | 单一主动作、状态表达与可访问性 |
| [git.md](packages/git.md) | 提交信息格式和 AI 共同作者 trailers |
| [licensing.md](packages/licensing.md) | SPDX 头要求与验证检查 |
