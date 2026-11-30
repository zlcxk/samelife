# SAME LIFE — Phase 0.5 vertical slice

A runnable, privacy-safe prototype of the SAME LIFE loop:

**landing → Quick/Deeper profile → fixture-backed mapping → result → Atlas profile → postcard → shared card**

> **Synthetic data only.** This prototype uses illustrative fixtures. It does not contain real US or China microdata, does not validate a real cross-country mapping, and does not predict what would happen to a person who moves to China. Results are population-level illustrations, not personal predictions.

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
npx @sublang/spex lint
```

Evidence from the latest run is in [`evidence/IR-001/`](evidence/IR-001/):

- `unit.log` — Vitest results
- `e2e.log` — Playwright end-to-end results
- `a11y.log` — axe WCAG A/AA results
- `typecheck.log`, `lint.log`, `build.log`, `spec-lint.log`
- `verification-matrix.md` — spec verification entry to test mapping
- `url-privacy-check.txt` — share-link privacy evidence
- `synthetic-data-labels.md` — where the prototype labels synthetic data
- `commit-hashes.txt` — commits produced for IR-001

## What is implemented

| Area | Behavior |
| --- | --- |
| Landing | Value proposition, illustrative sample, boundary notice, privacy entry, one primary CTA |
| Assessment | 12-question Quick Profile, optional Deeper branch, Skip/Prefer not to say, progress, profile review |
| Mapping | Normalization, origin percentiles, weighted fixture matching, four separate confidence fields, stop rules, model card, versioned results |
| Result | Primary match, similar/different/not-comparable dimensions, feedback, save/delete controls |
| Atlas | Published-only directory, domain/region/life-stage filters, archetype page with Life Profile, Life Story, personas, life cards, evidence and media credits |
| Postcard | Template, field toggles, preview, SVG download, link copy, confirmation before public sharing |
| Shared card | Public route with only approved card fields; no raw answers or editing controls |
| Content studio | Source registry, evidence, state machine, versioning, dependency checks, feedback queue, cost records |
| Analytics | Funnel events, referral attribution, meaningful-read signals, quality report |
| Privacy | Session-only answers by default, separate save consent, deletion, share-link hygiene |

## Project layout

```text
src/
  app/        router, app state, in-browser services
  data/       synthetic fixtures and sample studio records
  domain/     assessment, mapping, content, privacy, postcard, analytics logic
  pages/      landing, assessment, review, result, atlas, archetype, postcard, model card, studio
  ui/         interaction primitives and document metadata
e2e/          Playwright end-to-end and axe accessibility tests
specs/        source-of-truth decisions, intent and spec packages
evidence/     verification logs and matrices for IR-001
```

## Scope and limits

In scope: the Phase 0.5 vertical slice with synthetic fixtures and in-browser state.

Not in scope: real data licensing, real archetype content production, production deployment, legal review, Privacy Impact Assessment, multi-country support, accounts, communities, friend comparison, and a full multi-user CMS.

Behavior is defined by the spec packages in [`specs/packages/`](specs/packages/); the implementation plan and actual results are in [`IR-001`](specs/intents/001-phase-0-5-vertical-slice.md).