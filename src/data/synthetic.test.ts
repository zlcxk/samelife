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

  it('provides three published pilot archetypes with the required content', () => {
    expect(ARCHETYPES).toHaveLength(3);
    for (const archetype of ARCHETYPES) {
      expect(archetype.status).toBe('Published');
      expect(archetype.updatedAt).toBeTruthy();
      expect(archetype.personas).toHaveLength(2);
      expect(archetype.personas.map((persona) => persona.label).sort()).toEqual([
        'Composite Persona',
        'Illustrative Profile',
      ]);
      expect(archetype.lifeCards).toHaveLength(6);
      expect(Object.keys(archetype.lifeStory.sections)).toHaveLength(10);
      expect(archetype.media.length).toBeGreaterThanOrEqual(4);
      expect(
        [...archetype.lifeCards, ...archetype.evidence].every((item) =>
          ['supported_fact', 'reasoned_synthesis', 'illustrative_detail'].includes(
            item.editorialLabel,
          ),
        ),
      ).toBe(true);
    }
  });

  it('keeps each role narrative within the editorial depth target', () => {
    for (const archetype of ARCHETYPES) {
      const sections = Object.values(archetype.lifeStory.sections);
      const wordCount = sections.reduce(
        (total, section) => total + section.split(/\s+/).filter(Boolean).length,
        0,
      );
      expect(wordCount).toBeGreaterThanOrEqual(450);
      expect(wordCount).toBeLessThanOrEqual(650);
      expect(
        sections.every((section) => section.split(/\s+/).filter(Boolean).length >= 30),
      ).toBe(true);
      const [first, second] = archetype.personas;
      expect(first.work).not.toBe(second.work);
      expect(first.family).not.toBe(second.family);
      expect(first.challenges).not.toBe(second.challenges);
    }
  });

  it('links every evidence item and media asset to a recorded source', () => {
    const sourceIds = new Set(SOURCES.map((source) => source.id));
    expect(EVIDENCE.every((evidence) => sourceIds.has(evidence.sourceId))).toBe(true);
    for (const archetype of ARCHETYPES) {
      const evidenceIds = new Set(archetype.evidence.map((evidence) => evidence.id));
      expect(archetype.evidence.every((evidence) => sourceIds.has(evidence.sourceId))).toBe(true);
      expect(archetype.lifeCards.every((card) => evidenceIds.has(card.evidenceId))).toBe(true);
      expect(
        archetype.personas.every((persona) =>
          persona.evidenceIds.every((evidenceId) => evidenceIds.has(evidenceId)),
        ),
      ).toBe(true);
      expect(
        archetype.media.every((asset) => asset.license && asset.expiresAt && asset.alt),
      ).toBe(true);
      const urls = archetype.media.map((asset) => asset.url);
      expect(new Set(urls).size).toBe(urls.length);
      expect(urls.every((url) => url?.startsWith('/images/'))).toBe(true);
    }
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