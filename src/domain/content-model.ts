import type {
  Archetype,
  CompositePersona,
  ContentIssue,
  ContentType,
  EditorialLabel,
  LifeStorySectionId,
  SourceRecord,
} from './types';

export const LIFE_STORY_SECTIONS: { id: LifeStorySectionId; label: string }[] = [
  { id: 'at_a_glance', label: 'A Life at a Glance' },
  { id: 'where_home_is', label: 'Where Home Is' },
  { id: 'work_and_survival', label: 'Work & Survival' },
  { id: 'money_and_reality', label: 'Money & Reality' },
  { id: 'a_day_in_their_life', label: 'A Day in Their Life' },
  { id: 'family_and_relationships', label: 'Family & Relationships' },
  { id: 'mind_culture_free_time', label: 'Mind, Culture & Free Time' },
  { id: 'hopes_choices_challenges', label: 'Hopes, Choices & Challenges' },
  { id: 'unexpected_details', label: 'Unexpected Details' },
  { id: 'regional_variations', label: 'Regional Variations' },
];

const LIFE_PROFILE_FIELDS = [
  'definition',
  'inclusion',
  'exclusion',
  'population',
  'demographics',
  'work',
  'income',
  'assets',
  'housing',
  'consumption',
  'protection',
  'geography',
  'mobility',
  'limitations',
] as const;

const PERSONA_FIELDS = [
  'background',
  'work',
  'income',
  'housing',
  'family',
  'daily',
  'culture',
  'hopes',
  'challenges',
] as const;

const CONTENT_TYPES: ContentType[] = [
  'statistical_fact',
  'research_finding',
  'real_case',
  'composite_scenario',
];

export const CONTENT_TYPE_LABELS: Record<ContentType, string> = {
  statistical_fact: 'Statistical fact',
  research_finding: 'Research finding',
  real_case: 'Real case',
  composite_scenario: 'Composite scenario',
};

export const EDITORIAL_LABELS: EditorialLabel[] = [
  'supported_fact',
  'reasoned_synthesis',
  'illustrative_detail',
];

export const EDITORIAL_LABEL_LABELS: Record<EditorialLabel, string> = {
  supported_fact: 'Supported fact',
  reasoned_synthesis: 'Reasoned synthesis',
  illustrative_detail: 'Illustrative detail',
};

const STIGMATIZING_TERMS = ['loser', 'low class', 'failed', 'inferior', 'subhuman'];

function isNonEmpty(value: string): boolean {
  return value.trim().length > 0;
}

function validatePersona(
  persona: CompositePersona,
  evidenceIds: Set<string>,
  index: number,
): ContentIssue[] {
  const issues: ContentIssue[] = [];
  const path = `personas[${index}]`;
  if (persona.label !== 'Composite Persona' && persona.label !== 'Illustrative Profile') {
    issues.push({ path: `${path}.label`, message: 'Persona must be labeled as composite or illustrative.' });
  }
  if (!isNonEmpty(persona.name)) {
    issues.push({ path: `${path}.name`, message: 'Persona needs a virtual name.' });
  }
  for (const field of PERSONA_FIELDS) {
    if (!isNonEmpty(persona[field])) {
      issues.push({ path: `${path}.${field}`, message: `Persona is missing ${field}.` });
    }
  }
  if (persona.evidenceIds.length === 0) {
    issues.push({ path: `${path}.evidenceIds`, message: 'Persona needs evidence items.' });
  }
  for (const evidenceId of persona.evidenceIds) {
    if (!evidenceIds.has(evidenceId)) {
      issues.push({ path: `${path}.evidenceIds`, message: `Unknown evidence item ${evidenceId}.` });
    }
  }
  return issues;
}

export function validateArchetype(
  archetype: Archetype,
  sources: SourceRecord[] = [],
): ContentIssue[] {
  const issues: ContentIssue[] = [];
  const sourceIds = new Set(sources.map((source) => source.id));
  const sourceById = new Map(sources.map((source) => [source.id, source]));
  const evidenceById = new Map(archetype.evidence.map((evidence) => [evidence.id, evidence]));
  const evidenceIds = new Set(archetype.evidence.map((evidence) => evidence.id));

  if (!isNonEmpty(archetype.nameEn) || !isNonEmpty(archetype.nameZh)) {
    issues.push({ path: 'name', message: 'Archetype needs English and Chinese names.' });
  }
  if (!isNonEmpty(archetype.region)) {
    issues.push({ path: 'region', message: 'Archetype needs a region for Atlas filters.' });
  }
  if (!isNonEmpty(archetype.updatedAt)) {
    issues.push({ path: 'updatedAt', message: 'Archetype needs a last-edited date.' });
  }

  if (archetype.geographicContext) {
    const geo = archetype.geographicContext;
    if (!isNonEmpty(geo.region.description)) {
      issues.push({ path: 'geographicContext.region.description', message: 'Region description is required.' });
    }
    if (!isNonEmpty(geo.residence.areaType) || !isNonEmpty(geo.residence.description)) {
      issues.push({ path: 'geographicContext.residence', message: 'Residence area and description are required.' });
    }
    if (!isNonEmpty(geo.workplace.areaType) || !isNonEmpty(geo.workplace.description)) {
      issues.push({ path: 'geographicContext.workplace', message: 'Workplace area and description are required.' });
    }
    if (geo.commute.modes.length === 0 || !isNonEmpty(geo.commute.description)) {
      issues.push({ path: 'geographicContext.commute', message: 'Commute modes and description are required.' });
    }
    if (geo.commute.durationRange && geo.commute.isIllustrative !== true) {
      issues.push({
        path: 'geographicContext.commute.durationRange',
        message: 'Commute duration needs a source or an illustrative flag.',
      });
    }
  }

  if (archetype.publicSupport) {
    const statuses = ['system_available', 'potentially_applicable', 'illustrative_scenario'];
    archetype.publicSupport.items.forEach((item, index) => {
      if (!isNonEmpty(item.category) || !isNonEmpty(item.programName) || !isNonEmpty(item.description)) {
        issues.push({ path: `publicSupport.items[${index}]`, message: 'Public support item needs category, name and description.' });
      }
      if (!statuses.includes(item.status)) {
        issues.push({ path: `publicSupport.items[${index}].status`, message: 'Invalid public support status.' });
      }
      if (item.status === 'potentially_applicable' && !item.eligibilityFactors?.length && !item.limitations) {
        issues.push({
          path: `publicSupport.items[${index}]`,
          message: 'Potentially applicable support needs eligibility factors or limitations.',
        });
      }
      if (item.status === 'illustrative_scenario' && !item.limitations) {
        issues.push({
          path: `publicSupport.items[${index}].limitations`,
          message: 'Illustrative scenario needs a limitation note.',
        });
      }
      const linkedEvidence = item.evidenceIds ?? [];
      for (const evidenceId of linkedEvidence) {
        if (!evidenceById.has(evidenceId)) {
          issues.push({
            path: `publicSupport.items[${index}].evidenceIds`,
            message: `Unknown evidence item ${evidenceId}.`,
          });
        }
      }
      if (item.status !== 'illustrative_scenario') {
        if (linkedEvidence.length === 0) {
          issues.push({
            path: `publicSupport.items[${index}].evidenceIds`,
            message: 'Non-illustrative public support needs evidence.',
          });
        }
        for (const evidenceId of linkedEvidence) {
          const evidence = evidenceById.get(evidenceId);
          const source = evidence ? sourceById.get(evidence.sourceId) : undefined;
          if (!source || source.synthetic) {
            issues.push({
              path: `publicSupport.items[${index}].evidenceIds`,
              message: 'Non-illustrative public support needs a non-synthetic source.',
            });
          }
        }
      }
    });
  }
  if (archetype.occupationTags.length === 0) {
    issues.push({ path: 'occupationTags', message: 'Archetype needs occupation tags.' });
  }
  if (archetype.lifeStageTags.length === 0) {
    issues.push({ path: 'lifeStageTags', message: 'Archetype needs life-stage tags.' });
  }
  for (const term of STIGMATIZING_TERMS) {
    if (archetype.nameEn.toLowerCase().includes(term)) {
      issues.push({ path: 'nameEn', message: `Name contains a stigmatizing term: ${term}.` });
    }
  }

  for (const field of LIFE_PROFILE_FIELDS) {
    if (!isNonEmpty(archetype.lifeProfile[field])) {
      issues.push({ path: `lifeProfile.${field}`, message: `Life Profile is missing ${field}.` });
    }
  }

  for (const section of LIFE_STORY_SECTIONS) {
    if (!isNonEmpty(archetype.lifeStory.sections[section.id])) {
      issues.push({
        path: `lifeStory.${section.id}`,
        message: `Life Story is missing ${section.label}.`,
      });
    }
  }

  if (archetype.personas.length < 2) {
    issues.push({ path: 'personas', message: 'At least two differing personas are required.' });
  }
  archetype.personas.forEach((persona, index) => {
    issues.push(...validatePersona(persona, evidenceIds, index));
  });

  if (archetype.lifeCards.length < 6) {
    issues.push({ path: 'lifeCards', message: 'At least six reviewed life cards are required.' });
  }
  archetype.lifeCards.forEach((card, index) => {
    if (!isNonEmpty(card.title) || !isNonEmpty(card.body)) {
      issues.push({ path: `lifeCards[${index}]`, message: 'Life card needs a title and body.' });
    }
    if (!evidenceIds.has(card.evidenceId)) {
      issues.push({
        path: `lifeCards[${index}].evidenceId`,
        message: `Unknown evidence item ${card.evidenceId}.`,
      });
    }
    if (!CONTENT_TYPES.includes(card.contentType)) {
      issues.push({
        path: `lifeCards[${index}].contentType`,
        message: 'Life card needs a valid content type.',
      });
    }
    if (!EDITORIAL_LABELS.includes(card.editorialLabel)) {
      issues.push({
        path: `lifeCards[${index}].editorialLabel`,
        message: 'Life card needs an editorial truth label.',
      });
    }
  });

  archetype.evidence.forEach((evidence, index) => {
    if (!isNonEmpty(evidence.claim) || !isNonEmpty(evidence.region)) {
      issues.push({ path: `evidence[${index}]`, message: 'Evidence needs a claim and region.' });
    }
    if (!isNonEmpty(evidence.sourceId)) {
      issues.push({ path: `evidence[${index}].sourceId`, message: 'Evidence needs a source.' });
    } else if (sources.length > 0 && !sourceIds.has(evidence.sourceId)) {
      issues.push({
        path: `evidence[${index}].sourceId`,
        message: `Unknown source ${evidence.sourceId}.`,
      });
    }
    if (!EDITORIAL_LABELS.includes(evidence.editorialLabel)) {
      issues.push({
        path: `evidence[${index}].editorialLabel`,
        message: 'Evidence item needs an editorial truth label.',
      });
    }
    const source = sourceById.get(evidence.sourceId);
    if (source?.synthetic && evidence.editorialLabel !== 'illustrative_detail') {
      issues.push({
        path: `evidence[${index}].editorialLabel`,
        message: 'Synthetic sources may only support Illustrative Detail.',
      });
    }
  });

  archetype.media.forEach((asset, index) => {
    for (const field of ['source', 'author', 'license', 'scope', 'expiresAt', 'alt'] as const) {
      if (!isNonEmpty(asset[field])) {
        issues.push({ path: `media[${index}].${field}`, message: `Media is missing ${field}.` });
      }
    }
  });

  return issues;
}

export function assertValidArchetype(archetype: Archetype, sources: SourceRecord[] = []): void {
  const issues = validateArchetype(archetype, sources);
  if (issues.length > 0) {
    throw new Error(`Invalid archetype: ${issues.map((issue) => `${issue.path}: ${issue.message}`).join('; ')}`);
  }
}