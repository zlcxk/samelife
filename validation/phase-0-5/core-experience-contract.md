# Core experience contract — Phase A/C alignment

Source: [`SAME_LIFE_Core_Experience_Social_Mapping_PRD_v0.2.md`](../../SAME_LIFE_Core_Experience_Social_Mapping_PRD_v0.2.md)
Decision: [DR-010](../../specs/decisions/010-core-experience-and-mapping-contract.md)
Status: engineering alignment implemented; real role research and user testing pending.

## Product promise and journey

**Your life, placed in another society.**

`Home → Basic Assessment → Mapping Result → China Role Story → Personas → Optional Detailed Assessment → Refined Mapping → Postcard / Share`

The Atlas remains independently browsable.

## Basic Assessment audit

| Question ID | Dimension | PRD coordinate | Group |
| --- | --- | --- | --- |
| `geography` | geography | settlement / urban-suburban-rural | Basic |
| `us_region` | geography | broad region | Basic |
| `age_band` | lifeCircumstances | age band / life stage | Basic |
| `household_size` | household | household composition | Basic |
| `household_income` | income | household income band | Basic |
| `income_stability` | income | employment/income stability | Basic |
| `employment_status` | employment | employment status | Basic |
| `occupation` | employment | broad occupation | Basic |
| `housing_tenure` | housing | housing situation | Basic |
| `housing_burden` | housing | housing burden | Basic |
| `education` | education | education level | Basic |
| `lifecycle` | lifeCircumstances | life stage | Basic |

Basic Assessment remains 12 questions.
`earners` and `protection` moved to Detailed. Other Detailed questions cover personal income, tax basis, income period, employment relationship, assets/debt burden, caregiving, consumption and adaptive branches.

### Known gaps

- `age_band` and `us_region` are stored in the normalized profile but are not yet used in the fixture distance.
- The fixture mapping still compares income, household size, housing burden, education and income stability.
- Real user testing must determine whether the basic question set is understandable and can be completed in 2–3 minutes.

## Mapping Result contract

Required result fields:

1. Primary role.
2. `whyMatch`: strong comparable dimensions, key differences/missing information and non-comparable dimensions.
3. `confidenceBasis`: `Strong basis`, `Moderate basis` or `Exploratory`.
4. Similar, different and non-comparable dimension groups.
5. Material differences and missing-information notes.
6. Role visual preview and route to the role story.
7. No similarity percentage, personal-counterpart claim or migration prediction.

At most one alternative is shown, and only for a meaningful trade-off.

## Role template and editorial labels

Target role fields from the PRD:

| Field | Current implementation |
| --- | --- |
| role_id | `Archetype.id` |
| name | `nameEn` / `nameZh` |
| short_description | `summary` |
| group_definition | `lifeProfile.definition` / inclusion / exclusion |
| typical_context | `region`, `lifeStageTags`, `domain` |
| socioeconomic_profile | `lifeProfile` + candidate ranges |
| work_and_income | `lifeProfile.work` / `income` |
| housing | `lifeProfile.housing` |
| household | `lifeProfile.demographics` + personas |
| daily_life | `lifeStory` sections |
| pressures / aspirations | Life Story sections |
| internal_variations | 2 Composite Personas |
| images | `media` |
| story | `lifeStory` |
| mapping_features | `CandidateGroup` dimensions |
| evidence_notes | `evidence` + source records |
| confidence | candidate data/content confidence |
| updated_at | `Archetype.updatedAt` |

Editorial labels:

- **Supported fact**: statistical or research-backed claim.
- **Reasoned synthesis**: cautious interpretation across evidence.
- **Illustrative detail**: fictional or composite material used to make the story tangible.

### Pilot roles

Three illustrative pilot roles are published:

| Role | Domain | Content status |
| --- | --- | --- |
| Factory Shift Worker Household | Industrial & Skilled Labor | Synthetic; 2 personas, 6 life cards, 4 images |
| County Service Worker | Service & Care Work | Synthetic; 2 personas, 6 life cards, 4 images |
| Rural Commuting Household | Rural & Agricultural Life | Synthetic; 2 personas, 6 life cards, 4 images |

Each life card and evidence item carries `Supported fact`, `Reasoned synthesis` or `Illustrative detail`.
Each role has a last-edited date.

### Known gaps

- The three pilot roles are illustrative/synthetic, not researched roles; the PRD's real research and source-note packs are pending.
- The current images are prototype-only Unsplash placeholders with unverified production rights.
- No real role research, source-note pack or user story test has been completed.

## Phase status

| Phase | Status |
| --- | --- |
| A — Core model alignment | Engineering contract implemented; research review pending |
| B — Pilot China role library | Three illustrative pilot roles implemented; real research and source packs pending |
| C — Basic assessment and mapping refinement | Implemented for fixture mapping; user testing pending |
| D — Detailed assessment | Conditional branches exist; value testing pending |
| E — End-to-end validation | Pending |

This document is a contract and gap audit, not evidence that the pilot role library or user validation is complete.