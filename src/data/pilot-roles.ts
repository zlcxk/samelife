import type { Archetype } from '../domain/types';

export const SERVICE_ARCHETYPE: Archetype = {
  id: 'archetype-service',
  nameEn: 'County Service Worker',
  nameZh: '县域服务业从业者',
  postcardTitle: 'A Life in a County Town',
  postcardImageUrl: '/images/role-service.jpg',
  postcardImageAlt: 'Illustrative county-town street scene in China',
  domain: 'Service & Care Work',
  region: 'Inland county town',
  occupationTags: ['service', 'care work'],
  lifeStageTags: ['mid career', 'family with children'],
  economyBand: 'lower-middle income',
  summary:
    'A household supported by shop, care and service work in an inland county town.',
  status: 'Published',
  contentVersion: 'sample-archetype-service-2',
  updatedAt: '2026-11-30',
  geographicContext: {
    region: {
      description:
        'Inland county town (illustrative; no specific county is claimed).',
      administrativeLevel: 'County town',
    },
    residence: {
      areaType: 'Older flat near the county center',
      housingType: 'Private rental or family-owned',
      description: 'Near shops, a school and a community clinic.',
    },
    workplace: {
      areaType: 'County commercial street and local care sites',
      industryOrWorkplaceType: 'Retail, cleaning and care',
      description: 'Several small workplaces within the county town.',
    },
    commute: {
      modes: ['walking', 'e-bike'],
      durationRange: '10–20 minutes',
      description: 'Short local trips; the range is illustrative, not measured.',
      isIllustrative: true,
    },
  },
  publicSupport: {
    introduction:
      'Illustrative public-support context for a county service household; local eligibility must be verified.',
    items: [
      {
        category: 'Medical',
        programName: 'Basic medical insurance (employee or resident schemes)',
        status: 'illustrative_scenario',
        description:
          'Coverage depends on employment status and local enrollment rules.',
        eligibilityFactors: ['employment status', 'local enrollment rules', 'contribution record'],
        localityScope: 'Local policy varies',
        limitations: 'No claim that this household is enrolled.',
      },
      {
        category: 'Pension',
        programName: 'Basic pension schemes',
        status: 'illustrative_scenario',
        description:
          'Pension coverage depends on contributions and local rules.',
        eligibilityFactors: ['contribution years', 'employment status'],
        localityScope: 'Local policy varies',
        limitations: 'No claim of actual pension receipt.',
      },
      {
        category: 'Employment',
        programName: 'Public employment services and training',
        status: 'illustrative_scenario',
        description:
          'Public employment services and training programmes exist; access and eligibility vary.',
        localityScope: 'Local service availability varies',
        limitations: 'Not a claim that this household uses the service.',
      },
      {
        category: 'Education',
        programName: 'Compulsory education and local school access',
        status: 'illustrative_scenario',
        description:
          'School access depends on residence and local enrollment rules.',
        eligibilityFactors: ['residence documents', 'local enrollment rules'],
        localityScope: 'Local policy varies',
        limitations: 'No claim of a specific school placement.',
      },
    ],
  },
  lifeProfile: {
    definition:
      'A synthetic sample of households supported by shop, care and service work in an inland county town.',
    inclusion:
      'At least one household member earns income from local retail, food service, cleaning or care work.',
    exclusion:
      'Households with no local service income and no county-town residence.',
    population: 'Illustrative only; no population estimate is claimed.',
    demographics:
      'Mixed ages, often two generations, with school-age children in many households.',
    work:
      'Shop shifts, cleaning, food service, elder care and seasonal service work.',
    income:
      'A modest local wage with limited overtime and occasional informal work.',
    assets: 'Small savings; housing is often family-owned or shared.',
    housing:
      'Older rented flats or family-owned homes near the county center.',
    consumption:
      'Frugal spending; food, schooling and elder care take priority.',
    protection:
      'Public health schemes and partial employer coverage; gaps vary.',
    geography:
      'County towns and surrounding service corridors in inland provinces.',
    mobility:
      'Some workers move between counties and nearby cities for work.',
    limitations:
      'Synthetic fixture; cannot support production mapping or population claims.',
  },
  lifeStory: {
    sections: {
      at_a_glance:
        'A county-town household where shop, cleaning and care shifts set the rhythm of the day. Work is local, but hours are often split and income is modest. This portrait is an illustrative composite, not a single interviewed family.',
      where_home_is:
        'Home is an older flat or a family-owned house near the county center. Shops, a school and a clinic are close, and relatives often live within a short walk. Rooms may be shared across generations, with a small courtyard or balcony used for cooking, drying clothes and keeping bikes.',
      work_and_survival:
        'Work is local and fragmented: a shop shift, a cleaning round or a care visit. Schedules change with the employer and the season, and few jobs offer long contracts. Some workers combine two part-time arrangements, while others cover for a relative’s stall or take short jobs during busy periods.',
      money_and_reality:
        'Income covers everyday food and transport, but school costs, elder care and health expenses absorb most of the margin. Families rely on small savings and nearby support. A single hospital visit or a child’s tutoring fee can force a month of careful choices about travel, meals and repairs.',
      a_day_in_their_life:
        'A shift starts early, with errands and family care fitted around it. Lunch may be at the shop or at home, and the evening is organized around school pickup or an elderly relative. The day ends with a short walk, a phone call and a check on the next day’s schedule.',
      family_and_relationships:
        'Grandparents, parents and children often share care across nearby homes. Responsibilities are practical: who can collect a child, who can visit a clinic, who can cover a shift. The arrangement shifts with work hours, and a relative’s illness can reorganize the whole week.',
      mind_culture_free_time:
        'Free time is small. Nearby markets, family meals and short videos are the main ways to rest and stay connected. A weekly walk or a visit to a relative is a social event, and holidays are marked with a shared meal rather than a long trip.',
      hopes_choices_challenges:
        'The hope is steadier hours, a more predictable income and less anxiety about school and elder-care costs. The constraint is that local service work rarely offers all three at once. Some families invest in a small shop or a certificate that could lead to better-paid work.',
      unexpected_details:
        'The same person may combine shop work with elder care in the same week, or move between a county shop and a nearby city for a short period. A family may keep a room in the county while an adult child works elsewhere, sending money home and returning at festivals.',
      regional_variations:
        'County towns vary with local industry, transport links and proximity to larger cities; service work and public support differ by locality. A town near a highway or a factory cluster offers more shifts, while a remote county depends more on agriculture, family networks and seasonal demand.',
    },
  },
  personas: [
    {
      id: 'persona-lina',
      label: 'Composite Persona',
      name: 'Lina',
      background: 'A shop assistant and part-time elder-care worker in a county town.',
      work: 'Six-day shop shifts with occasional care visits.',
      income: 'A modest base wage plus small care payments.',
      housing: 'Rents a two-room flat near the county center.',
      family: 'One school-age child; parents live nearby.',
      daily: 'Opens the shop, handles school pickup, and visits an elderly neighbor.',
      culture: 'Family meals and short videos are the main leisure.',
      hopes: 'Wants steadier hours and lower school costs.',
      challenges: 'Low wage, school expenses and care responsibilities.',
      evidenceIds: ['svc-ev-1', 'svc-ev-2', 'svc-ev-3'],
    },
    {
      id: 'persona-wei',
      label: 'Illustrative Profile',
      name: 'Wei',
      background:
        'A cleaner and building caretaker who has worked in the county for years.',
      work: 'Cleaning shifts and small repair jobs.',
      income: 'Irregular monthly pay with no overtime.',
      housing: 'Lives in an older family-owned house.',
      family: 'Spouse works locally; an adult child works in a nearby city.',
      daily: 'Starts before offices open and checks on an elderly parent.',
      culture: 'Neighborhood chats and a weekly market.',
      hopes: 'Wants stable pension and fewer health worries.',
      challenges: 'Health, irregular work and the cost of elder care.',
      evidenceIds: ['svc-ev-4', 'svc-ev-5', 'svc-ev-6'],
    },
  ],
  lifeCards: [
    {
      id: 'svc-lc-1',
      title: 'Split shifts',
      body: 'Shop and care work are often split across the day, leaving little continuous rest.',
      contentType: 'research_finding',
      editorialLabel: 'illustrative_detail',
      evidenceId: 'svc-ev-2',
    },
    {
      id: 'svc-lc-2',
      title: 'County housing',
      body: 'Older flats and family homes are common near the county center.',
      contentType: 'composite_scenario',
      editorialLabel: 'illustrative_detail',
      evidenceId: 'svc-ev-3',
    },
    {
      id: 'svc-lc-3',
      title: 'School costs',
      body: 'School fees, tutoring and transport compete with food and care spending.',
      contentType: 'research_finding',
      editorialLabel: 'illustrative_detail',
      evidenceId: 'svc-ev-4',
    },
    {
      id: 'svc-lc-4',
      title: 'Elder care',
      body: 'Care responsibilities often fall on nearby family members.',
      contentType: 'research_finding',
      editorialLabel: 'illustrative_detail',
      evidenceId: 'svc-ev-5',
    },
    {
      id: 'svc-lc-5',
      title: 'Local market',
      body: 'A weekly market is a practical place to buy food and meet neighbors.',
      contentType: 'composite_scenario',
      editorialLabel: 'illustrative_detail',
      evidenceId: 'svc-ev-3',
    },
    {
      id: 'svc-lc-6',
      title: 'Commuting',
      body: 'Some workers commute to nearby towns for service jobs.',
      contentType: 'research_finding',
      editorialLabel: 'illustrative_detail',
      evidenceId: 'svc-ev-6',
    },
  ],
  evidence: [
    {
      id: 'svc-ev-1',
      claim: 'The sample service household income band is illustrative.',
      sourceId: 'source-nbs-2024',
      referenceYear: 2024,
      region: 'Inland county',
      contentType: 'statistical_fact',
      editorialLabel: 'illustrative_detail',
      synthetic: true,
    },
    {
      id: 'svc-ev-2',
      claim: 'Shop and care shifts are often split across the day in this sample.',
      sourceId: 'source-field-notes-2025',
      referenceYear: 2025,
      region: 'Inland county',
      contentType: 'research_finding',
      editorialLabel: 'illustrative_detail',
      synthetic: true,
    },
    {
      id: 'svc-ev-3',
      claim: 'The composite persona describes an older flat near the county center.',
      sourceId: 'source-cfps-2022',
      referenceYear: 2022,
      region: 'Inland county',
      contentType: 'composite_scenario',
      editorialLabel: 'illustrative_detail',
      synthetic: true,
    },
    {
      id: 'svc-ev-4',
      claim: 'School and transport costs shape household budgets in this sample.',
      sourceId: 'source-field-notes-2025',
      referenceYear: 2025,
      region: 'Inland county',
      contentType: 'research_finding',
      editorialLabel: 'illustrative_detail',
      synthetic: true,
    },
    {
      id: 'svc-ev-5',
      claim: 'Nearby family members often share elder care.',
      sourceId: 'source-field-notes-2025',
      referenceYear: 2025,
      region: 'Inland county',
      contentType: 'research_finding',
      editorialLabel: 'illustrative_detail',
      synthetic: true,
    },
    {
      id: 'svc-ev-6',
      claim: 'Service workers may commute between county towns and nearby cities.',
      sourceId: 'source-migration-study-2023',
      referenceYear: 2023,
      region: 'China',
      contentType: 'research_finding',
      editorialLabel: 'illustrative_detail',
      synthetic: true,
    },
  ],
  media: [
    {
      id: 'svc-media-1',
      kind: 'ai_illustration',
      source: 'Generated prototype illustration',
      author: 'SAME LIFE prototype',
      license: 'Prototype-only; not for production',
      scope: 'Illustrative scene only',
      expiresAt: '2027-12-31',
      alt: 'A county-town market street with small shops and shoppers.',
      url: '/images/service-cover.svg',
      synthetic: true,
    },
    {
      id: 'svc-media-2',
      kind: 'ai_illustration',
      source: 'Generated prototype illustration',
      author: 'SAME LIFE prototype',
      license: 'Prototype-only; not for production',
      scope: 'Illustrative scene only',
      expiresAt: '2027-12-31',
      alt: 'Older residential buildings near a county-town center.',
      url: '/images/service-home.svg',
      synthetic: true,
    },
    {
      id: 'svc-media-3',
      kind: 'ai_illustration',
      source: 'Generated prototype illustration',
      author: 'SAME LIFE prototype',
      license: 'Prototype-only; not for production',
      scope: 'Illustrative scene only',
      expiresAt: '2027-12-31',
      alt: 'A shop counter with everyday goods.',
      url: '/images/service-work.svg',
      synthetic: true,
    },
    {
      id: 'svc-media-4',
      kind: 'ai_illustration',
      source: 'Generated prototype illustration',
      author: 'SAME LIFE prototype',
      license: 'Prototype-only; not for production',
      scope: 'Illustrative scene only',
      expiresAt: '2027-12-31',
      alt: 'A road connecting a county town to nearby villages.',
      url: '/images/service-daily.svg',
      synthetic: true,
    },
  ],
  synthetic: true,
};

export const RURAL_ARCHETYPE: Archetype = {
  id: 'archetype-rural',
  nameEn: 'Rural Commuting Household',
  nameZh: '乡村通勤家庭',
  postcardTitle: 'A Life Across Village and Town',
  postcardImageUrl: '/images/role-rural.jpg',
  postcardImageAlt: 'Illustrative rural village scene in China',
  domain: 'Rural & Agricultural Life',
  region: 'Inland agricultural county',
  occupationTags: ['agriculture', 'commuting'],
  lifeStageTags: ['established household', 'multigenerational'],
  economyBand: 'lower income',
  summary:
    'A multigenerational household combining farm work, local commuting and family care.',
  status: 'Published',
  contentVersion: 'sample-archetype-rural-2',
  updatedAt: '2026-11-30',
  geographicContext: {
    region: {
      description:
        'Inland agricultural county (illustrative; no specific county is claimed).',
      administrativeLevel: 'County / village',
    },
    residence: {
      areaType: 'Village family house',
      housingType: 'Self-built family house',
      description:
        'Near fields, a village road and a weekly market; the household may include several generations.',
    },
    workplace: {
      areaType: 'Fields and a township logistics point',
      industryOrWorkplaceType: 'Agriculture and local logistics',
      description:
        'Work is split between the farm and a nearby township.',
    },
    commute: {
      modes: ['walking', 'e-bike', 'bus'],
      durationRange: '20–40 minutes',
      description:
        'Varies by field and township location; the range is illustrative.',
      isIllustrative: true,
    },
  },
  publicSupport: {
    introduction:
      'Illustrative public-support context for a rural commuting household; local eligibility must be verified.',
    items: [
      {
        category: 'Medical',
        programName: 'Rural resident basic medical insurance',
        status: 'illustrative_scenario',
        description:
          'Rural residents may enroll in the resident medical insurance scheme; local rules and contribution levels vary.',
        eligibilityFactors: ['local residence', 'enrollment rules', 'contribution record'],
        localityScope: 'County and village policy varies',
        limitations: 'No claim that this household is enrolled or reimbursed.',
      },
      {
        category: 'Pension',
        programName: 'Rural resident basic pension',
        status: 'illustrative_scenario',
        description:
          'Pension eligibility depends on enrollment, contributions and local rules.',
        eligibilityFactors: ['age', 'contribution record', 'local rules'],
        localityScope: 'Local policy varies',
        limitations: 'No claim of actual pension receipt.',
      },
      {
        category: 'Agriculture',
        programName: 'Agricultural extension and support services',
        status: 'illustrative_scenario',
        description:
          'Public agricultural extension and support services exist; access varies by crop and locality.',
        localityScope: 'County and township services vary',
        limitations: 'Not a claim that this household receives a specific subsidy.',
      },
      {
        category: 'Education',
        programName: 'Compulsory education and local school access',
        status: 'illustrative_scenario',
        description:
          'School access depends on residence, local enrollment rules and transport.',
        eligibilityFactors: ['residence', 'local enrollment rules', 'school catchment'],
        localityScope: 'Local policy varies',
        limitations: 'No claim of a specific school placement.',
      },
    ],
  },
  lifeProfile: {
    definition:
      'A synthetic sample of rural households that combine small-scale farming with commuting to nearby towns.',
    inclusion:
      'Households with farm income and at least one member commuting to local non-farm work.',
    exclusion:
      'Urban households with no agricultural or rural residence tie.',
    population: 'Illustrative only; no population estimate is claimed.',
    demographics:
      'Multigenerational households with older adults and school-age children.',
    work:
      'Seasonal farm work, local construction, transport and small trade.',
    income:
      'A low and seasonal cash income supplemented by remittances.',
    assets: 'Land use rights, a family house and limited savings.',
    housing: 'Self-built family housing in a village or township.',
    consumption:
      'Frugal; food from the farm and spending focused on school and health.',
    protection:
      'Public health schemes and limited pension coverage.',
    geography:
      'Inland agricultural counties and township corridors.',
    mobility:
      'Commuting to nearby towns and seasonal migration.',
    limitations:
      'Synthetic fixture; cannot support production mapping or population claims.',
  },
  lifeStory: {
    sections: {
      at_a_glance:
        'A multigenerational rural household where farm work, commuting and care overlap. The family house is a base for several kinds of work and support, and this portrait is an illustrative composite, not a single interviewed family.',
      where_home_is:
        'Home is a self-built family house in a village or township, near fields and a village road. A weekly market and a bus or e-bike route connect the household to nearby services. The house may hold three generations, with rooms added over time and a yard used for drying grain, parking a scooter and storing tools.',
      work_and_survival:
        'Farm seasons set the year, while local construction, transport or township logistics fill the cash gaps. At least one member often commutes because farm income alone is seasonal. Older relatives tend fields and smaller livestock, and younger adults take short contracts when the harvest slows.',
      money_and_reality:
        'Cash is seasonal. School, health, travel and housing repair costs dominate planning, and remittances from relatives working elsewhere can matter. Families often postpone large purchases until after harvest, and a bad season can turn a planned repair into a loan or a delay.',
      a_day_in_their_life:
        'The day starts with the farm or an early commute and ends with family care. Meals, school runs and errands are arranged around the season and the weather. During planting or harvest, work stretches from first light to dusk; in quieter weeks, the household catches up on repairs, paperwork and visits.',
      family_and_relationships:
        'Three generations often share a house and its costs. Grandparents may provide childcare while younger adults commute or work nearby. Decisions about who works away, who stays with children and who manages the fields are made together, often over a meal rather than a formal plan.',
      mind_culture_free_time:
        'Village visits, markets, family meals and phone calls fill the little free time. Leisure is local and inexpensive. A wedding, a temple fair or a holiday gathering can be the main social event of the month, and neighbors rely on each other for tools, transport and help.',
      hopes_choices_challenges:
        'The hope is a steadier income and family nearby. The constraint is that farm income, local jobs and care responsibilities rarely align neatly. Some households save for a child’s education or a house repair; others want to start a small shop, a delivery route or a livestock business.',
      unexpected_details:
        'A household may farm, run a small shop and commute at the same time; the mix changes with the season and with who is available at home. A grandparent may be the main caregiver for years, then join the harvest when school is out or when adult children return.',
      regional_variations:
        'Land, transport, local services and proximity to towns change the mix of farm and non-farm work. Villages near a county road or a logistics hub have more commuting options, while more remote areas depend on seasonal migration and family networks.',
    },
  },
  personas: [
    {
      id: 'persona-fang',
      label: 'Composite Persona',
      name: 'Fang',
      background: 'A farmer and grandparent caregiver in a village household.',
      work: 'Seasonal field work and small livestock.',
      income: 'Farm sales and remittances from adult children.',
      housing: 'Lives in a self-built family house.',
      family: 'Adult children work in a city; a grandchild lives at home.',
      daily: 'Starts with the fields, then prepares meals and checks schoolwork.',
      culture: 'Village visits and a weekly market.',
      hopes: 'Wants health stability and more family time.',
      challenges: 'Seasonal income and care responsibilities.',
      evidenceIds: ['rural-ev-1', 'rural-ev-2', 'rural-ev-3'],
    },
    {
      id: 'persona-bo',
      label: 'Illustrative Profile',
      name: 'Bo',
      background:
        'A commuter who works in township logistics while helping on the family farm.',
      work: 'Drives and handles parcels; helps with harvests.',
      income: 'A small logistics wage plus farm income.',
      housing: 'Lives with parents in the family house.',
      family: 'Spouse works in a nearby shop; one child.',
      daily: 'Commutes to the township and returns for family dinner.',
      culture: 'Phone videos and nearby town outings.',
      hopes: 'Wants to build a small local business.',
      challenges: 'Travel time, childcare and seasonal cash flow.',
      evidenceIds: ['rural-ev-4', 'rural-ev-5', 'rural-ev-6'],
    },
  ],
  lifeCards: [
    {
      id: 'rural-lc-1',
      title: 'Seasonal harvest',
      body: 'Farm income rises and falls with the harvest and local weather.',
      contentType: 'research_finding',
      editorialLabel: 'illustrative_detail',
      evidenceId: 'rural-ev-2',
    },
    {
      id: 'rural-lc-2',
      title: 'Family house',
      body: 'Many households live in a self-built family house in the village.',
      contentType: 'composite_scenario',
      editorialLabel: 'illustrative_detail',
      evidenceId: 'rural-ev-3',
    },
    {
      id: 'rural-lc-3',
      title: 'Commuting for cash',
      body: 'At least one member often commutes to a township or nearby city for non-farm work.',
      contentType: 'research_finding',
      editorialLabel: 'illustrative_detail',
      evidenceId: 'rural-ev-4',
    },
    {
      id: 'rural-lc-4',
      title: 'Three generations',
      body: 'Grandparents, parents and children often share housing and care.',
      contentType: 'research_finding',
      editorialLabel: 'illustrative_detail',
      evidenceId: 'rural-ev-5',
    },
    {
      id: 'rural-lc-5',
      title: 'Village market',
      body: 'A weekly market is a practical place to buy food and meet neighbors.',
      contentType: 'composite_scenario',
      editorialLabel: 'illustrative_detail',
      evidenceId: 'rural-ev-3',
    },
    {
      id: 'rural-lc-6',
      title: 'School and health costs',
      body: 'School and health costs shape how seasonal cash is planned.',
      contentType: 'research_finding',
      editorialLabel: 'illustrative_detail',
      evidenceId: 'rural-ev-6',
    },
  ],
  evidence: [
    {
      id: 'rural-ev-1',
      claim: 'The sample rural household income band is illustrative.',
      sourceId: 'source-nbs-2024',
      referenceYear: 2024,
      region: 'Inland agricultural county',
      contentType: 'statistical_fact',
      editorialLabel: 'illustrative_detail',
      synthetic: true,
    },
    {
      id: 'rural-ev-2',
      claim: 'Farm work is seasonal in this sample.',
      sourceId: 'source-field-notes-2025',
      referenceYear: 2025,
      region: 'Inland agricultural county',
      contentType: 'research_finding',
      editorialLabel: 'illustrative_detail',
      synthetic: true,
    },
    {
      id: 'rural-ev-3',
      claim: 'The composite persona describes a self-built family house.',
      sourceId: 'source-cfps-2022',
      referenceYear: 2022,
      region: 'Inland agricultural county',
      contentType: 'composite_scenario',
      editorialLabel: 'illustrative_detail',
      synthetic: true,
    },
    {
      id: 'rural-ev-4',
      claim: 'At least one household member commutes to local non-farm work.',
      sourceId: 'source-migration-study-2023',
      referenceYear: 2023,
      region: 'China',
      contentType: 'research_finding',
      editorialLabel: 'illustrative_detail',
      synthetic: true,
    },
    {
      id: 'rural-ev-5',
      claim: 'Three generations often share housing and care.',
      sourceId: 'source-cfps-2022',
      referenceYear: 2022,
      region: 'Inland agricultural county',
      contentType: 'research_finding',
      editorialLabel: 'illustrative_detail',
      synthetic: true,
    },
    {
      id: 'rural-ev-6',
      claim: 'School and health costs shape seasonal cash planning.',
      sourceId: 'source-field-notes-2025',
      referenceYear: 2025,
      region: 'Inland agricultural county',
      contentType: 'research_finding',
      editorialLabel: 'illustrative_detail',
      synthetic: true,
    },
  ],
  media: [
    {
      id: 'rural-media-1',
      kind: 'ai_illustration',
      source: 'Generated prototype illustration',
      author: 'SAME LIFE prototype',
      license: 'Prototype-only; not for production',
      scope: 'Illustrative scene only',
      expiresAt: '2027-12-31',
      alt: 'A rural village road with family homes and fields.',
      url: '/images/rural-cover.svg',
      synthetic: true,
    },
    {
      id: 'rural-media-2',
      kind: 'ai_illustration',
      source: 'Generated prototype illustration',
      author: 'SAME LIFE prototype',
      license: 'Prototype-only; not for production',
      scope: 'Illustrative scene only',
      expiresAt: '2027-12-31',
      alt: 'A township market street with small shops.',
      url: '/images/rural-home.svg',
      synthetic: true,
    },
    {
      id: 'rural-media-3',
      kind: 'ai_illustration',
      source: 'Generated prototype illustration',
      author: 'SAME LIFE prototype',
      license: 'Prototype-only; not for production',
      scope: 'Illustrative scene only',
      expiresAt: '2027-12-31',
      alt: 'A road connecting a village to a nearby township.',
      url: '/images/rural-work.svg',
      synthetic: true,
    },
    {
      id: 'rural-media-4',
      kind: 'ai_illustration',
      source: 'Generated prototype illustration',
      author: 'SAME LIFE prototype',
      license: 'Prototype-only; not for production',
      scope: 'Illustrative scene only',
      expiresAt: '2027-12-31',
      alt: 'A family courtyard beside fields and a village house.',
      url: '/images/rural-daily.svg',
      synthetic: true,
    },
  ],
  synthetic: true,
};