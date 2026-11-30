import { createContext, useContext, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import { ASSESSMENT_TEMPLATE } from '../data/synthetic';
import {
  computeCoverage,
  normalizeAnswers,
  visibleQuestions,
} from '../domain/assessment';
import { mapProfile } from '../domain/mapping';
import type {
  AnswerValue,
  AssessmentAnswers,
  AssessmentQuestion,
  FeedbackCategory,
  MappingResult,
  NormalizedProfile,
  ProfileCoverage,
} from '../domain/types';
import { navigate } from './router';
import { analytics, savedStore } from './services';

interface AppStateValue {
  answers: AssessmentAnswers;
  questions: AssessmentQuestion[];
  currentQuestion: AssessmentQuestion | null;
  currentIndex: number;
  deeperEnabled: boolean;
  showDeeperPrompt: boolean;
  coverage: ProfileCoverage;
  profile: NormalizedProfile | null;
  result: MappingResult | null;
  consent: boolean;
  message: string | null;
  feedback: FeedbackCategory[];
  declinedQuestions: string[];
  startAssessment: () => void;
  setAnswer: (id: string, value: AnswerValue) => void;
  skipCurrent: () => void;
  declineCurrent: () => void;
  next: () => void;
  back: () => void;
  enableDeeper: () => void;
  declineDeeper: () => void;
  reviewProfile: () => void;
  submitProfile: () => void;
  grantConsent: () => void;
  revokeConsent: () => void;
  saveResult: () => void;
  deleteSaved: () => void;
  submitFeedback: (category: FeedbackCategory) => void;
  reset: () => void;
}

const AppStateContext = createContext<AppStateValue | null>(null);

export function AppStateProvider({ children }: { children: ReactNode }) {
  const [answers, setAnswers] = useState<AssessmentAnswers>({});
  const [currentIndex, setCurrentIndex] = useState(0);
  const [deeperEnabled, setDeeperEnabled] = useState(false);
  const [showDeeperPrompt, setShowDeeperPrompt] = useState(false);
  const [profile, setProfile] = useState<NormalizedProfile | null>(null);
  const [result, setResult] = useState<MappingResult | null>(null);
  const [consent, setConsent] = useState(() => savedStore.hasConsent());
  const [message, setMessage] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<FeedbackCategory[]>([]);
  const [declinedQuestions, setDeclinedQuestions] = useState<string[]>([]);

  const questions = useMemo(
    () => visibleQuestions(answers, ASSESSMENT_TEMPLATE, deeperEnabled),
    [answers, deeperEnabled],
  );
  const safeIndex = Math.min(currentIndex, Math.max(0, questions.length - 1));
  const currentQuestion = questions[safeIndex] ?? null;
  const coverage = useMemo(
    () => computeCoverage(answers, ASSESSMENT_TEMPLATE).coverage,
    [answers],
  );

  const setAnswer = (id: string, value: AnswerValue) => {
    setAnswers((previous) => ({ ...previous, [id]: value }));
  };

  const reviewProfile = () => {
    const normalized = normalizeAnswers(answers, ASSESSMENT_TEMPLATE);
    analytics.record('quiz_complete');
    analytics.completeReferral();
    setProfile(normalized);
    setResult(null);
    setShowDeeperPrompt(false);
    navigate({ name: 'review' });
  };

  const next = () => {
    const nextIndex = safeIndex + 1;
    if (nextIndex < questions.length) {
      setCurrentIndex(nextIndex);
      return;
    }
    if (!deeperEnabled) {
      setShowDeeperPrompt(true);
      return;
    }
    reviewProfile();
  };

  const skipCurrent = () => {
    if (!currentQuestion) return;
    setDeclinedQuestions((previous) => previous.filter((id) => id !== currentQuestion.id));
    setAnswer(currentQuestion.id, null);
    next();
  };

  const declineCurrent = () => {
    if (!currentQuestion) return;
    setDeclinedQuestions((previous) =>
      previous.includes(currentQuestion.id) ? previous : [...previous, currentQuestion.id],
    );
    setAnswer(currentQuestion.id, null);
    next();
  };

  const enableDeeper = () => {
    analytics.recordDeeperDecision('opt_in');
    setDeeperEnabled(true);
    setShowDeeperPrompt(false);
    setCurrentIndex(ASSESSMENT_TEMPLATE.quickQuestions.length);
  };

  const declineDeeper = () => {
    analytics.recordDeeperDecision('decline');
    reviewProfile();
  };

  const startAssessment = () => {
    analytics.record('quiz_start');
    setAnswers({});
    setCurrentIndex(0);
    setDeeperEnabled(false);
    setShowDeeperPrompt(false);
    setProfile(null);
    setResult(null);
    setFeedback([]);
    setDeclinedQuestions([]);
    setMessage(null);
    navigate({ name: 'assessment' });
  };

  const submitProfile = () => {
    const coverageResult = computeCoverage(answers, ASSESSMENT_TEMPLATE);
    const normalized = normalizeAnswers(answers, ASSESSMENT_TEMPLATE);
    const mapping = mapProfile(normalized, coverageResult.coverage);
    analytics.record('result_view', {
      archetypeId: mapping.primaryMatch.candidate.archetypeId,
    });
    setProfile(normalized);
    setResult(mapping);
    navigate({ name: 'result' });
  };

  const grantConsent = () => {
    savedStore.grantConsent();
    setConsent(true);
    setMessage('Saving is enabled for this browser.');
  };

  const revokeConsent = () => {
    savedStore.revokeConsent();
    setConsent(false);
    setMessage('Consent revoked and saved data deleted.');
  };

  const saveResult = () => {
    if (!result) return;
    try {
      savedStore.save({ result, profile });
      setMessage('Result saved for this browser.');
    } catch {
      setMessage('Choose “Save this result” consent before saving.');
    }
  };

  const deleteSaved = () => {
    savedStore.deleteSaved();
    setMessage('Saved result deleted.');
  };

  const submitFeedback = (category: FeedbackCategory) => {
    analytics.recordFeedback(category, result?.versions.assessment ?? 'unknown');
    setFeedback((previous) => [...previous, category]);
    setMessage('Thank you. Your feedback is queued for review.');
  };

  const reset = () => {
    setAnswers({});
    setCurrentIndex(0);
    setDeeperEnabled(false);
    setShowDeeperPrompt(false);
    setProfile(null);
    setResult(null);
    setFeedback([]);
    setDeclinedQuestions([]);
    setMessage(null);
    navigate({ name: 'landing' });
  };

  const value: AppStateValue = {
    answers,
    questions,
    currentQuestion,
    currentIndex: safeIndex,
    deeperEnabled,
    showDeeperPrompt,
    coverage,
    profile,
    result,
    consent,
    message,
    feedback,
    declinedQuestions,
    startAssessment,
    setAnswer,
    skipCurrent,
    declineCurrent,
    next,
    back: () => setCurrentIndex(Math.max(0, safeIndex - 1)),
    enableDeeper,
    declineDeeper,
    reviewProfile,
    submitProfile,
    grantConsent,
    revokeConsent,
    saveResult,
    deleteSaved,
    submitFeedback,
    reset,
  };

  return <AppStateContext.Provider value={value}>{children}</AppStateContext.Provider>;
}

export function useApp(): AppStateValue {
  const value = useContext(AppStateContext);
  if (!value) throw new Error('useApp must be used inside AppStateProvider.');
  return value;
}