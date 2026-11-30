# IR-002 verification matrix

Tested commit: `154591e376682fb341c0c0c670150d7f1e41fad6`
All listed commands exited 0 on 2026-11-30.

## WP-0 acceptance

| Acceptance item | Evidence | Status |
| --- | --- | --- |
| Typecheck, lint, unit, build, E2E, A11y, responsive and spec lint | `typecheck.log`, `lint.log`, `unit.log`, `build.log`, `e2e.log`, `a11y.log`, `responsive.log`, `spec-lint.log` | Passed |
| Desktop, tablet and mobile layout | `responsive.log`, `screenshots/` | Passed |
| No horizontal overflow | `responsive.spec.ts` | Passed |
| Home CTA, prototype notice and privacy entry | `src/pages/landing.test.tsx`, `e2e/full-loop.spec.ts`, `e2e/responsive.spec.ts` | Passed |
| Atlas search, filters and empty state | `e2e/responsive.spec.ts`, `src/pages/atlas.test.tsx` | Passed |
| Public pages exclude Studio navigation | `e2e/responsive.spec.ts` | Passed |
| WCAG A/AA scans | `e2e/a11y.spec.ts`, `a11y.log` | Passed, 0 violations |
| README and spec sync | `README.md`, `specs/packages/landing.md`, `specs/packages/atlas.md`, `specs/packages/analytics.md` | Updated |

## Spec verification entries

| Package | Verification entries | Coverage | Status |
| --- | --- | --- | --- |
| landing | `landing-8`–`landing-10` | `src/pages/landing.test.tsx`; `e2e/full-loop.spec.ts`; `e2e/responsive.spec.ts` | Passed |
| atlas | `atlas-11`–`atlas-14` | `src/pages/atlas.test.tsx`; `e2e/responsive.spec.ts`; `e2e/a11y.spec.ts` | Passed |
| analytics | `analytics-8`–`analytics-13` | `src/domain/analytics.test.ts`; `src/pages/studio.test.tsx` | Passed |
| interaction | `interaction-7`–`interaction-10` | `src/ui/interaction.test.tsx`; `e2e/a11y.spec.ts` | Passed |
| privacy | `privacy-11`–`privacy-16` | `src/domain/privacy.test.ts`; result/postcard tests; `e2e/full-loop.spec.ts` | Passed |
| assessment | `assessment-12`–`assessment-15` | `src/domain/assessment.test.ts`; assessment UI tests; `e2e/full-loop.spec.ts` | Passed |
| mapping | `mapping-17`–`mapping-21` | `src/domain/mapping.test.ts`; result tests; `e2e/full-loop.spec.ts` | Passed |
| content-model | `content-model-13`–`content-model-16` | `src/domain/content-model.test.ts`; Atlas tests | Passed |
| content-studio | `content-studio-16`–`content-studio-22` | `src/domain/content-studio.test.ts`; studio page tests | Passed |
| postcard | `postcard-11`–`postcard-15` | `src/domain/postcard.test.ts`; postcard tests; `e2e/full-loop.spec.ts` | Passed |

## WP-1–WP-7 status

| Work package | Status | Note |
| --- | --- | --- |
| WP-1 User research | Pending | Protocol template only; no interviews executed |
| WP-2 Quick/Deeper usability | Pending | Protocol template only; no sessions executed |
| WP-3 Data rights and mapping spike | Pending | Register and crosswalk templates only; no license verified |
| WP-4 Archetype content sample | Pending | Checklist only; synthetic fixture does not count |
| WP-5 Sharing experiment | Pending | Experiment template only; no real share behavior recorded |
| WP-6 Cost and compliance | Pending | Cost and risk templates only; no review completed |
| WP-7 Decision | Not decided | No Go/Revise/Stop decision exists |

## Command summary

| Command | Result |
| --- | --- |
| `npm run typecheck` | 0 errors |
| `npm run lint` | 0 errors |
| `npm run test` | 16 files, 70 tests passed |
| `npm run build` | Succeeded |
| `npm run test:e2e` | 13 passed |
| `npm run test:a11y` | 3 passed |
| `npm run test:responsive` | 7 passed |
| `npx @sublang/spex lint` | No problems found |

## Limits

- WP-0 is an engineering acceptance result, not evidence of real user demand or data feasibility.
- The prototype uses synthetic fixtures and remote prototype-only images.
- WP-1–WP-6 templates must not be cited as completed research, licensing, content or sharing evidence.