# IR-006 verification matrix

Tested commit: `066c7cb4553be752324ff11ffa4f94b9c19b8160`
All listed commands exited 0 on 2026-11-30.

## v0.3 work items

| Work item | Check | Evidence | Status |
| --- | --- | --- | --- |
| SL-01 Home centered editorial entry | Centered large editorial title, value note, primary CTA and Atlas CTA; no hero image; brand-only header; no How it works/duplicate cards/CTA | `landing.test.tsx`, `full-loop.spec.ts`, `responsive.spec.ts`, `home-1440.png` | Passed |
| SL-02 Exploratory result | `Exploratory match` badge; no Strong/Moderate/High confidence or percentage; why match; where life differs; method details collapsed | `result.test.tsx`, `full-loop.spec.ts`, `result-1440.png` | Passed |
| SL-03 Truth labels | No `supported_fact` in current synthetic content; `reasoned_synthesis` and `illustrative_detail` render | `content-model.test.ts`, `atlas.test.tsx`, `role-library.spec.ts` | Passed |
| SL-04 Role stories | Three roles, 10 story sections, 2 personas, 6 life cards, 4 images each | `synthetic.test.ts`, `role-library.spec.ts`, role screenshots | Passed |
| SL-05 Geography and public support | `geographic-context` and `public-support` render; statuses and limits present; optional fields safe | `atlas.test.tsx`, `content-model.test.ts`, `role-service-1440.png` | Passed |
| SL-06 Household structure | Basic stays 12 questions; `household_structure` present; `lifecycle` moved to Detailed; household size retained | `assessment.test.ts`, `assessment.test.tsx`, `full-loop.spec.ts` | Passed |
| Detailed field audit | Purpose labels and actual mapping inputs recorded | [`field-audit.md`](field-audit.md) | Complete |

## Spec coverage

| Entry | Coverage | Status |
| --- | --- | --- |
| `landing-11`, `landing-12` | Entrance-only home and no How it works | Passed |
| `mapping-22`, `mapping-23` | Exploratory match, why match, differences, no percentage | Passed |
| `content-model-19`, `content-model-20` | Geographic context and safe missing fields | Passed |
| `content-model-21`, `content-model-22` | Public support statuses, eligibility and limits | Passed |
| `atlas-15`, `atlas-16` | Role-page geographic and public-support sections | Passed |
| `assessment-18`, `assessment-17` | Household structure and Basic/Detailed split | Passed |

## Command results

| Command | Result |
| --- | --- |
| `npm run typecheck` | 0 errors |
| `npm run lint` | 0 errors |
| `npm run test` | 16 files, 76 tests passed |
| `npm run build` | Succeeded |
| `npm run test:e2e` | 16 tests passed |
| `npm run test:a11y` | 3 tests passed, 0 WCAG A/AA violations |
| `npm run test:responsive` | 7 tests passed |
| `npm run test:research` | 2 tests passed |
| `npx @sublang/spex lint` | No problems found |

## Screenshots

- `home-1440.png`
- `result-1440.png`
- `atlas-three-roles.png`
- `role-service-1440.png`
- `role-rural-1440.png`
- `profile-mobile-390.png`

## Limits

- The roles and sources are synthetic fixtures; no real research is claimed.
- No `Supported Fact` claims are currently published because the source records are synthetic. The label remains available for future verified sources.
- Public support states are illustrative and do not determine eligibility.
- Images are prototype-only Unsplash placeholders.
- Real user testing, real geography/policy sources and `Go / Revise / Stop` remain pending.