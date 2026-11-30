# SAME LIFE --- Core Experience & Social Mapping PRD

-   Version: v0.2
-   Status: Draft for product alignment
-   Date: 2026-11-30
-   Product stage: Phase 0.5 validation / core experience refinement

------------------------------------------------------------------------

## 1. Product Direction

### 1.1 Product definition

SAME LIFE helps a person understand where they sit within the
socioeconomic structure of their home country, then maps that position
to a comparable social group in China. The user explores how people in
that Chinese group may live, through a coherent role profile, composite
personas, stories, and images.

The product is not: - A cost-of-living or currency calculator. - A
job-title translation tool. - A personality quiz. - A social research
database or data-management platform. - A general-purpose web crawler or
content aggregation service.

### 1.2 Core promise

**Your life, placed in another society.**

The product should help users answer: 1. Where do I sit in my own
society? 2. Which Chinese social group is structurally comparable to me?
3. What might everyday life look like for people in that group? 4. In
what ways are our lives similar, and where are they fundamentally
different?

### 1.3 Product priorities

Priority order: 1. User profile and socioeconomic coordinate model. 2.
Mapping logic and explainable result. 3. China social archetype library.
4. Basic and detailed assessment experience. 5. Storytelling,
photography, and shareable result presentation. 6. Lightweight source
notes and editorial controls.

Do not prioritize building crawler infrastructure, a complex review CMS,
a general evidence graph, autonomous agents, or a large analytics
platform.

------------------------------------------------------------------------

## 2. Product Principles

1.  **Social position, not job-title equivalence.** A role is matched
    through multiple socioeconomic dimensions, not occupation name
    alone.
2.  **A coherent social group, not a synthetic statistical average.** Do
    not combine unrelated marginal statistics into a fictional
    population that does not exist.
3.  **Narrative completeness.** A role should feel like a plausible,
    understandable life context, not a collection of disconnected facts.
4.  **Truthful foundations, illustrative details.** Structural claims
    and key facts need credible support. Individual names, composite
    characters, and selected narrative details may be fictionalized when
    clearly treated as illustrative.
5.  **Similarity with differences.** Results must explain both
    comparable dimensions and important differences; do not imply two
    countries are identical.
6.  **Progressive disclosure.** Basic assessment should be quick.
    Detailed assessment should improve precision without making the
    first experience burdensome.
7.  **No false precision.** Do not show unsupported match percentages or
    claim statistical equivalence where data cannot support it.
8.  **Human editorial judgment.** AI may help research, draft, organize,
    and generate visual concepts, but the product team owns final role
    coherence and factual claims.

------------------------------------------------------------------------

## 3. Core User Journey

`Home → Basic Assessment → Mapping Result → China Role Story → Explore Role / Personas → Optional Detailed Assessment → Refined Mapping → Postcard / Share`

The Atlas remains independently browsable. Users do not need to complete
an assessment before exploring China roles.

### 3.1 Home

Purpose: - Explain the product in one clear statement. - Show the value
of discovering a comparable life in China. - Offer two clear actions:
start assessment and explore China Atlas. - Use strong editorial imagery
and concise copy.

Avoid: - Long methodological explanations on the hero. - Repeated
disclaimers and gray microcopy. - Decorative numbering and redundant
labels. - Explaining internal data methodology before users understand
the product.

### 3.2 Basic Assessment

Target completion time: approximately 2--3 minutes.

The basic assessment should collect only the minimum dimensions required
to produce a useful first mapping.

Recommended dimensions: - Age range / life stage. - Country and broad
region. - Household composition. - Education level. - Employment status
and broad occupation category. - Personal or household income band, with
clear distinction. - Housing situation. - Employment stability. - Broad
urban / suburban / rural context, where relevant.

Rules: - Prefer ranges and categorical answers over exact sensitive
values. - Allow "not sure" and "prefer not to say". - Explain why a
question matters only when necessary. - Do not ask the same concept
twice in different wording. - Avoid forcing users to provide every
field. - Missing answers reduce mapping granularity; they do not imply a
lower status.

Output: - A provisional home-country socioeconomic profile. - A mapping
result with a confidence/coverage explanation. - A clear invitation to
add detail if the user wants a more refined result.

### 3.3 Detailed Assessment

Target completion time: approximately 5--8 additional minutes, optional.

Purpose: Improve the quality of the socioeconomic profile and
distinguish users who appear similar in the basic assessment but have
materially different living conditions.

Potential dimensions: - Income composition and household contribution. -
Housing cost / mortgage / rent burden. - Household dependents and care
responsibilities. - Employment contract, working hours, and job
security. - Public benefits and social protection. - Savings / debt
pressure, using broad bands where appropriate. - Regional cost and
opportunity context. - Household assets only where they materially
improve mapping.

Rules: - Ask follow-up questions conditionally; do not show every
question to every user. - Do not turn the detailed assessment into a
financial audit. - Use progressive disclosure and show completion
progress. - Let users skip any question. - Explain what additional
detail changes in the result. - Do not imply that more disclosure is
always better.

Output: - Updated socioeconomic profile. - Refined mapping and a clear
explanation of what changed. - Side-by-side view of basic and refined
results where useful.

### 3.4 Mapping Result

The result must be the emotional and intellectual payoff of the
assessment.

Required content: 1. Primary matched Chinese social group. 2. Short
explanation of why the match was selected. 3. Comparable dimensions. 4.
Important differences between the user's society and China. 5.
Confidence / profile coverage explanation in plain language. 6. A strong
visual preview of the matched role. 7. A route into the full role story.

Do not: - Present an unsupported similarity percentage. - Claim that one
individual in China is the user's exact counterpart. - Hide major
differences behind a single score. - Return several loosely related
matches without explaining the trade-off.

Prefer one primary match. Show one alternative only when it represents a
meaningful, explainable trade-off.

### 3.5 China Role Story

This is a core product asset, not a secondary detail page.

Each role should provide a coherent account of: - Who belongs to this
social group? - Where do they typically live? - What kinds of work and
employment arrangements are common? - What does household income
generally look like, and what are its sources? - What housing conditions
are typical? - Who lives together and what family responsibilities
exist? - What does a normal working day look like? - How do people
spend, save, and make consumption decisions? - What are the pressures,
compromises, and opportunities? - What do people hope to change in the
next few years?

The story should connect these elements into a readable narrative. It
should not read like a statistical report or a checklist.

Each role should include: - An editorial introduction. - A
representative life context. - A day-in-the-life narrative. - Housing
and neighborhood context. - Work and income context. - Family and
relationships. - Consumption and leisure. - Pressures and trade-offs. -
Aspirations and future outlook. - Key similarities and differences
relative to the mapped user.

### 3.6 Composite Personas

A role may contain 2--3 illustrative personas to show internal
diversity.

Each persona should: - Represent a plausible variation within the role's
boundaries. - Have a coherent household, work, housing, and life
context. - Be clearly identified as a composite / illustrative
character. - Avoid being presented as a real interviewee. - Avoid using
a fictional anecdote as proof of a population-level claim.

Personas are not separate archetypes. They make variation within one
archetype understandable.

### 3.7 Atlas

Atlas is a browsable library of Chinese social groups.

Users should be able to browse by meaningful dimensions such as: - Life
stage. - Employment and occupation group. - Region and settlement
type. - Household structure. - Broad socioeconomic position.

Do not overbuild filters. Start with a small number that help users
discover relevant lives.

Each card should communicate: - Role name. - A concise human
description. - Region / setting. - A strong representative image. - A
clear route to the full story.

### 3.8 Postcard

Postcard should turn the mapping result into a visually compelling,
easy-to-share artifact.

It should communicate: - The user's broad profile context. - The matched
China role. - One memorable insight or contrast. - Product identity and
a route back to the experience.

Sharing is a supporting growth feature, not a substitute for a valuable
mapping result.

------------------------------------------------------------------------

## 4. China Social Role Library

### 4.1 Role library objective

Build a curated set of Chinese social roles that is: - Broad enough to
represent materially different ways of life. - Deep enough that each
role has a coherent and engaging story. - Structured enough to support
mapping. - Visually rich enough to make users want to explore. - Honest
about what is known, estimated, and illustrative.

The initial goal is not to maximize role count. It is to prove that a
small number of roles can be researched and presented at high quality.

### 4.2 Role taxonomy

The role taxonomy should cover multiple axes rather than use occupation
alone.

Suggested axes: - Life stage: young adult, family formation, established
household, later life. - Employment: salaried professional,
public-sector employee, manufacturing worker, service worker,
platform/gig worker, self-employed, small business owner, agricultural
worker, unemployed / out of labor force, retired. - Settlement: major
metropolitan area, regional city, county town, township, rural area. -
Household: single, couple, couple with children, multigenerational,
single parent, older adult household. - Socioeconomic position: relative
income, employment security, housing position, education, household
obligations, and access to services.

These axes are descriptive dimensions, not a rigid hierarchy.

### 4.3 Initial role coverage

Select a small pilot library of approximately 6--8 roles. The final
selection should be based on mapping usefulness and available evidence,
not on a desire to represent every occupation immediately.

A possible pilot mix: 1. Urban professional renter / early-career
household. 2. Established dual-income urban family. 3. County-town
manufacturing worker household. 4. Urban service-sector worker. 5.
Platform / flexible-work household. 6. Small business or self-employed
household. 7. Rural or township agricultural household. 8. Older adult /
retired household.

Do not treat these as final role definitions. Research must determine
whether each is a coherent, distinguishable group.

### 4.4 Role data model

Each role should have a compact, product-oriented structure:

  Field                   Description
  ----------------------- -------------------------------------------
  role_id                 Stable identifier
  name                    User-facing role name
  short_description       One-sentence introduction
  group_definition        Who is included and excluded
  typical_context         Region, settlement, life stage, household
  socioeconomic_profile   Relevant dimensions and ranges
  work_and_income         Work pattern and income structure
  housing                 Tenure, housing type, cost context
  household               Family composition and responsibilities
  daily_life              Workday, commuting, consumption, leisure
  pressures               Common constraints and trade-offs
  aspirations             Goals and expectations
  internal_variations     2--3 persona directions
  images                  Hero and supporting visual assets
  story                   Complete editorial narrative
  mapping_features        Dimensions used by the mapping model
  evidence_notes          Lightweight references and caveats
  confidence              Overall content confidence and known gaps
  updated_at              Last editorial update

Avoid building a general-purpose evidence graph or complex
source-management schema in this phase.

### 4.5 Truth and fictionalization rules

The product may fictionalize: - Persona names. - Composite
biographies. - Representative day-in-the-life scenes. - Dialogue and
small narrative details, if clearly illustrative. - Image subjects
created specifically as illustrative representations.

The product must not fictionalize and present as fact: - Population
distributions. - Income or housing statistics. - Employment rates. -
Geographic prevalence. - Typicality claims. - Direct quotations or
real-person experiences. - The existence of a real interview or real
photograph.

Use three simple editorial labels internally: - **Supported fact:**
backed by credible research or data. - **Reasoned synthesis:** a
cautious interpretation combining multiple pieces of evidence. -
**Illustrative detail:** fictional or composite material used to make
the story tangible.

User-facing labels should be minimal and natural. The product should not
overwhelm the story with methodology notes, but must not mislead users
into believing a fictional composite is a real person.

### 4.6 Images and visual storytelling

Images are a major part of the role experience.

For each pilot role, target: - 1 hero image. - 3--5 supporting images
covering home, work, neighborhood, family or leisure. - Optional
persona-specific images where they add meaningful distinction.

Image sources may include: - Properly licensed editorial / stock
photography. - Commissioned photography. - AI-generated illustrative
images. - Other images for which the project has the required usage
rights.

AI-generated images can depict illustrative scenes, but must not be used
as evidence that a specific real-world person, workplace, home, or event
exists.

Visual direction: - Documentary and observational rather than glossy
advertising. - Specific environments and everyday details. - Respectful
representation; avoid poverty spectacle and stereotypes. - Consistent
image treatment across the role library. - Prefer images that
communicate a lived context, not generic cultural symbols.

------------------------------------------------------------------------

## 5. User Profile and Socioeconomic Coordinate Model

### 5.1 Objective

Represent the user's relative socioeconomic position in their
home-country context using a small set of meaningful dimensions.

The profile is not a judgment of personal worth, success, or lifestyle
quality.

### 5.2 Core dimensions

The initial model should consider: 1. Life stage and age band. 2.
Education. 3. Employment type and stability. 4. Personal income and
household income, kept distinct. 5. Household composition and
dependents. 6. Housing tenure and housing burden. 7. Settlement /
regional context. 8. Social protection and benefits, where comparable.
9. Household financial pressure, where relevant.

Not every dimension must be asked in the basic assessment. Some can be
inferred only at broad resolution or collected in the detailed
assessment.

### 5.3 Coordinate model

The coordinate model should not collapse all dimensions into a single
universal social-class score.

Instead: - Maintain a multidimensional profile. - Use context-specific
normalization within the user's country. - Distinguish individual income
from household resources. - Account for household size and dependents. -
Treat housing position and employment security as distinct from
income. - Preserve regional context where it materially changes
interpretation. - Record missingness and uncertainty.

### 5.4 Mapping method

The first mapping model should be interpretable and testable.

Recommended approach: 1. Convert answers into normalized categorical or
ordinal features. 2. Separate hard constraints from soft similarity
dimensions. 3. Compare the user's profile with defined Chinese role
ranges / distributions. 4. Apply dimension weights based on product
rationale and evidence, not arbitrary convenience. 5. Produce a primary
role and an explanation of the strongest contributing dimensions. 6.
Identify material mismatches and avoid hiding them. 7. Reduce confidence
when key dimensions are missing or the role evidence is weak.

Do not claim statistical equivalence unless the underlying data supports
it. If only role-level ranges are available, describe the result as a
reasoned comparison rather than a statistically validated match.

### 5.5 Confidence and explanation

Use plain-language confidence categories: - Strong basis: key dimensions
are available and the role definition is well supported. - Moderate
basis: useful comparison, but some dimensions are missing or weakly
supported. - Exploratory: the result is a starting point for discovery,
not a reliable equivalence claim.

Do not display a numeric match percentage until calibrated against
suitable data and validation.

------------------------------------------------------------------------

## 6. Assessment Design

### 6.1 Basic vs detailed assessment

Basic assessment answers: "Can we create a useful first comparison with
a small number of questions?"

Detailed assessment answers: "What additional information materially
improves or changes the mapping?"

Every detailed question must have a reason to exist: - Which mapping
dimension does it improve? - Does it distinguish otherwise similar
profiles? - Will the result explain what changed after the answer?

Remove questions that do not materially affect profile representation or
mapping.

### 6.2 Question design requirements

-   Use plain language.
-   Avoid double-barreled questions.
-   Make answer options mutually understandable.
-   Use ranges where exact values are unnecessary.
-   Keep personal income and household income separate.
-   Explain unfamiliar concepts inline.
-   Allow skip / prefer not to say as distinct states where analytically
    useful.
-   Avoid collecting sensitive detail without a clear product benefit.
-   Support mobile-first interaction.

### 6.3 Assessment validation

Test with real target users: - Completion time. - Question
comprehension. - Abandonment points. - Skip and prefer-not-to-say
rates. - Perceived intrusiveness. - Whether users recognize themselves
in the resulting profile. - Whether detailed questions improve the
result enough to justify the extra effort.

Do not equate completion rate with question quality. A user may complete
a confusing questionnaire without understanding it.

------------------------------------------------------------------------

## 7. Result Quality and Product Validation

The key validation question is not whether the application runs. It is
whether users find the mapping meaningful and the China role compelling.

### 7.1 Core hypotheses

H1. Users understand the product promise without a long methodological
explanation.

H2. The basic assessment can collect enough information for a meaningful
first profile.

H3. Users recognize the home-country profile as a plausible
representation of their position.

H4. The mapping result feels reasonable and explainable, even when it is
not an exact equivalence.

H5. The China role story is engaging, coherent, and specific enough to
sustain exploration.

H6. The detailed assessment materially improves the profile or mapping
for a meaningful subset of users.

H7. Images and narrative increase curiosity and emotional engagement
without creating stereotypes or false impressions.

### 7.2 Research activities

Prioritize: 1. Moderated concept interviews. 2. Basic assessment
usability tests. 3. Mapping result comprehension tests. 4. Role story
comprehension and engagement tests. 5. Detailed assessment value tests.

Keep analytics lightweight. Use a small set of events to understand
funnel behavior; do not build a full analytics platform.

### 7.3 Success signals

-   Users can explain the product in their own words.
-   Users understand the distinction between social-position mapping and
    job matching.
-   Users consider the basic profile broadly representative.
-   Users can explain why a Chinese role was selected.
-   Users want to read more about the matched role.
-   Users can distinguish supported group-level claims from illustrative
    persona details.
-   Detailed questions improve the result enough that users understand
    why they were asked.

------------------------------------------------------------------------

## 8. Lightweight Research and Content Workflow

The team does not need to build a crawler, search engine, autonomous
research agent, complex review CMS, or comprehensive provenance
platform.

Use existing AI coding / research tools and web search capabilities to
discover information.

A lightweight workflow: 1. Define a role research brief using the role
template. 2. Search for relevant statistics, studies, reports,
journalism, and first-person accounts. 3. Read the original sources
where accessible. 4. Extract only information needed to define the group
and tell its story. 5. Cross-check important quantitative claims and
material narrative claims. 6. Draft the role profile and story. 7. Mark
statements as supported fact, reasoned synthesis, or illustrative
detail. 8. Conduct a focused editorial review. 9. Add a short source
note and usage note to the role record.

Keep source notes simple: - Source title and publisher. - URL. -
Publication / data year. - What claim or story element it supports. -
Important limitation. - Known usage restriction, if any.

Do not require every sentence to have a formal evidence graph entry. Do
not block internal exploration merely because a source's downstream
publication rights are not yet established. Before external publication
or use of restricted material, confirm the applicable permissions and
handling conditions.

------------------------------------------------------------------------

## 9. Scope and Non-goals

### In scope

-   Core user profile model.
-   Basic assessment redesign and validation.
-   Detailed assessment redesign and conditional logic.
-   Mapping model refinement and explanation.
-   China role taxonomy and pilot role library.
-   Complete role stories and composite personas.
-   Image direction and pilot image assets.
-   Mapping result and role detail experience.
-   Atlas browsing improvements.
-   Lightweight research templates and source notes.
-   Focused user testing.

### Out of scope

-   General-purpose web crawler.
-   Search engine or web-scale indexing infrastructure.
-   Autonomous multi-agent research platform.
-   Complex evidence graph / knowledge graph.
-   Full-scale content management system.
-   Enterprise-grade editorial workflow and RBAC.
-   Large analytics warehouse.
-   Fully automated fact approval or publishing.
-   Expanding every assessment dimension before testing the basic model.
-   Large role-library expansion before pilot quality is proven.

------------------------------------------------------------------------

## 10. Delivery Plan

### Phase A --- Core model alignment

Deliverables: - Confirm product promise and core journey. - Define
socioeconomic dimensions and coordinate model. - Review basic and
detailed question sets. - Define mapping input/output contract. - Define
role template and editorial rules.

Acceptance: - Every assessment question maps to a profile dimension. -
Every mapping feature has a clear rationale. - The product can explain
why a role was selected. - No unsupported precision is shown.

### Phase B --- Pilot China role library

Deliverables: - Select 3 pilot roles with materially different
socioeconomic contexts. - Complete role definitions. - Write full
narrative stories. - Create 2 illustrative personas per role. - Prepare
4--6 suitable images per role. - Add concise source and limitation
notes.

Acceptance: - Each role has a coherent group definition. - The story
covers work, income, housing, household, daily life, pressure, and
aspirations. - Fictionalized elements are not confused with population
facts. - Images fit the role and have a clear usage basis. - Roles are
distinguishable enough to support mapping.

### Phase C --- Basic assessment and mapping refinement

Deliverables: - Refine basic questions and answer options. - Implement /
refine the multidimensional profile. - Refine candidate role matching. -
Improve mapping explanations. - Connect result page to the role story.

Acceptance: - Basic assessment can be completed in approximately 2--3
minutes in usability testing. - Users understand the questions. -
Mapping results are explainable. - Missing information reduces precision
rather than producing misleading certainty.

### Phase D --- Detailed assessment

Deliverables: - Identify which profile dimensions remain ambiguous after
basic assessment. - Add conditional follow-up questions. - Recompute
profile and mapping. - Explain what changed.

Acceptance: - Detailed questions materially improve the profile or
mapping. - Users understand why the additional questions matter. - The
detailed flow remains optional.

### Phase E --- End-to-end validation

Deliverables: - Test the complete journey with target users. - Compare
basic and detailed mapping comprehension. - Test role story
engagement. - Review image and narrative interpretation. - Decide Go /
Revise / Stop for the next product stage.

Acceptance: - The core value proposition is understood. - The role
library is compelling and credible. - The assessment is usable. - The
mapping is explainable and appropriately qualified. - The next
investment decision is based on user evidence.

------------------------------------------------------------------------

## 11. Recommended Immediate Backlog

  -----------------------------------------------------------------------
  ID                      Task                    Priority
  ----------------------- ----------------------- -----------------------
  SL-CORE-01              Freeze the product      P0
                          promise and core        
                          journey                 

  SL-CORE-02              Audit every basic       P0
                          question against        
                          mapping dimensions      

  SL-CORE-03              Define the              P0
                          socioeconomic profile   
                          schema                  

  SL-CORE-04              Define role template    P0
                          and truth /             
                          illustrative labels     

  SL-CORE-05              Select three pilot      P0
                          China social roles      

  SL-CORE-06              Research and write the  P0
                          first complete role     
                          story                   

  SL-CORE-07              Produce image direction P1
                          and first role image    
                          set                     

  SL-CORE-08              Refine mapping          P1
                          explanation and         
                          confidence              

  SL-CORE-09              Redesign detailed       P1
                          assessment as           
                          conditional follow-up   

  SL-CORE-10              Run basic assessment    P1
                          and role-story          
                          usability tests         

  SL-CORE-11              Validate whether        P1
                          detailed assessment     
                          changes results         

  SL-CORE-12              Test end-to-end journey P1
                          and make phase decision 
  -----------------------------------------------------------------------

------------------------------------------------------------------------

## 12. Product Decision

The next development cycle should not build an information-intelligence
platform.

It should prove one complete, high-quality experience:

**A user answers a small number of meaningful questions → receives a
plausible socioeconomic profile → is mapped to a coherent Chinese social
group → discovers a vivid, well-written, visually compelling account of
that group's life → can add detail to refine the mapping.**

If this experience is not compelling, more crawlers, sources,
dashboards, review workflows, or role records will not solve the core
product problem.

The success of the next phase is measured by the quality of the profile,
mapping, role library, and user experience---not by the volume of
collected information or the complexity of internal tooling.
