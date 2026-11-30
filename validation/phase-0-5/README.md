# Phase 0.5 validation workspace

This directory is the working area for the plan in
[`SAME_LIFE_Phase_0.5_Validation_PRD_v0.1.md`](../../SAME_LIFE_Phase_0.5_Validation_PRD_v0.1.md).

It records what has actually been executed and what is still pending.
Templates and blank matrices are not evidence that research, licensing, content or sharing has been completed.

## Status

| Work package | Status | Evidence |
| --- | --- | --- |
| WP-0 UI acceptance | Complete for the current commit | [`evidence/IR-002/`](../../evidence/IR-002/), [`IR-002`](../../specs/intents/002-phase-0-5-validation.md) |
| WP-1 User value and concept research | Pending | [`research-protocol.md`](research-protocol.md) |
| WP-2 Quick / Deeper usability | Pending; anonymous instrumentation available | [`research-protocol.md`](research-protocol.md), [`IR-003`](../../specs/intents/003-research-instrumentation.md) |
| WP-3 Data rights and mapping spike | Pending | [`data-rights-register.md`](data-rights-register.md), [`variable-crosswalk.md`](variable-crosswalk.md) |
| WP-4 Archetype content sample | Three illustrative pilot roles implemented; real research pending | [`content-sample.md`](content-sample.md), [`core-experience-contract.md`](core-experience-contract.md) |
| WP-5 Postcard and sharing test | Pending; share channels are instrumented | [`share-experiment.md`](share-experiment.md), [`IR-003`](../../specs/intents/003-research-instrumentation.md) |
| WP-6 Cost, privacy and compliance | Pending | [`cost-and-compliance.md`](cost-and-compliance.md), [`media-rights-register.md`](media-rights-register.md) |
| WP-7 Go / Revise / Stop | Not started | [`decision-record.md`](decision-record.md) |

## v0.3 core content iteration

- Entry-only home, Exploratory result, truth-label correction, geographic/public support and household structure are implemented.
- Detailed field audit: [`evidence/IR-006/field-audit.md`](../../evidence/IR-006/field-audit.md).
- Status: engineering complete; real user testing, verified geography/policy sources and image rights remain pending.

## v0.4 core logic and postcard iteration

- Field-purpose separation, annual pre-tax income, synthetic-only Illustrative Detail, grouped role narratives and the three-part result page are implemented.
- The postcard now has front/back 3:2 previews, role-data modules, PNG export and module-aware share restoration.
- Verification: [`evidence/IR-007/verification-matrix.md`](../../evidence/IR-007/verification-matrix.md); field audit: [`evidence/IR-007/field-audit.md`](../../evidence/IR-007/field-audit.md).
- Status: engineering complete; real non-synthetic sources, user testing, image rights and Go / Revise / Stop remain pending.

## Rules

- Do not record real participant identifiers, raw answers, precise income, addresses or other sensitive data in this repository.
- Do not treat a downloaded or registered dataset as licensed for commercial use, derivative publication or AI processing.
- Do not publish or present synthetic fixture content as real research evidence.
- Keep WP-1–WP-6 unchecked until the corresponding real evidence exists.
- Record the commit SHA and date for every completed check.