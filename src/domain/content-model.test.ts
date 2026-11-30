import { describe, expect, it } from 'vitest';
import { ARCHETYPE, SOURCES } from '../data/synthetic';
import { assertValidArchetype, validateArchetype } from './content-model';

describe('content model validation', () => {
  it('accepts the sample archetype', () => {
    expect(validateArchetype(ARCHETYPE, SOURCES)).toEqual([]);
  });

  it('requires all Life Story sections', () => {
    const broken = structuredClone(ARCHETYPE);
    broken.lifeStory.sections.at_a_glance = '';
    const issues = validateArchetype(broken, SOURCES);
    expect(issues.some((issue) => issue.path.includes('at_a_glance'))).toBe(true);
    expect(() => assertValidArchetype(broken, SOURCES)).toThrow(/Invalid archetype/);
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