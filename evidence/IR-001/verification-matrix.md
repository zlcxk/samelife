# IR-001 verification matrix

Final run: 2026-11-30. All commands exited 0.

| Package | Spec verification entries | Primary automated coverage | Status |
| --- | --- | --- | --- |
| landing | `landing-8`, `landing-9`, `landing-10` | `src/pages/landing.test.tsx`; `e2e/full-loop.spec.ts` | Passed |
| assessment | `assessment-12`, `assessment-13`, `assessment-14`, `assessment-15` | `src/domain/assessment.test.ts`; `src/pages/assessment.test.tsx`; `e2e/full-loop.spec.ts` | Passed |
| mapping | `mapping-17`, `mapping-18`, `mapping-19`, `mapping-20`, `mapping-21` | `src/domain/mapping.test.ts`; `src/pages/result.test.tsx`; `e2e/full-loop.spec.ts` | Passed |
| atlas | `atlas-11`, `atlas-12`, `atlas-13`, `atlas-14` | `src/pages/atlas.test.tsx`; `e2e/full-loop.spec.ts`; `e2e/a11y.spec.ts` | Passed |
| content-model | `content-model-13`, `content-model-14`, `content-model-15`, `content-model-16` | `src/domain/content-model.test.ts`; `src/pages/atlas.test.tsx` | Passed |
| content-studio | `content-studio-16` through `content-studio-22` | `src/domain/content-studio.test.ts`; `src/pages/studio.test.tsx` | Passed |
| postcard | `postcard-11`, `postcard-12`, `postcard-13`, `postcard-14`, `postcard-15` | `src/domain/postcard.test.ts`; `src/pages/postcard.test.tsx`; `e2e/full-loop.spec.ts` | Passed |
| analytics | `analytics-8`, `analytics-9`, `analytics-10`, `analytics-11` | `src/domain/analytics.test.ts`; `src/pages/studio.test.tsx`; `e2e/full-loop.spec.ts` | Passed |
| privacy | `privacy-11`, `privacy-12`, `privacy-13`, `privacy-14`, `privacy-15`, `privacy-16` | `src/domain/privacy.test.ts`; `src/pages/result.test.tsx`; `src/pages/postcard.test.tsx`; `e2e/full-loop.spec.ts` | Passed |
| interaction | `interaction-7`, `interaction-8`, `interaction-9`, `interaction-10` | `src/ui/interaction.test.tsx`; `e2e/a11y.spec.ts` | Passed |

## Command results

| Command | Result | Evidence |
| --- | --- | --- |
| `npm run typecheck` | 0 errors | `typecheck.log` |
| `npm run lint` | 0 errors | `lint.log` |
| `npm run test` | 16 files, 69 tests passed | `unit.log` |
| `npm run build` | Production build succeeded | `build.log` |
| `npm run test:e2e` | 6 Playwright tests passed | `e2e.log` |
| `npm run test:a11y` | 3 axe tests passed, 0 WCAG A/AA violations | `a11y.log` |
| `npx @sublang/spex lint` | No problems found | `spec-lint.log` |

## Coverage notes

- The prototype uses synthetic fixtures; the mapping tests verify the fixture contract, not real statistical validity.
- The content studio is an in-browser sample workflow, not a multi-user production CMS.
- Real US/China data licensing, real content production, legal review and Privacy Impact Assessment remain outside IR-001.
- Playwright HTML reports and traces are generated under `evidence/IR-001/playwright-report/` and `evidence/IR-001/test-results/` and are not committed because they are generated artifacts.