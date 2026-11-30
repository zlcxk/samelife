import { ContentStudio } from '../domain/content-studio';
import type { StudioRecord } from '../domain/content-studio';
import { ARCHETYPE, EVIDENCE, SOURCES } from './synthetic';

const publishedRecord: StudioRecord = {
  id: 'content-archetype-factory',
  archetypeId: ARCHETYPE.id,
  title: ARCHETYPE.nameEn,
  state: 'Published',
  version: 1,
  evidenceIds: EVIDENCE.map((evidence) => evidence.id),
  dependencies: ['source-nbs-2024', 'source-cfps-2022', 'source-field-notes-2025', 'source-migration-study-2023'],
  verifiedBy: 'reviewer-fixture',
  approvedBy: 'reviewer-fixture',
  publishedBy: 'publisher-fixture',
  publishedAt: '2026-11-30T00:00:00.000Z',
  history: [
    { state: 'Idea', at: '2026-11-01T00:00:00.000Z', actor: 'system' },
    { state: 'Researching', at: '2026-11-02T00:00:00.000Z', actor: 'researcher:fixture' },
    { state: 'Source Review', at: '2026-11-03T00:00:00.000Z', actor: 'researcher:fixture' },
    { state: 'Extracted Draft', at: '2026-11-04T00:00:00.000Z', actor: 'researcher:fixture' },
    { state: 'Fact Verification', at: '2026-11-05T00:00:00.000Z', actor: 'reviewer:fixture' },
    { state: 'Verified', at: '2026-11-06T00:00:00.000Z', actor: 'reviewer:fixture' },
    { state: 'Editorial Review', at: '2026-11-07T00:00:00.000Z', actor: 'editor:fixture' },
    { state: 'Approved', at: '2026-11-08T00:00:00.000Z', actor: 'reviewer:fixture' },
    { state: 'Published', at: '2026-11-30T00:00:00.000Z', actor: 'publisher:fixture' },
  ],
};

export function createSeededStudio(): ContentStudio {
  const studio = new ContentStudio({
    sources: SOURCES,
    facts: EVIDENCE.map((evidence) => ({
      id: evidence.id,
      claim: evidence.claim,
      sourceId: evidence.sourceId,
      referenceYear: evidence.referenceYear,
      region: evidence.region,
      verified: true,
    })),
    records: [publishedRecord],
  });

  studio.createRecord({
    id: 'content-archetype-service',
    archetypeId: 'archetype-service',
    title: 'County Service Worker',
    evidenceIds: ['ev-1'],
    dependencies: ['source-nbs-2024'],
  });

  studio.recordCost({ archetypeId: ARCHETYPE.id, stage: 'source discovery', hours: 6, cash: 0 });
  studio.recordCost({ archetypeId: ARCHETYPE.id, stage: 'data verification', hours: 8, cash: 0 });
  studio.recordCost({ archetypeId: ARCHETYPE.id, stage: 'editorial and English edit', hours: 10, cash: 0 });

  return studio;
}