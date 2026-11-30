import type {
  AnalyticsEvent,
  AnalyticsEventName,
  EvaluationFeedback,
  FeedbackCategory,
} from './types';
import { APP_VERSION } from './types';

export const FUNNEL_STEPS: { name: AnalyticsEventName; label: string }[] = [
  { name: 'landing_view', label: 'Landing visit' },
  { name: 'quiz_start', label: 'Quiz start' },
  { name: 'quiz_complete', label: 'Quiz complete' },
  { name: 'deeper_opt_in', label: 'Deeper profile opt-in' },
  { name: 'result_view', label: 'Result view' },
  { name: 'story_open', label: 'Story open' },
  { name: 'postcard_create', label: 'Postcard create' },
  { name: 'share_action', label: 'Share action' },
  { name: 'referral_visit', label: 'Referral visit' },
  { name: 'referral_quiz_start', label: 'Referral quiz start' },
  { name: 'referral_quiz_complete', label: 'Referral quiz complete' },
];

export interface ReadSignals {
  scrollDepth: number;
  sectionsOpened: number;
  dwellMs: number;
}

export interface QualityBaseline {
  resultUnderstandingRate: number;
  explanationComprehensionRate: number;
  sourceTrustScore: number;
  staleContentCount: number;
  dualReviewCoverage: number;
  modelErrorVariation: string;
}

export interface QualityReport extends QualityBaseline {
  totalFeedback: number;
  misunderstandingRate: number;
  correctionRate: number;
  shareRegretCount: number;
}

export type AnalyticsEnvironment = 'prototype' | 'production';

export interface QuestionTiming {
  questionId: string;
  shown: number;
  answered: number;
  skipped: number;
  totalMs: number;
}

export interface ResearchExport {
  sessionId: string;
  environment: AnalyticsEnvironment;
  buildVersion: string;
  exportedAt: string;
  eventCount: number;
  events: AnalyticsEvent[];
  questionSummary: QuestionTiming[];
  deeper: { optIn: number; declined: number };
  shareActions: Record<string, number>;
}

const ALLOWED_METADATA_KEYS = new Set([
  'environment',
  'sessionId',
  'questionId',
  'elapsedMs',
  'dimension',
  'reason',
  'channel',
  'archetypeId',
  'category',
  'resultVersion',
  'decision',
]);

function createSessionId(): string {
  const value = globalThis.crypto;
  if (value?.randomUUID) return value.randomUUID();
  return `session-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

function safeMetadata(metadata?: AnalyticsEvent['metadata']): AnalyticsEvent['metadata'] {
  if (!metadata) return {};
  return Object.fromEntries(
    Object.entries(metadata).filter(([key]) => ALLOWED_METADATA_KEYS.has(key)),
  );
}

const DEFAULT_QUALITY_BASELINE: QualityBaseline = {
  resultUnderstandingRate: 0,
  explanationComprehensionRate: 0,
  sourceTrustScore: 0,
  staleContentCount: 0,
  dualReviewCoverage: 1,
  modelErrorVariation: 'Not measured in the synthetic fixture.',
};

export class AnalyticsLedger {
  private readonly events: AnalyticsEvent[] = [];
  private readonly feedback: EvaluationFeedback[] = [];
  private pendingReferrals = 0;
  private shareRegrets = 0;
  private sequence = 0;
  private readonly baseline: QualityBaseline;
  private readonly environment: AnalyticsEnvironment;
  private readonly sessionId: string;

  constructor(
    baseline: QualityBaseline = DEFAULT_QUALITY_BASELINE,
    environment: AnalyticsEnvironment = 'prototype',
    sessionId?: string,
  ) {
    this.baseline = baseline;
    this.environment = environment;
    this.sessionId = sessionId ?? createSessionId();
  }

  getSessionId(): string {
    return this.sessionId;
  }

  private nextId(prefix: string): string {
    this.sequence += 1;
    return `${prefix}-${this.sequence}`;
  }

  record(name: AnalyticsEventName, metadata?: AnalyticsEvent['metadata']): AnalyticsEvent {
    const event: AnalyticsEvent = {
      id: this.nextId('event'),
      name,
      timestamp: new Date().toISOString(),
      metadata: {
        ...safeMetadata(metadata),
        environment: this.environment,
        sessionId: this.sessionId,
      },
    };
    this.events.push(event);
    return event;
  }

  getEvents(): AnalyticsEvent[] {
    return [...this.events];
  }

  count(name: AnalyticsEventName): number {
    return this.events.filter((event) => event.name === name).length;
  }

  funnel(): { name: AnalyticsEventName; label: string; count: number }[] {
    return FUNNEL_STEPS.map((step) => ({
      ...step,
      count: this.count(step.name),
    }));
  }

  recordReferralStart(): void {
    this.pendingReferrals += 1;
    this.record('referral_quiz_start');
  }

  completeReferral(): void {
    if (this.pendingReferrals > 0) {
      this.pendingReferrals -= 1;
      this.record('referral_quiz_complete');
    }
  }

  recordFeedback(category: FeedbackCategory, resultVersion: string): EvaluationFeedback {
    const feedback: EvaluationFeedback = {
      id: this.nextId('feedback'),
      category,
      resultVersion,
      createdAt: new Date().toISOString(),
    };
    this.feedback.push(feedback);
    this.record('feedback_submitted', { category, resultVersion });
    return feedback;
  }

  getFeedback(): EvaluationFeedback[] {
    return [...this.feedback];
  }

  recordShareRegret(): void {
    this.shareRegrets += 1;
  }

  recordQuestionShown(questionId: string): AnalyticsEvent {
    return this.record('question_shown', { questionId });
  }

  recordQuestionAnswered(questionId: string, elapsedMs: number): AnalyticsEvent {
    return this.record('question_answered', {
      questionId,
      elapsedMs: Math.max(0, Math.round(elapsedMs)),
    });
  }

  recordQuestionSkipped(questionId: string, elapsedMs: number): AnalyticsEvent {
    return this.record('question_skipped', {
      questionId,
      elapsedMs: Math.max(0, Math.round(elapsedMs)),
    });
  }

  recordQuestionDeclined(questionId: string, elapsedMs: number): AnalyticsEvent {
    return this.record('question_declined', {
      questionId,
      elapsedMs: Math.max(0, Math.round(elapsedMs)),
    });
  }

  recordDeeperDecision(decision: 'opt_in' | 'decline', reason?: string): AnalyticsEvent {
    return this.record(
      decision === 'opt_in' ? 'deeper_opt_in' : 'deeper_declined',
      reason ? { reason } : undefined,
    );
  }

  recordProfileEdit(dimension: string): AnalyticsEvent {
    return this.record('profile_edited', { dimension });
  }

  exportResearchData(): ResearchExport {
    this.record('research_exported');
    const events = this.events.map((event) => ({
      ...event,
      metadata: event.metadata ? { ...event.metadata } : undefined,
    }));
    const summary = new Map<string, QuestionTiming>();
    const shareActions: Record<string, number> = {};

    for (const event of events) {
      const questionId = event.metadata?.questionId;
      if (typeof questionId === 'string') {
        const item =
          summary.get(questionId) ??
          ({ questionId, shown: 0, answered: 0, skipped: 0, totalMs: 0 } satisfies QuestionTiming);
        if (event.name === 'question_shown') item.shown += 1;
        if (event.name === 'question_answered') {
          item.answered += 1;
          item.totalMs += Number(event.metadata?.elapsedMs ?? 0);
        }
        if (event.name === 'question_skipped') {
          item.skipped += 1;
          item.totalMs += Number(event.metadata?.elapsedMs ?? 0);
        }
        summary.set(questionId, item);
      }
      if (event.name === 'share_action') {
        const channel =
          typeof event.metadata?.channel === 'string' ? event.metadata.channel : 'unknown';
        shareActions[channel] = (shareActions[channel] ?? 0) + 1;
      }
    }

    return {
      sessionId: this.sessionId,
      environment: this.environment,
      buildVersion: APP_VERSION,
      exportedAt: new Date().toISOString(),
      eventCount: events.length,
      events,
      questionSummary: [...summary.values()],
      deeper: {
        optIn: this.count('deeper_opt_in'),
        declined: this.count('deeper_declined'),
      },
      shareActions,
    };
  }

  meaningfulRead(signals: ReadSignals): boolean {
    return signals.scrollDepth >= 0.5 && signals.sectionsOpened >= 1 && signals.dwellMs >= 3000;
  }

  qualityReport(): QualityReport {
    const total = this.feedback.length;
    const misunderstanding = this.feedback.filter(
      (item) => item.category === 'not_right' || item.category === 'story_not_representative',
    ).length;
    const corrections = this.feedback.filter(
      (item) => item.category === 'regional_detail_wrong',
    ).length;
    return {
      ...this.baseline,
      totalFeedback: total,
      misunderstandingRate: total === 0 ? 0 : Math.round((misunderstanding / total) * 100),
      correctionRate: total === 0 ? 0 : Math.round((corrections / total) * 100),
      shareRegretCount: this.shareRegrets,
    };
  }
}