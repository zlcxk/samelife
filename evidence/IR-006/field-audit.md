# Detailed assessment field audit

Source: [`SAME_LIFE_Next_Iteration_PRD_v0.3.md`](../../SAME_LIFE_Next_Iteration_PRD_v0.3.md) §10
Scope: existing questions only; no new Detailed questions were added.

## Purpose labels

- `mapping_input`: the field participates in the current fixture distance.
- `profile_only`: the field is stored and shown in the profile but does not affect the current match.
- `conditional_context`: the field explains or qualifies another answer and is shown conditionally.

## Basic Profile

| Field | Purpose | Current mapping influence |
| --- | --- | --- |
| `household_income` | `mapping_input` | Household income range is the income dimension. |
| `household_size` | `mapping_input` | Household size is compared with the candidate range. |
| `housing_burden` | `mapping_input` | Housing burden is compared ordinally. |
| `education` | `mapping_input` | Education level is compared ordinally. |
| `income_stability` | `mapping_input` | Used as the employment-stability proxy. |
| `geography` | `profile_only` | Geography is not directly comparable in the fixture. |
| `us_region` | `profile_only` | Broad region is context only. |
| `age_band` | `profile_only` | Age is context only in the current fixture. |
| `household_structure` | `profile_only` | Household relations are not in the fixture distance. |
| `employment_status` | `profile_only` | Broad status is context; the distance uses income stability. |
| `occupation` | `profile_only` | Occupation is not in the fixture distance. |

## Detailed Profile

| Field | Purpose | Notes |
| --- | --- | --- |
| `individual_income` | `profile_only` | Household income is the current distance input. |
| `tax_basis` | `conditional_context` | Shown only when household income is answered; supplements income interpretation. |
| `income_period` | `conditional_context` | Shown only when household income is answered; supplements income interpretation. |
| `employment_relationship` | `profile_only` | Not in the fixture distance. |
| `assets_burden` | `profile_only` | Not in the fixture distance. |
| `debt_burden` | `profile_only` | Not in the fixture distance. |
| `caregiving` | `conditional_context` | Context for household responsibilities; not in the distance. |
| `consumption` | `profile_only` | Not in the fixture distance. |
| `earners` | `profile_only` | Not in the fixture distance. |
| `protection` | `profile_only` | Not in the fixture distance. |
| `lifecycle` | `profile_only` | Moved to Detailed; context only. |
| Adaptive branches | `conditional_context` | Shown only for gig, self-employed, retired, unemployed, caregiving or housing-instability answers. |

## Why this match

The current `whyMatch` text uses only:

- household income range;
- household size;
- housing burden;
- education;
- income stability.

It does not claim that age, broad region, household structure, occupation, protection or other profile-only fields influence the match.

## Changes made

- `tax_basis` and `income_period` now depend on `household_income` being answered.
- `lifecycle` moved from Basic to Detailed so Basic stays at 12 questions while adding household structure.
- No new Detailed questions were added.

## Limitations

- The fixture distance is not a validated statistical model.
- Profile-only fields may still be useful for the role narrative and future mapping research, but they are not match inputs today.
- Real user testing should confirm that these distinctions are understandable.