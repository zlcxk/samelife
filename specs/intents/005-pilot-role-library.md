<!-- SPDX-License-Identifier: Apache-2.0 -->
<!-- SPDX-FileCopyrightText: 2026 SubLang International <https://sublang.ai> -->

# IR-005: 试点角色库与真实性标签

## 状态

部分完成

## 意图

本 IR 按 [Core Experience & Social Mapping PRD v0.2](../../SAME_LIFE_Core_Experience_Social_Mapping_PRD_v0.2.md) 的 Phase B 建立 3 个完整合成试点角色。
它覆盖工厂、县域服务业和乡村通勤家庭三个不同处境，每个角色包含 2 个 Composite Persona、完整故事、6 张 Life Card、证据项和 4 张示意图片。
它为 Life Card 和 Evidence Item 增加 supported fact、reasoned synthesis、illustrative detail 三类编辑标签，并记录最后编辑日期。
它不完成真实角色研究、真实统计核验、生产图片授权或用户测试；合成角色不得冒充真实研究成果。
范围边界以 [DR-011](../decisions/011-pilot-role-library-and-editorial-labels.md) 为准。

### 范围边界

| 在范围内 | 不在范围内 |
| --- | --- |
| 3 个合成试点角色、2 Persona/角色、6 Life Card/角色、4 张示意图片/角色、真实性标签、Atlas/映射链接、规约与测试 | 真实访谈、真实统计数据核验、生产图片授权、6–8 个真实研究角色、用户研究、Go / Revise / Stop |

## 交付项

- [x] 新增 County Service Worker 完整角色样板
- [x] 新增 Rural Commuting Household 完整角色样板
- [x] 3 个角色均发布到 Atlas，并链接映射候选
- [x] Life Card 和 Evidence Item 带三类编辑标签
- [x] Archetype 记录最后编辑日期
- [x] 角色页显示真实性标签和示意图片
- [x] content-model 规约、测试、README 和证据更新
- [ ] 真实角色研究、授权和用户测试仍待执行

## 任务

| # | 任务（一次提交） | 覆盖规约 |
| --- | --- | --- |
| 1 | `docs(specs): add pilot role library decision` — DR-011、content-model-17/18、IR-005 和索引 | [content-model](../packages/content-model.md) |
| 2 | `feat(content): add pilot roles and editorial labels` — 角色内容、类型、校验、Atlas/角色页和测试 | [content-model](../packages/content-model.md)、[atlas](../packages/atlas.md) |
| 3 | `docs: add pilot role library evidence` — 角色库截图、README、证据和实际状态 | 交付项与验证 |

## 验证

最终应运行：

- `npm run typecheck`
- `npm run lint`
- `npm run test`
- `npm run build`
- `npm run test:e2e`
- `npm run test:a11y`
- `npm run test:responsive`
- `npm run test:research`
- `npx @sublang/spex lint`

证据应保存在 `evidence/IR-005/`：

- `verification-matrix.md`：content-model-17/18 和角色库覆盖。
- 测试日志、Atlas/三个角色页截图和 commit SHA。
- 角色库与真实性标签说明。

验证规则：

- 每个发布角色必须通过内容模型校验和证据/媒体检查。
- 3 个角色必须覆盖不同领域和处境，不得只是同一内容的换名。
- 合成角色必须标记为 illustrative/synthetic，不得冒充真实研究。
- 图片必须标记为 prototype-only；授权核验仍未完成。
- 未执行的真实研究和用户测试保持未完成。

## 执行结果

- 角色库实现与测试执行于 `dfe80a9929d8dd8ebdb67f73d04bb46303b5605f`。
- `npm run typecheck`、`npm run lint`、`npm run test`、`npm run build`、`npm run test:e2e`、`npm run test:a11y`、`npm run test:responsive`、`npm run test:research` 和 `npx @sublang/spex lint` 均退出 0。
- Vitest：16 个测试文件、75 个测试通过。
- Playwright：16 个端到端测试通过；3 个 axe 测试通过，0 个 WCAG A/AA 违规；7 个响应式测试通过；2 个研究导出测试通过。
- Atlas 显示 3 个发布角色；服务角色展示 Supported fact、Reasoned synthesis 和 Illustrative detail 三类标签；三个角色均有最后编辑日期。
- 截图见 `evidence/IR-005/atlas-three-roles.png`、`role-service-1440.png` 和 `role-rural-1440.png`。
- 角色内容为合成样板，不是真实研究成果；图片为 prototype-only 占位素材。