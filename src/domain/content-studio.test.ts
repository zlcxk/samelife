import { describe, expect, it } from 'vitest';
import { createSeededStudio } from '../data/studio';
import type { StudioActor } from './content-studio';

const researcher: StudioActor = { name: 'Rae', role: 'researcher' };
const editor: StudioActor = { name: 'Eli', role: 'editor' };
const reviewer: StudioActor = { name: 'Rin', role: 'reviewer' };
const publisher: StudioActor = { name: 'Pia', role: 'publisher' };

describe('content studio workflow', () => {
  it('advances a record through the required human gates', () => {
    const studio = createSeededStudio();
    studio.createRecord({
      id: 'record-1',
      archetypeId: 'archetype-factory',
      title: 'New evidence review',
      evidenceIds: ['ev-1'],
      dependencies: ['source-nbs-2024'],
    });

    studio.transition('record-1', 'Researching', researcher);
    studio.transition('record-1', 'Source Review', researcher);
    studio.transition('record-1', 'Extracted Draft', researcher);
    studio.transition('record-1', 'Fact Verification', reviewer);
    studio.transition('record-1', 'Verified', reviewer);
    studio.transition('record-1', 'Editorial Review', editor);
    studio.transition('record-1', 'Approved', reviewer);
    const published = studio.transition('record-1', 'Published', publisher);

    expect(published.state).toBe('Published');
    expect(published.verifiedBy).toBe('Rin');
    expect(published.approvedBy).toBe('Rin');
    expect(published.publishedBy).toBe('Pia');
    expect(published.version).toBe(2);
    expect(published.history.at(-1)?.actor).toBe('publisher:Pia');
  });

  it('rejects role and state violations', () => {
    const studio = createSeededStudio();
    studio.createRecord({
      id: 'record-2',
      archetypeId: 'archetype-factory',
      title: 'Draft',
      evidenceIds: [],
    });
    expect(() => studio.transition('record-2', 'Verified', reviewer)).toThrow(/Cannot move/);
    studio.transition('record-2', 'Researching', researcher);
    studio.transition('record-2', 'Source Review', researcher);
    studio.transition('record-2', 'Extracted Draft', researcher);
    studio.transition('record-2', 'Fact Verification', reviewer);
    expect(() => studio.transition('record-2', 'Verified', editor)).toThrow(/reviewer/);
  });

  it('creates a new version without silently overwriting the published record', () => {
    const studio = createSeededStudio();
    const next = studio.createNewVersion('content-archetype-factory', editor);
    const old = studio.getRecord('content-archetype-factory');

    expect(next.state).toBe('Needs Update');
    expect(next.version).toBe(2);
    expect(next.previousVersionId).toBe('content-archetype-factory');
    expect(old.state).toBe('Published');
    expect(old.version).toBe(1);
  });

  it('queues review tasks when a source changes', () => {
    const studio = createSeededStudio();
    const tasks = studio.handleSourceUpdate('source-nbs-2024');
    expect(tasks.length).toBeGreaterThan(0);
    expect(tasks.every((task) => task.status === 'queued')).toBe(true);
    expect(studio.getReviewTasks().length).toBe(tasks.length);
  });

  it('queues and reviews feedback without changing published content', () => {
    const studio = createSeededStudio();
    const publishedBefore = studio.getRecord('content-archetype-factory').state;
    const feedback = studio.submitFeedback('regional_detail_wrong', 'archetype-factory');
    expect(feedback.status).toBe('queued');
    expect(studio.getRecord('content-archetype-factory').state).toBe(publishedBefore);
    expect(studio.reviewFeedback(feedback.id).status).toBe('reviewed');
  });

  it('records cost by production stage', () => {
    const studio = createSeededStudio();
    const summary = studio.costSummary('archetype-factory');
    expect(summary.hours).toBe(24);
    expect(summary.cash).toBe(0);
  });

  it('marks facts without a source as unverified', () => {
    const studio = createSeededStudio();
    const fact = studio.addFact({
      id: 'fact-unsourced',
      claim: 'Unsourced draft claim',
      sourceId: null,
      referenceYear: 2026,
      region: 'Unknown',
    });
    expect(fact.verified).toBe(false);
  });
});