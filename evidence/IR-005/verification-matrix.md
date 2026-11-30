# IR-005 verification matrix

Tested commit: `dfe80a9929d8dd8ebdb67f73d04bb46303b5605f`
All listed commands exited 0 on 2026-11-30.

## Spec coverage

| Verification entry | Coverage | Status |
| --- | --- | --- |
| `content-model-17` — updated date and editorial truth labels | `src/domain/content-model.ts`, `src/data/pilot-roles.ts`, `src/data/synthetic.ts` | Passed |
| `content-model-18` — published role labels and date | `src/domain/content-model.test.ts`, `src/data/synthetic.test.ts`, `e2e/role-library.spec.ts` | Passed |

## Role library checks

| Check | Evidence | Status |
| --- | --- | --- |
| Three published pilot roles | `atlas-three-roles.png`, `e2e/role-library.spec.ts` | Passed |
| Each role has 2 personas | `src/data/synthetic.test.ts` | Passed |
| Each role has 6 life cards | `src/data/synthetic.test.ts` | Passed |
| Each role has at least 4 media assets | `src/data/synthetic.test.ts` | Passed |
| Life cards and evidence carry truth labels | `src/domain/content-model.test.ts` | Passed |
| Role pages show updated date | `role-service-1440.png`, Atlas tests | Passed |
| Service role shows all three label types | `e2e/role-library.spec.ts` | Passed |
| Rural role renders | `role-rural-1440.png`, `e2e/role-library.spec.ts` | Passed |
| Mapping can select the service role | `src/domain/mapping.test.ts` | Passed |
| Existing factory role still renders | `src/pages/atlas.test.tsx`, full-loop E2E | Passed |

## Command results

| Command | Result |
| --- | --- |
| `npm run typecheck` | 0 errors |
| `npm run lint` | 0 errors |
| `npm run test` | 16 files, 75 tests passed |
| `npm run build` | Succeeded |
| `npm run test:e2e` | 16 tests passed |
| `npm run test:a11y` | 3 tests passed, 0 WCAG A/AA violations |
| `npm run test:responsive` | 7 tests passed |
| `npm run test:research` | 2 tests passed |
| `npx @sublang/spex lint` | No problems found |

## Evidence files

- `atlas-three-roles.png`
- `role-service-1440.png`
- `role-rural-1440.png`
- Test logs listed above.

## Limits

- The three pilot roles are synthetic/illustrative, not researched roles. The user directed this round not to block on information or image licensing, but that does not make the content real research.
- Images are prototype-only Unsplash placeholders; production rights remain unverified.
- Real role research, source-note packs and user testing remain pending.
- `Go / Revise / Stop` is not decided.