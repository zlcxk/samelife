import type {
  ContentState,
  FeedbackCategory,
  SourceRecord,
} from './types';

export type StudioRole = 'researcher' | 'editor' | 'reviewer' | 'publisher';

export interface StudioActor {
  name: string;
  role: StudioRole;
}

export interface StateEvent {
  state: ContentState;
  at: string;
  actor: string;
}

export interface StudioRecord {
  id: string;
  archetypeId: string;
  title: string;
  state: ContentState;
  version: number;
  evidenceIds: string[];
  dependencies: string[];
  verifiedBy?: string;
  approvedBy?: string;
  publishedBy?: string;
  publishedAt?: string;
  previousVersionId?: string;
  history: StateEvent[];
}

export interface FactRecord {
  id: string;
  claim: string;
  sourceId: string | null;
  referenceYear: number;
  region: string;
  verified: boolean;
}

export interface ReviewTask {
  id: string;
  sourceId: string;
  recordId: string;
  status: 'queued' | 'done';
  createdAt: string;
}

export interface StudioFeedback {
  id: string;
  category: FeedbackCategory;
  targetId: string;
  status: 'queued' | 'reviewed';
  createdAt: string;
}

export interface CostRecord {
  id: string;
  archetypeId: string;
  stage: string;
  hours: number;
  cash: number;
}

const ALLOWED_TRANSITIONS: Record<ContentState, ContentState[]> = {
  Idea: ['Researching', 'Rejected'],
  Researching: ['Source Review', 'Rejected'],
  'Source Review': ['Extracted Draft', 'Rejected'],
  'Extracted Draft': ['Fact Verification', 'Rejected'],
  'Fact Verification': ['Verified', 'Rejected'],
  Verified: ['Editorial Review', 'Needs Update'],
  'Editorial Review': ['Approved', 'Needs Update'],
  Approved: ['Published', 'Withdrawn'],
  Published: ['Needs Update', 'Stale', 'Withdrawn'],
  Rejected: [],
  'Needs Update': ['Researching', 'Withdrawn'],
  Stale: ['Researching', 'Withdrawn'],
  Withdrawn: [],
};

export interface ContentStudioOptions {
  sources?: SourceRecord[];
  facts?: FactRecord[];
  records?: StudioRecord[];
}

export class ContentStudio {
  private readonly sources: SourceRecord[];
  private readonly facts: FactRecord[];
  private readonly records: StudioRecord[];
  private readonly dependencyIndex = new Map<string, Set<string>>();
  private readonly reviewTasks: ReviewTask[] = [];
  private readonly feedback: StudioFeedback[] = [];
  private readonly costs: CostRecord[] = [];
  private sequence = 0;

  constructor(options: ContentStudioOptions = {}) {
    this.sources = [...(options.sources ?? [])];
    this.facts = [...(options.facts ?? [])];
    this.records = (options.records ?? []).map((record) => ({
      ...record,
      history: [...record.history],
    }));
    for (const record of this.records) {
      for (const dependency of record.dependencies) {
        this.registerDependency(dependency, record.id);
      }
    }
  }

  private nextId(prefix: string): string {
    this.sequence += 1;
    return `${prefix}-${this.sequence}`;
  }

  private now(): string {
    return new Date().toISOString();
  }

  getSources(): SourceRecord[] {
    return [...this.sources];
  }

  getFacts(): FactRecord[] {
    return [...this.facts];
  }

  getRecords(): StudioRecord[] {
    return this.records.map((record) => ({ ...record, history: [...record.history] }));
  }

  getFeedback(): StudioFeedback[] {
    return [...this.feedback];
  }

  getReviewTasks(): ReviewTask[] {
    return [...this.reviewTasks];
  }

  getCosts(): CostRecord[] {
    return [...this.costs];
  }

  addSource(source: SourceRecord): void {
    this.sources.push(source);
  }

  addFact(fact: Omit<FactRecord, 'verified'> & { verified?: boolean }): FactRecord {
    const record: FactRecord = {
      ...fact,
      verified: fact.verified ?? Boolean(fact.sourceId),
    };
    this.facts.push(record);
    return record;
  }

  createRecord(input: {
    id: string;
    archetypeId: string;
    title: string;
    evidenceIds: string[];
    dependencies?: string[];
  }): StudioRecord {
    const record: StudioRecord = {
      id: input.id,
      archetypeId: input.archetypeId,
      title: input.title,
      state: 'Idea',
      version: 1,
      evidenceIds: [...input.evidenceIds],
      dependencies: [...(input.dependencies ?? [])],
      history: [{ state: 'Idea', at: this.now(), actor: 'system' }],
    };
    this.records.push(record);
    for (const dependency of record.dependencies) {
      this.registerDependency(dependency, record.id);
    }
    return record;
  }

  getRecord(recordId: string): StudioRecord {
    const record = this.records.find((candidate) => candidate.id === recordId);
    if (!record) throw new Error(`Unknown content record ${recordId}.`);
    return record;
  }

  transition(recordId: string, nextState: ContentState, actor: StudioActor): StudioRecord {
    const record = this.getRecord(recordId);
    if (!ALLOWED_TRANSITIONS[record.state].includes(nextState)) {
      throw new Error(`Cannot move ${record.id} from ${record.state} to ${nextState}.`);
    }
    if (nextState === 'Verified' && actor.role !== 'reviewer') {
      throw new Error('Verified requires a reviewer.');
    }
    if (nextState === 'Approved' && actor.role !== 'reviewer') {
      throw new Error('Approved requires a reviewer.');
    }
    if (nextState === 'Published') {
      if (actor.role !== 'publisher') throw new Error('Published requires a publisher.');
      if (!record.approvedBy) throw new Error('Published content must be approved first.');
      record.version += 1;
      record.publishedBy = actor.name;
      record.publishedAt = this.now();
    }
    if (nextState === 'Verified') record.verifiedBy = actor.name;
    if (nextState === 'Approved') record.approvedBy = actor.name;

    record.state = nextState;
    record.history.push({ state: nextState, at: this.now(), actor: `${actor.role}:${actor.name}` });
    return record;
  }

  createNewVersion(recordId: string, actor: StudioActor): StudioRecord {
    const record = this.getRecord(recordId);
    if (record.state !== 'Published') {
      throw new Error('Only published content can be versioned.');
    }
    const next: StudioRecord = {
      ...record,
      id: `${record.id}-v${record.version + 1}`,
      state: 'Needs Update',
      version: record.version + 1,
      verifiedBy: undefined,
      approvedBy: undefined,
      publishedBy: undefined,
      publishedAt: undefined,
      previousVersionId: record.id,
      history: [
        ...record.history,
        {
          state: 'Needs Update',
          at: this.now(),
          actor: `${actor.role}:${actor.name}`,
        },
      ],
    };
    this.records.push(next);
    for (const dependency of next.dependencies) {
      this.registerDependency(dependency, next.id);
    }
    return next;
  }

  registerDependency(sourceId: string, recordId: string): void {
    const existing = this.dependencyIndex.get(sourceId) ?? new Set<string>();
    existing.add(recordId);
    this.dependencyIndex.set(sourceId, existing);
  }

  handleSourceUpdate(sourceId: string): ReviewTask[] {
    const tasks: ReviewTask[] = [];
    for (const recordId of this.dependencyIndex.get(sourceId) ?? []) {
      const task: ReviewTask = {
        id: this.nextId('review'),
        sourceId,
        recordId,
        status: 'queued',
        createdAt: this.now(),
      };
      this.reviewTasks.push(task);
      tasks.push(task);
    }
    return tasks;
  }

  submitFeedback(category: FeedbackCategory, targetId: string): StudioFeedback {
    const item: StudioFeedback = {
      id: this.nextId('feedback'),
      category,
      targetId,
      status: 'queued',
      createdAt: this.now(),
    };
    this.feedback.push(item);
    return item;
  }

  reviewFeedback(feedbackId: string): StudioFeedback {
    const item = this.feedback.find((candidate) => candidate.id === feedbackId);
    if (!item) throw new Error(`Unknown feedback ${feedbackId}.`);
    item.status = 'reviewed';
    return item;
  }

  recordCost(input: Omit<CostRecord, 'id'>): CostRecord {
    const record: CostRecord = { ...input, id: this.nextId('cost') };
    this.costs.push(record);
    return record;
  }

  costSummary(archetypeId: string): { hours: number; cash: number } {
    return this.costs
      .filter((cost) => cost.archetypeId === archetypeId)
      .reduce(
        (total, cost) => ({
          hours: total.hours + cost.hours,
          cash: total.cash + cost.cash,
        }),
        { hours: 0, cash: 0 },
      );
  }

  getPublishedRecord(archetypeId: string): StudioRecord | null {
    return (
      this.records.find(
        (record) => record.archetypeId === archetypeId && record.state === 'Published',
      ) ?? null
    );
  }
}