# v0.4 assessment field audit

Source: [`SAME_LIFE_Next_Iteration_PRD_v0.4.md`](../../SAME_LIFE_Next_Iteration_PRD_v0.4.md) §4–§5
Tested commit: `e1eace2139b2c42214d2b61cdb9795c66666cecd`
Scope: existing questions only; Basic stays at 12 questions and no question was added.

## Purpose registry

| Purpose | Meaning | Mapping effect |
| --- | --- | --- |
| `mapping_input` | The field is used by the current fixture distance. | Changes distance, coverage, candidate order and match explanations. |
| `profile_only` | The field describes the profile but is not in the distance. | Never changes distance, coverage, order or match explanations. |
| `conditional_context` | The field explains another answer and appears only when that answer applies. | Never used as a distance value. |

## Basic Profile

| Field | Purpose | Notes |
| --- | --- | --- |
| `household_income` | `mapping_input` | Annual pre-tax household income; income dimension. |
| `household_size` | `mapping_input` | Household-size dimension. |
| `housing_burden` | `mapping_input` | Housing-burden dimension. |
| `education` | `mapping_input` | Education dimension. |
| `income_stability` | `mapping_input` | Employment-stability proxy dimension. |
| `geography` | `profile_only` | Settlement context only. |
| `us_region` | `profile_only` | Broad region context only. |
| `age_band` | `profile_only` | Age context only. |
| `household_structure` | `profile_only` | Household relations are not in the fixture distance. |
| `employment_status` | `profile_only` | Broad status is context; the distance uses `income_stability`. |
| `occupation` | `profile_only` | Occupation is not in the fixture distance. |
| `housing_tenure` | `profile_only` | Tenure is context; the distance uses `housing_burden`. |

## Deeper Profile

| Field | Purpose | Notes |
| --- | --- | --- |
| `individual_income` | `profile_only` | Annual pre-tax personal income; household income remains the distance input. |
| `employment_relationship` | `profile_only` | Not in the fixture distance. |
| `assets_burden` | `profile_only` | Not in the fixture distance. |
| `debt_burden` | `profile_only` | Not in the fixture distance. |
| `caregiving` | `conditional_context` | Context for household responsibilities. |
| `consumption` | `profile_only` | Not in the fixture distance. |
| `earners` | `profile_only` | Not in the fixture distance. |
| `protection` | `profile_only` | Not in the fixture distance. |
| `lifecycle` | `profile_only` | Context only. |
| Adaptive branches | `conditional_context` | Shown only for gig, self-employed, retired, unemployed, caregiving or housing-instability answers. |

## Removed redundant questions

| Field | v0.4 status |
| --- | --- |
| `tax_basis` | Removed from the visible assessment and from `NormalizedProfile`. |
| `income_period` | Removed from the visible assessment and from `NormalizedProfile`. |

The Basic and Deeper income prompts now say `annual income before taxes`, and every range option says `per year` in annual USD.
No tax-basis or pay-period follow-up is shown after either income question is answered, skipped or declined.

## Missing fields and coverage

| Output | Source | Mapping effect |
| --- | --- | --- |
| `missingMappingDimensions` | Unanswered `mapping_input` questions | Lowers mapping coverage and can downgrade to Exploratory. |
| `missingProfileFields` | Every unanswered question | Used for profile-completeness context only. |
| `profileCompleteness` | `missingProfileFields` | Profile completeness only. |
| Mapping coverage | `missingMappingDimensions` | The only coverage shown as `Mapping inputs coverage`. |

A profile-only gap never marks the whole dimension missing.
For example, an unanswered `household_structure` does not make the Household dimension missing when `household_size` is answered.

## Answer states

| State | Stored answer | Analytics event | Mapping effect |
| --- | --- | --- | --- |
| Answered | Answer value | `question_answered` | Uses the value when it is a mapping input. |
| `Skip this question` | No value | `question_skipped` | Treated as missing; no imputation. |
| `Prefer not to say` | Declined state, no value | `question_declined` | Treated as missing; no imputation or default option. |

`Prefer not to say` appears only on disclosure-sensitive questions; not every question offers both actions.

## Why this match and material differences

`whyMatch` and `materialDifferences` use only comparable mapping dimensions and candidate data.
They do not mention age, region, occupation, household structure or other profile-only fields.
A missing profile-only field is not rendered as a life difference.