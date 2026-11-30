# IR-002 WP-0 UI acceptance

Tested commit: `154591e376682fb341c0c0c670150d7f1e41fad6`
Date: 2026-11-30

## Viewports

| Viewport | Size | Home | Atlas | Other pages |
| --- | --- | --- | --- | --- |
| Desktop | 1440×900 | `screenshots/home-1440.png` | `screenshots/atlas-1440.png` | `result-1440.png`, `postcard-1440.png` |
| Tablet | 1024×768 | `screenshots/home-1024.png` | `screenshots/atlas-1024.png` | — |
| Mobile | 390×844 | `screenshots/home-390.png` | `screenshots/atlas-390.png` | `assessment-390.png`, `profile-390.png` |

## Checks

| Check | Result |
| --- | --- |
| No horizontal overflow at 1440, 1024 or 390 px | Passed |
| Home primary CTA and privacy/prototype notice visible | Passed |
| Atlas search, region filter and published card visible | Passed |
| Atlas search and empty-state recovery usable | Passed |
| Public header contains no `#/studio` link | Passed |
| Assessment and role detail fit at 390 px | Passed |
| Result and postcard fit at 1440 px | Passed |
| Every home image has non-empty `alt` text | Passed |
| WCAG A/AA axe scan on home, Atlas, profile, model card, assessment, result and postcard | Passed, 0 violations |

## Commands

| Command | Result |
| --- | --- |
| `npm run typecheck` | 0 errors |
| `npm run lint` | 0 errors |
| `npm run test` | 16 files, 70 tests passed |
| `npm run build` | Production build succeeded |
| `npm run test:e2e` | 13 Playwright tests passed |
| `npm run test:a11y` | 3 axe tests passed, 0 WCAG A/AA violations |
| `npm run test:responsive` | 7 responsive tests passed |
| `npx @sublang/spex lint` | No problems found |

## Notes and limits

- The prototype uses synthetic fixtures; this acceptance does not validate a real US–China mapping.
- Home and Atlas use remote Unsplash images as prototype-only placeholders. Their authors and production rights are not verified; see `validation/phase-0-5/media-rights-register.md`.
- Image network availability is not asserted; the check verifies layout, overflow and alt text.
- WP-1–WP-6 research, data, content, sharing and compliance work remains pending; templates are not evidence of execution.
- The Studio page is reachable only by direct URL and is not linked from public navigation.