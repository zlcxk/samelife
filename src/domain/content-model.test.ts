import { describe, expect, it } from 'vitest';
import { ARCHETYPE, ARCHETYPES, SOURCES } from '../data/synthetic';
import { assertValidArchetype, validateArchetype } from './content-model';

describe('content model validation', () => {
  it('accepts all sample archetypes', () => {
    for (const archetype of ARCHETYPES) {
      expect(validateArchetype(archetype, SOURCES)).toEqual([]);
    }
  });

  it('requires an updated date and editorial truth labels', () => {
    const broken = structuredClone(ARCHETYPE);
    broken.updatedAt = '';
    broken.lifeCards[0].editorialLabel = 'unknown' as typeof broken.lifeCards[0]['editorialLabel'];
    broken.evidence[0].editorialLabel = 'unknown' as typeof broken.evidence[0]['editorialLabel'];
    const issues = validateArchetype(broken, SOURCES);
    expect(issues.some((issue) => issue.path === 'updatedAt')).toBe(true);
    expect(issues.some((issue) => issue.path.includes('lifeCards[0].editorialLabel'))).toBe(true);
    expect(issues.some((issue) => issue.path.includes('evidence[0].editorialLabel'))).toBe(true);
  });

  it('requires all Life Story sections', () => {
    const broken = structuredClone(ARCHETYPE);
    broken.lifeStory.sections.at_a_glance = '';
    const issues = validateArchetype(broken, SOURCES);
    expect(issues.some((issue) => issue.path.includes('at_a_glance'))).toBe(true);
    expect(() => assertValidArchetype(broken, SOURCES)).toThrow(/Invalid archetype/);
  });

  it('validates geographic context and public support statuses', () => {
    const broken = structuredClone(ARCHETYPE);
    broken.geographicContext!.commute.durationRange = '10 minutes';
    broken.geographicContext!.commute.isIllustrative = false;
    broken.publicSupport!.items[0].status = 'potentially_applicable';
    delete broken.publicSupport!.items[0].eligibilityFactors;
    delete broken.publicSupport!.items[0].limitations;
    const issues = validateArchetype(broken, SOURCES);
    expect(issues.some((issue) => issue.path.includes('commute.durationRange'))).toBe(true);
    expect(issues.some((issue) => issue.path.includes('publicSupport.items[0]'))).toBe(true);
  });

  it('does not let synthetic sources support supported or reasoned claims', () => {
    const broken = structuredClone(ARCHETYPE);
    broken.evidence[0].editorialLabel = 'reasoned_synthesis';
    const issues = validateArchetype(broken, SOURCES);
    expect(issues.some((issue) => issue.message.includes('Synthetic sources'))).toBe(true);
  });

it('requires resolvable evidence for non-illustrative public support', () => {
    const broken = structuredClone(ARCHETYPE);
    broken.publicSupport!.items[0].status = 'potentially_applicable';
    broken.publicSupport!.items[0].evidenceIds = ['missing-evidence'];
    const issues = validateArchetype(broken, SOURCES);
    expect(issues.some((issue) => issue.path.includes('publicSupport.items[0].evidenceIds'))).toBe(
      true,
    );
  });

it('requires evidence for personas and life cards', () => {
    const broken = structuredClone(ARCHETYPE);
    broken.personas[0].evidenceIds = [];
    broken.lifeCards[0].evidenceId = 'missing-evidence';
    const issues = validateArchetype(broken, SOURCES);
    expect(issues.some((issue) => issue.path.includes('personas[0].evidenceIds'))).toBe(true);
    expect(issues.some((issue) => issue.path.includes('lifeCards[0].evidenceId'))).toBe(true);
  });

  it('requires media licensing and alternate text', () => {
    const broken = structuredClone(ARCHETYPE);
    broken.media[0].license = '';
    broken.media[0].alt = '';
    const issues = validateArchetype(broken, SOURCES);
    expect(issues.some((issue) => issue.path.includes('media[0].license'))).toBe(true);
    expect(issues.some((issue) => issue.path.includes('media[0].alt'))).toBe(true);
  });
});