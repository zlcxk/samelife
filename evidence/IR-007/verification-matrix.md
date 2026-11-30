# v0.4 verification matrix

Source: [`SAME_LIFE_Next_Iteration_PRD_v0.4.md`](../../SAME_LIFE_Next_Iteration_PRD_v0.4.md) §4–§11
Tested commit: `5ea830ae7a73b7b11390230a9ca3606b488abbe5`
All listed commands exited 0 on 2026-11-30.

## Work items

| Work item | Check | Evidence | Status |
| --- | --- | --- | --- |
| FIX-01 Profile vs mapping gaps | Profile-only skips leave distance, order and explanations unchanged; a missing mapping input lowers only its dimension; "Why this match" and "Where life differs" exclude profile-only fields | `assessment.test.ts` (`does not treat profile-only gaps as mapping coverage gaps`, `records skipped core dimensions instead of imputing them`), `mapping.test.ts` (`keeps mapping output unchanged when profile-only fields are missing`, `downgrades missing core dimensions to exploration`), `full-loop.spec.ts` (`keeps an exploratory result when core dimensions are skipped`), [`field-audit.md`](field-audit.md) | Passed |
| FIX-02 Income wording and dependencies | Basic and Deeper income prompts say annual and before taxes; every range option says `per year`; `tax_basis` and `income_period` are absent; Basic stays at 12 questions | `assessment.test.ts` (`uses annual before-tax income and removes redundant tax questions`), `synthetic.test.ts` (`keeps Quick and Deeper within the configured sizes`), [`field-audit.md`](field-audit.md) | Passed |
| FIX-03 Role stories and detail page | Three roles, ten Life Story sections in four grouped chapters plus the `Where They Live & Work` section; word counts 490, 466 and 461; personas differ in work, family and challenges; no duplicated story block | `synthetic.test.ts` (`keeps each role narrative within the editorial depth target`, `provides three published pilot archetypes with the required content`), `atlas.test.tsx` (grouped chapter headings), `role-library.spec.ts`, `atlas-three-roles.png`, `role-service-1440.png`, `role-rural-1440.png`, `profile-390.png` | Passed |
| FIX-04 Truth labels and public-support evidence | No synthetic source supports `Supported Fact` or `Reasoned Synthesis`; every public-support evidence ID resolves; non-illustrative status requires non-synthetic evidence; public support shows illustrative status and limits | `content-model.test.ts` (`does not let synthetic sources support supported or reasoned claims`, `requires resolvable evidence for non-illustrative public support`), `synthetic.test.ts` (all current labels are `illustrative_detail`), `atlas.test.tsx`, `role-library.spec.ts` | Passed |
| FIX-05 Result convergence and answer states | Result page leads with the match, `Why this match`, `Where life differs` and the role entry; dimension lists sit inside `Method and data limits`; Skip and Prefer not to say are separate states and events; no confidence percentage | `result.test.tsx`, `assessment.test.tsx` (`distinguishes Skip from Prefer not to say`), `analytics.test.ts`, `full-loop.spec.ts`, `a11y.spec.ts`, `result-1440.png` | Passed |
| FIX-06 Postcard product card | Front/back 3:2 preview with role image; role-data modules update immediately; front and back PNG downloads saved; share URL restores selected modules and contains no raw answers; shared page uses the same template without controls; mobile has no overflow | `postcard.test.ts`, `postcard.test.tsx` (7 tests), `full-loop.spec.ts`, `responsive.spec.ts` (`desktop result and postcard fit`, `mobile postcard preview and controls fit`), `a11y.spec.ts`, `postcard-front.png`, `postcard-back.png`, `postcard-1440.png`, `postcard-390.png`, `shared-postcard-1440.png` | Passed |
| DOC-01 Documentation and evidence | README and media register match current pages and local assets; DR-015, IR-007 and spec packages describe v0.4 behavior; content version bumped to `sample-archetype-2`; v0.4 screenshots and logs recorded | `README.md`, `validation/phase-0-5/media-rights-register.md`, `specs/decisions/015-v0-4-core-logic-and-postcard.md`, `specs/packages/assessment.md`, `mapping.md`, `content-model.md`, `postcard.md`, `atlas.md`, this matrix and [`field-audit.md`](field-audit.md) | Passed |

## Spec coverage

| Entry | Verified behavior | Evidence | Status |
| --- | --- | --- | --- |
| `assessment-19` | Field purposes and separated missing-field outputs | `assessment.test.ts`, `mapping.test.ts` | Passed |
| `assessment-20` | Annual pre-tax income and removed tax/period questions | `assessment.test.ts` | Passed |
| `assessment-21` | Skip and Prefer not to say are distinct | `assessment.test.tsx`, `analytics.test.ts` | Passed |
| `assessment-22`–`assessment-24` | Corresponding verification entries | Tests listed above | Passed |
| `mapping-24`, `mapping-25` | Only mapping inputs affect comparison and explanation | `mapping.test.ts`, `full-loop.spec.ts` | Passed |
| `content-model-23`, `content-model-25` | Synthetic content stays illustrative; public-support evidence resolves | `content-model.test.ts`, `synthetic.test.ts` | Passed |
| `atlas-17`, `atlas-18` | Grouped Life Story and reduced duplication | `atlas.test.tsx`, `role-library.spec.ts` | Passed |
| `postcard-1`–`postcard-15` | Config, module selection, preview, PNG export, share restoration, privacy and accessibility | `postcard.test.ts`, `postcard.test.tsx`, `full-loop.spec.ts`, `responsive.spec.ts`, `a11y.spec.ts` | Passed |

## Command results

| Command | Result |
| --- | --- |
| `npm run typecheck` | 0 errors |
| `npm run lint` | 0 errors |
| `npm run test` | 16 files, 85 tests passed |
| `npm run build` | Succeeded |
| `npm run test:e2e` | 17 tests passed |
| `npm run test:a11y` | 3 tests passed, 0 WCAG A/AA violations |
| `npm run test:responsive` | 8 tests passed |
| `npm run test:research` | 2 tests passed |
| `npx @sublang/spex lint` | No problems found |

## Screenshots and exports

- `home-1440.png`
- `result-1440.png`
- `atlas-three-roles.png`
- `role-service-1440.png`
- `role-rural-1440.png`
- `profile-390.png`
- `postcard-1440.png`
- `postcard-390.png`
- `shared-postcard-1440.png`
- `postcard-front.png` (1800 × 1200 PNG export)
- `postcard-back.png` (1800 × 1200 PNG export)

## Limits

- All roles and sources remain synthetic fixtures; no real microdata or research is claimed.
- No `Supported Fact` or `Reasoned Synthesis` label is published for current content.
- Public support remains `illustrative_scenario`; no eligibility or receipt is claimed.
- Postcard front JPEGs have unverified provenance and are prototype-only; see the media-rights register.
- The PNG export was verified by a real browser download, saved dimensions and visual inspection; no pixel-diff assertion compares the export with the DOM preview.
- Real non-synthetic sources, real user testing and `Go / Revise / Stop` remain pending.