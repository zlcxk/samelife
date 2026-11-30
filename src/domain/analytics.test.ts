import { describe, expect, it } from 'vitest';
import { AnalyticsLedger } from './analytics';

describe('analytics ledger', () => {
  it('labels local prototype events and can separate production events', () => {
    const prototype = new AnalyticsLedger();
    expect(prototype.record('landing_view').metadata?.environment).toBe('prototype');

    const production = new AnalyticsLedger(
      {
        resultUnderstandingRate: 0,
        explanationComprehensionRate: 0,
        sourceTrustScore: 0,
        staleContentCount: 0,
        dualReviewCoverage: 1,
        modelErrorVariation: 'Not measured.',
      },
      'production',
    );
    expect(production.record('landing_view').metadata?.environment).toBe('production');
  });

  it('records funnel events in order', () => {
    const ledger = new AnalyticsLedger({
      resultUnderstandingRate: 80,
      explanationComprehensionRate: 70,
      sourceTrustScore: 4,
      staleContentCount: 1,
      dualReviewCoverage: 1,
      modelErrorVariation: 'Varies by region in the fixture.',
    });
    ledger.record('landing_view');
    ledger.record('quiz_start');
    ledger.record('quiz_complete');
    ledger.record('deeper_opt_in');
    ledger.record('result_view');
    ledger.record('story_open');
    ledger.record('postcard_create');
    ledger.record('share_action');

    const funnel = ledger.funnel();
    expect(funnel.map((step) => step.name)).toEqual([
      'landing_view',
      'quiz_start',
      'quiz_complete',
      'deeper_opt_in',
      'result_view',
      'story_open',
      'postcard_create',
      'share_action',
      'referral_visit',
      'referral_quiz_start',
      'referral_quiz_complete',
    ]);
    expect(funnel.find((step) => step.name === 'result_view')?.count).toBe(1);
    expect(funnel.find((step) => step.name === 'referral_visit')?.count).toBe(0);
  });

  it('tracks referral starts and completions', () => {
    const ledger = new AnalyticsLedger();
    ledger.record('referral_visit');
    ledger.recordReferralStart();
    ledger.completeReferral();
    ledger.completeReferral();
    expect(ledger.count('referral_visit')).toBe(1);
    expect(ledger.count('referral_quiz_start')).toBe(1);
    expect(ledger.count('referral_quiz_complete')).toBe(1);
  });

  it('records question timing and exports an anonymized research session', () => {
    const ledger = new AnalyticsLedger(undefined, 'prototype', 'session-test');
    ledger.recordQuestionShown('household_income');
    ledger.recordQuestionAnswered('household_income', 1200);
    ledger.recordQuestionShown('occupation');
    ledger.recordQuestionSkipped('occupation', 800);
    ledger.recordDeeperDecision('decline', 'not now');
    ledger.record('share_action', {
      channel: 'copy',
      household_income: '50_75k',
    });

    const exported = ledger.exportResearchData();
    expect(exported.sessionId).toBe('session-test');
    expect(exported.environment).toBe('prototype');
    expect(exported.questionSummary).toEqual([
      { questionId: 'household_income', shown: 1, answered: 1, skipped: 0, totalMs: 1200 },
      { questionId: 'occupation', shown: 1, answered: 0, skipped: 1, totalMs: 800 },
    ]);
    expect(exported.deeper).toEqual({ optIn: 0, declined: 1 });
    expect(exported.shareActions).toEqual({ copy: 1 });
    const json = JSON.stringify(exported);
    expect(json).toContain('session-test');
    expect(json).not.toContain('50_75k');
  });

  it('records skipped and declined questions as separate events', () => {
    const ledger = new AnalyticsLedger();
    ledger.recordQuestionSkipped('household_income', 100);
    ledger.recordQuestionDeclined('household_income', 200);
    expect(ledger.count('question_skipped')).toBe(1);
    expect(ledger.count('question_declined')).toBe(1);
    expect(ledger.getEvents().some((event) => event.metadata?.questionId === 'household_income')).toBe(
      true,
    );
  });

  it('requires a combination of signals for meaningful reading', () => {
    const ledger = new AnalyticsLedger();
    expect(ledger.meaningfulRead({ scrollDepth: 0.8, sectionsOpened: 2, dwellMs: 1000 })).toBe(false);
    expect(ledger.meaningfulRead({ scrollDepth: 0.8, sectionsOpened: 2, dwellMs: 4000 })).toBe(true);
    expect(ledger.meaningfulRead({ scrollDepth: 0.2, sectionsOpened: 2, dwellMs: 4000 })).toBe(false);
    expect(ledger.meaningfulRead({ scrollDepth: 0.8, sectionsOpened: 0, dwellMs: 4000 })).toBe(false);
  });

  it('derives quality rates from feedback and keeps baseline metrics', () => {
    const ledger = new AnalyticsLedger({
      resultUnderstandingRate: 85,
      explanationComprehensionRate: 75,
      sourceTrustScore: 4.2,
      staleContentCount: 2,
      dualReviewCoverage: 1,
      modelErrorVariation: 'Regional variation recorded in the fixture.',
    });
    ledger.recordFeedback('not_right', 'v1');
    ledger.recordFeedback('story_not_representative', 'v1');
    ledger.recordFeedback('regional_detail_wrong', 'v1');
    ledger.recordFeedback('accurate', 'v1');
    ledger.recordShareRegret();

    const report = ledger.qualityReport();
    expect(report.totalFeedback).toBe(4);
    expect(report.misunderstandingRate).toBe(50);
    expect(report.correctionRate).toBe(25);
    expect(report.shareRegretCount).toBe(1);
    expect(report.staleContentCount).toBe(2);
    expect(report.resultUnderstandingRate).toBe(85);
    expect(ledger.getFeedback()).toHaveLength(4);
  });
});