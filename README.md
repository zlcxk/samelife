# SAME LIFE — Phase 0.5 validation prototype

A runnable, privacy-safe research prototype of the SAME LIFE journey:

**landing → Quick/Deeper profile → fixture-backed mapping → result → Atlas profile → postcard → shared card**

> **Synthetic data only.** This prototype uses illustrative fixtures. It does not contain real US or China microdata, does not validate a real cross-country mapping, and does not predict what would happen to a person who moves to China. Results are population-level illustrations, not personal predictions.

This repository is in the **Phase 0.5 validation** stage defined by [`SAME_LIFE_Phase_0.5_Validation_PRD_v0.1.md`](SAME_LIFE_Phase_0.5_Validation_PRD_v0.1.md), with the v0.4 core-logic and postcard iteration in [`SAME_LIFE_Next_Iteration_PRD_v0.4.md`](SAME_LIFE_Next_Iteration_PRD_v0.4.md). It is not a Phase 1 MVP and does not claim a real mapping.

## Quick start

```bash
npm install
npm run dev
```

The app runs at `http://127.0.0.1:4173`.

## Verification

```bash
npm run typecheck
npm run lint
npm run test
npm run test:coverage
npm run build
npx playwright install chromium   # once
npm run test:e2e
npm run test:a11y
npm run test:responsive
npm run test:research
npx @sublang/spex lint
```

Current v0.4 evidence is in [`evidence/IR-007/`](evidence/IR-007/), including the field audit, verification matrix, home/result/role/postcard screenshots, PNG downloads and test logs.

Earlier v0.3 evidence is in [`evidence/IR-006/`](evidence/IR-006/), including its field audit and verification matrix.

Earlier WP-0 evidence remains in [`evidence/IR-002/`](evidence/IR-002/):

- `unit.log` — Vitest results
- `e2e.log` — Playwright end-to-end results
- `a11y.log` — axe WCAG A/AA results
- `responsive.log` and `screenshots/` — desktop, tablet and mobile checks
- `typecheck.log`, `lint.log`, `build.log`, `spec-lint.log`
- `verification-matrix.md` — WP-0 checks and pending work-package status
- `commit-sha.txt` — the commit used for the evidence run

Historical IR-001 evidence remains in [`evidence/IR-001/`](evidence/IR-001/).
Do not use the older logs as proof for the latest UI.

Research instrumentation evidence is in [`evidence/IR-003/`](evidence/IR-003/), including an anonymized sample export and the analytics-14/15/16/17 mapping.

Core experience alignment evidence is in [`evidence/IR-004/`](evidence/IR-004/): Basic Assessment age band/region, mapping explanation, plain-language evidence basis, result screenshot and the assessment/mapping verification matrix.

## Research session export

The Studio page (`/#/studio`, direct URL only) provides an **anonymized research session export** for WP-2 and WP-5.
It records question IDs, per-question timing, skips, Deeper decisions, profile-edit dimensions and share channels.
It never records answer values, raw income, occupation values or personal identifiers.
The export contains a random session ID, `prototype` environment, build version, events and a question-timing summary.

## What is implemented

| Area | Behavior |
| --- | --- |
| Home | Centered editorial title "Your life, seen from another side.", one value line, centered primary and Atlas CTAs, brand-only header, no hero image, low-weight privacy/prototype note |
| Atlas | Published-only discovery directory with three illustrative pilot roles, keyword search, domain/region/life-stage filters, no social ranking |
| Assessment | 12-question Basic Profile with age band, broad US region, settlement, household size and structure, education, work, annual pre-tax income and housing; optional Deeper Profile with lifecycle, earners, protection and conditional follow-ups; separate Skip and Prefer not to say states |
| Mapping | Explicit field-purpose registry; only mapping inputs affect distance, coverage and match explanations; normalization, origin percentiles, weighted fixture matching, stop rules, model card, versioned results and a single Exploratory fixture status |
| Result | Primary match, why-match explanation, where life differs, role preview, collapsed method/data limits, feedback and save/delete controls |
| Role detail | Grouped life-story chapters, expanded narratives, geographic context, public support with eligibility limits, differentiated personas, truth labels, sources and media credits |
| Postcard | 3:2 front/back product card with role imagery, role-data modules, immediate preview updates, 1800 × 1200 PNG download, link copy and confirmed public sharing |
| Shared card | Public route that restores the selected modules from the share link; no raw answers, defaults override or editing controls |
| Content studio | Source registry, evidence, state machine, versioning, dependency checks, feedback queue, cost records; not in public navigation |
| Analytics | Funnel events, referral attribution, meaningful-read signals, quality report, prototype environment label, anonymous question timing and research-session export |
| Privacy | Session-only answers by default, separate save consent, deletion, share-link hygiene |

## Project layout

```text
src/
  app/        router, app state, in-browser services
  data/       synthetic fixtures and sample studio records
  domain/     assessment, mapping, content, privacy, postcard, analytics logic
  pages/      landing, assessment, review, result, atlas, archetype, postcard, model card, studio
  ui/         interaction primitives and document metadata
e2e/          Playwright end-to-end, responsive and axe accessibility tests
specs/        source-of-truth decisions, intent and spec packages
validation/   Phase 0.5 research, data-rights, content, share and compliance templates
evidence/     verification logs and matrices
```

## Phase 0.5 status

| Work package | Status |
| --- | --- |
| WP-0 UI acceptance and regression | Complete for the recorded commit |
| WP-1 User value and concept research | Pending; protocol template only |
| WP-2 Quick / Deeper usability | Pending; protocol template only |
| WP-3 Data rights and mapping Spike | Pending; register and crosswalk templates only |
| WP-4 Archetype content sample | Pending; checklist only |
| WP-5 Postcard sharing test | Pending; experiment template only |
| WP-6 Cost, privacy and compliance | Pending; register templates only |
| WP-7 Go / Revise / Stop | Not decided |
| Core experience alignment (v0.2 Phase A/C) | Engineering contract implemented; user testing pending |
| Pilot role library (v0.2 Phase B) | Three illustrative roles implemented; real research and image rights pending |
| v0.3 core-content iteration | Entry-only home, Exploratory result, truth-label correction, geographic/public support, household structure implemented; user testing pending |
| v0.4 core logic and postcard | Field-purpose separation, annual pre-tax income, synthetic-only Illustrative Detail, grouped role stories, three-part result and productized front/back postcard implemented; real sources and user testing pending |

See [`validation/phase-0-5/`](validation/phase-0-5/) for the work-package status and templates.
The core experience audit, mapping result contract and role template are in [`core-experience-contract.md`](validation/phase-0-5/core-experience-contract.md).

## Scope and limits

In scope: the Phase 0.5 research prototype with synthetic fixtures, in-browser state, WP-0 acceptance evidence and validation templates.

Not in scope: real data licensing, real archetype content production, real mapping validation, production deployment, legal review, Privacy Impact Assessment, multi-country support, accounts, communities, friend comparison, and a full multi-user CMS.

The home has no hero image. Atlas and role-detail scenes use local generated SVG illustrations, and the postcard front uses local prototype JPEGs. Their provenance, authors and production-use rights are not verified; see [`media-rights-register.md`](validation/phase-0-5/media-rights-register.md). Do not treat them as production media.

Current prototype source records are synthetic fixtures. No `Supported Fact` or `Reasoned Synthesis` claims are published; all current group-level, persona and scene content is `Illustrative Detail`.

Behavior is defined by the spec packages in [`specs/packages/`](specs/packages/). The v0.4 scope is recorded in [DR-015](specs/decisions/015-v0-4-core-logic-and-postcard.md), and the current execution status is in [IR-007](specs/intents/007-v0-4-core-logic-and-postcard.md).