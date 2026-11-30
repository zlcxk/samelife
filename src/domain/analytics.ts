import type {
  AnalyticsEvent,
  AnalyticsEventName,
  EvaluationFeedback,
  FeedbackCategory,
} from './types';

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

  constructor(
    private readonly baseline: QualityBaseline = DEFAULT_QUALITY_BASELINE,
    private readonly environment: AnalyticsEnvironment = 'prototype',
  ) {}

  private nextId(prefix: string): string {
    this.sequence += 1;
    return `${prefix}-${this.sequence}`;
  }

  record(name: AnalyticsEventName, metadata?: AnalyticsEvent['metadata']): AnalyticsEvent {
    const event: AnalyticsEvent = {
      id: this.nextId('event'),
      name,
      timestamp: new Date().toISOString(),
      metadata: { ...metadata, environment: this.environment },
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