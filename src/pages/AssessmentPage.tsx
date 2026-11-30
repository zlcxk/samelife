import { useEffect, useRef } from 'react';
import { useApp } from '../app/AppState';
import { analytics } from '../app/services';
import { isAnswered } from '../domain/assessment';
import { Button, ErrorState, ProgressBar, StepShell } from '../ui/interaction';

const DECLINE_ALLOWED = new Set([
  'household_size',
  'household_structure',
  'household_income',
  'individual_income',
  'income_stability',
  'employment_status',
  'housing_tenure',
  'housing_burden',
  'assets_burden',
  'debt_burden',
  'protection',
]);

export default function AssessmentPage() {
  const {
    answers,
    currentQuestion,
    currentIndex,
    questions,
    deeperEnabled,
    showDeeperPrompt,
    coverage,
    setAnswer,
    skipCurrent,
    declineCurrent,
    next,
    back,
    enableDeeper,
    declineDeeper,
    reset,
  } = useApp();

  const shownRef = useRef<string | null>(null);
  const shownAtRef = useRef<{ id: string; at: number } | null>(null);

  useEffect(() => {
    if (!currentQuestion || shownRef.current === currentQuestion.id) return;
    shownRef.current = currentQuestion.id;
    shownAtRef.current = { id: currentQuestion.id, at: Date.now() };
    analytics.recordQuestionShown(currentQuestion.id);
  }, [currentQuestion?.id]);

  const elapsedForCurrent = () => {
    const shownAt = shownAtRef.current;
    return shownAt && shownAt.id === currentQuestion?.id ? Date.now() - shownAt.at : 0;
  };

  const continueQuestion = () => {
    if (!currentQuestion) return;
    analytics.recordQuestionAnswered(currentQuestion.id, elapsedForCurrent());
    next();
  };

  const skipQuestion = () => {
    if (!currentQuestion) return;
    analytics.recordQuestionSkipped(currentQuestion.id, elapsedForCurrent());
    skipCurrent();
  };

  const declineQuestion = () => {
    if (!currentQuestion) return;
    analytics.recordQuestionDeclined(currentQuestion.id, elapsedForCurrent());
    declineCurrent();
  };

  if (showDeeperPrompt) {
    return (
      <section className="page" data-testid="deeper-prompt" aria-labelledby="deeper-title">
        <p className="eyebrow">Quick profile complete</p>
        <h1 id="deeper-title">Add a Deeper Profile?</h1>
        <p>
          Eight to sixteen optional questions can improve household economy, work, housing, and
          protection detail. Your current mapping-input coverage is <strong>{coverage}</strong>.
        </p>
        <div className="hero__actions">
          <Button onClick={enableDeeper} data-testid="enable-deeper">
            Add Deeper Profile
          </Button>
          <Button variant="secondary" onClick={declineDeeper} data-testid="decline-deeper">
            See exploratory result
          </Button>
        </div>
      </section>
    );
  }

  if (!currentQuestion) {
    return (
      <ErrorState
        title="We lost the current question"
        description="Start the profile again to continue."
        actionLabel="Start over"
        onAction={reset}
      />
    );
  }

  const answered = isAnswered(answers[currentQuestion.id]);
  const questionNumber = currentIndex + 1;
  const total = questions.length;

  return (
    <div data-testid="assessment">
      <StepShell
        eyebrow={deeperEnabled ? 'Deeper profile' : 'Quick profile'}
        title={currentQuestion.prompt}
        progress={<ProgressBar current={questionNumber} total={total} />}
        actions={
          <>
            {currentIndex > 0 ? (
              <Button variant="secondary" onClick={back} data-testid="back">
                Back
              </Button>
            ) : null}
            {currentQuestion.skipAllowed ? (
              <Button variant="quiet" onClick={skipQuestion} data-testid="skip">
                Skip this question
              </Button>
            ) : null}
            {DECLINE_ALLOWED.has(currentQuestion.id) ? (
              <Button variant="quiet" onClick={declineQuestion} data-testid="decline">
                Prefer not to say
              </Button>
            ) : null}
            <Button onClick={continueQuestion} disabled={!answered} data-testid="continue">
              Continue
            </Button>
          </>
        }
      >
        {currentQuestion.type === 'single' ? (
          <div
            className="option-list"
            role="radiogroup"
            aria-label={currentQuestion.prompt}
            data-testid={`question-${currentQuestion.id}`}
          >
            {(currentQuestion.options ?? []).map((option) => (
              <label
                className={`option${answers[currentQuestion.id] === option.value ? ' option--selected' : ''}`}
                key={option.value}
              >
                <input
                  type="radio"
                  name={currentQuestion.id}
                  value={option.value}
                  checked={answers[currentQuestion.id] === option.value}
                  onChange={() => setAnswer(currentQuestion.id, option.value)}
                  data-testid={`option-${option.value}`}
                />
                <span>{option.label}</span>
              </label>
            ))}
          </div>
        ) : null}

        {currentQuestion.type === 'number' ? (
          <div className="field">
            <label htmlFor={`input-${currentQuestion.id}`}>Your answer</label>
            <input
              id={`input-${currentQuestion.id}`}
              type="number"
              min={currentQuestion.min}
              max={currentQuestion.max}
              value={
                typeof answers[currentQuestion.id] === 'number'
                  ? String(answers[currentQuestion.id])
                  : ''
              }
              onChange={(event) => {
                const value = event.target.value;
                setAnswer(
                  currentQuestion.id,
                  value === '' ? null : Number(value),
                );
              }}
              data-testid={`question-${currentQuestion.id}`}
            />
          </div>
        ) : null}

        {currentQuestion.type === 'text' || currentQuestion.type === 'multi' ? (
          <div className="field">
            <label htmlFor={`input-${currentQuestion.id}`}>Your answer</label>
            <input
              id={`input-${currentQuestion.id}`}
              type="text"
              value={
                typeof answers[currentQuestion.id] === 'string'
                  ? String(answers[currentQuestion.id])
                  : ''
              }
              onChange={(event) => setAnswer(currentQuestion.id, event.target.value)}
              data-testid={`question-${currentQuestion.id}`}
            />
          </div>
        ) : null}
      </StepShell>
    </div>
  );
}