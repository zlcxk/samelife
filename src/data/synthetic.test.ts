import { describe, expect, it } from 'vitest';
import {
  ARCHETYPE,
  ARCHETYPES,
  ASSESSMENT_TEMPLATE,
  CANDIDATES,
  EVIDENCE,
  MODEL_CARD,
  SOURCES,
  SYNTHETIC_NOTICE,
} from './synthetic';

describe('synthetic fixtures', () => {
  it('labels the dataset as synthetic and non-production', () => {
    expect(SYNTHETIC_NOTICE).toMatch(/synthetic fixture/i);
    expect(ARCHETYPE.synthetic).toBe(true);
    expect(CANDIDATES.every((candidate) => candidate.synthetic)).toBe(true);
    expect(SOURCES.every((source) => source.synthetic)).toBe(true);
    expect(MODEL_CARD.synthetic).toBe(true);
  });

  it('provides one published archetype with the required Phase 0.5 content', () => {
    expect(ARCHETYPES).toHaveLength(1);
    expect(ARCHETYPE.status).toBe('Published');
    expect(ARCHETYPE.personas).toHaveLength(2);
    expect(ARCHETYPE.personas.map((persona) => persona.label).sort()).toEqual([
      'Composite Persona',
      'Illustrative Profile',
    ]);
    expect(ARCHETYPE.lifeCards).toHaveLength(6);
    expect(Object.keys(ARCHETYPE.lifeStory.sections)).toHaveLength(10);
  });

  it('links every evidence item and media asset to a recorded source', () => {
    const sourceIds = new Set(SOURCES.map((source) => source.id));
    const evidenceIds = new Set(EVIDENCE.map((evidence) => evidence.id));
    expect(EVIDENCE.every((evidence) => sourceIds.has(evidence.sourceId))).toBe(true);
    expect(ARCHETYPE.lifeCards.every((card) => evidenceIds.has(card.evidenceId))).toBe(true);
    expect(
      ARCHETYPE.personas.every((persona) =>
        persona.evidenceIds.every((evidenceId) => evidenceIds.has(evidenceId)),
      ),
    ).toBe(true);
    expect(ARCHETYPE.media.every((asset) => asset.license && asset.expiresAt && asset.alt)).toBe(true);
  });

  it('keeps Quick and Deeper within the configured sizes', () => {
    expect(ASSESSMENT_TEMPLATE.quickQuestions.length).toBeGreaterThanOrEqual(10);
    expect(ASSESSMENT_TEMPLATE.quickQuestions.length).toBeLessThanOrEqual(12);
    expect(ASSESSMENT_TEMPLATE.quickQuestions.every((question) => question.core)).toBe(true);
    const baseDeeper = ASSESSMENT_TEMPLATE.deeperQuestions.filter((question) => !question.dependsOn);
    const adaptive = ASSESSMENT_TEMPLATE.deeperQuestions.filter((question) => question.dependsOn);
    expect(baseDeeper.length).toBeGreaterThanOrEqual(8);
    expect(baseDeeper.length).toBeLessThanOrEqual(16);
    expect(adaptive.length).toBeGreaterThan(0);
  });

  it('gives every candidate comparable, proxy and non-comparable dimensions', () => {
    for (const candidate of CANDIDATES) {
      expect(candidate.comparableDimensions.length).toBeGreaterThan(0);
      expect(candidate.proxyDimensions.length).toBeGreaterThan(0);
      expect(candidate.nonComparableDimensions.length).toBeGreaterThan(0);
      expect(candidate.license).toMatch(/synthetic fixture/i);
      expect(candidate.referenceYear).toBeGreaterThan(2000);
    }
  });
});