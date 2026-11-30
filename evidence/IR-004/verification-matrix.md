# IR-004 verification matrix

Tested commit: `a24d43ef6afec5811acefab36c54dce1e20dbc66`
All listed commands exited 0 on 2026-11-30.

## Spec coverage

| Verification entry | Coverage | Status |
| --- | --- | --- |
| `assessment-16` — basic age band, region and coordinate set | `src/data/synthetic.ts`, `src/domain/assessment.ts`, `src/domain/assessment.test.ts` | Passed |
| `assessment-17` — Basic 10–12 questions; earners/protection in Detailed | `src/domain/assessment.test.ts`, `src/pages/assessment.test.tsx` | Passed |
| `mapping-22` — whyMatch, material differences, plain basis, role preview | `src/domain/mapping.ts`, `src/pages/ResultPage.tsx`, `src/pages/result.test.tsx` | Passed |
| `mapping-23` — explanation and no unsupported percentage | `src/domain/mapping.test.ts`, `src/pages/result.test.tsx`, `e2e/full-loop.spec.ts` | Passed |

## Command results

| Command | Result |
| --- | --- |
| `npm run typecheck` | 0 errors |
| `npm run lint` | 0 errors |
| `npm run test` | 16 files, 72 tests passed |
| `npm run build` | Succeeded |
| `npm run test:e2e` | 15 tests passed |
| `npm run test:a11y` | 3 tests passed, 0 WCAG A/AA violations |
| `npm run test:responsive` | 7 tests passed |
| `npm run test:research` | 2 tests passed |
| `npx @sublang/spex lint` | No problems found |

## Result checks

| Check | Evidence | Status |
| --- | --- | --- |
| Primary match renders | `result.test.tsx`, `e2e/full-loop.spec.ts` | Passed |
| `whyMatch` explanation renders | `why-match` test id; `result-1440.png` | Passed |
| Plain `confidenceBasis` renders | `confidence-basis` test id | Passed |
| Material differences render | `material-differences` test id | Passed |
| Role visual preview renders | `role-preview` test id; screenshot | Passed |
| No percentage appears | result test and full-loop assertions | Passed |
| Assessment still 12 Basic questions | assessment tests | Passed |
| `earners`/`protection` are Detailed | assessment tests | Passed |

## Known gaps

- `age_band` and `us_region` are stored but not used in the fixture distance.
- The role library still contains one synthetic archetype; three researched pilot roles are pending.
- Role `updated_at` and first-class editorial labels are not yet in the record.
- Real user testing, role research, and image rights remain pending.
- The result screenshot and full-loop screenshot are in this directory; `sample-research-export.json` shows the updated question IDs.