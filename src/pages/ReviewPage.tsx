import { useApp } from '../app/AppState';
import { navigate } from '../app/router';
import { analytics } from '../app/services';
import { ASSESSMENT_TEMPLATE } from '../data/synthetic';
import { computeCoverage } from '../domain/assessment';
import { PRIVACY_NOTICE } from '../domain/privacy';
import { Button, ErrorState, Field } from '../ui/interaction';

const EDITABLE_IDS = [
  'geography',
  'us_region',
  'age_band',
  'household_size',
  'household_structure',
  'earners',
  'household_income',
  'income_stability',
  'employment_status',
  'occupation',
  'housing_tenure',
  'housing_burden',
  'education',
  'lifecycle',
  'protection',
];

export default function ReviewPage() {
  const { answers, coverage, profile, setAnswer, submitProfile, reviewProfile } = useApp();

  if (!profile) {
    return (
      <ErrorState
        title="No profile to review yet"
        description="Build a Quick Profile first, then review it here."
        actionLabel="Build my profile"
        onAction={reviewProfile}
      />
    );
  }

  const questions = ASSESSMENT_TEMPLATE.quickQuestions.filter((question) =>
    EDITABLE_IDS.includes(question.id),
  );
  const { profileCompleteness } = computeCoverage(answers, ASSESSMENT_TEMPLATE);
  const missing = new Set(
    ASSESSMENT_TEMPLATE.quickQuestions
      .filter((question) => answers[question.id] === null || answers[question.id] === undefined)
      .map((question) => question.dimension),
  );

  return (
    <section className="page review" data-testid="review" aria-labelledby="review-title">
      <p className="eyebrow">Profile check</p>
      <h1 id="review-title">Review your profile</h1>
      <p>
        Mapping inputs coverage: <strong data-testid="review-coverage">{coverage}</strong>
      </p>
      <p>
        Profile completeness:{' '}
        <strong data-testid="profile-completeness">{profileCompleteness}</strong>
      </p>
      <p className="notice">
        {missing.size === 0
          ? 'All core dimensions are present.'
          : `Missing core dimensions: ${[...missing].join(', ')}. Missing dimensions lower the result granularity; nothing is silently filled in.`}
      </p>

      <form
        className="review-form"
        onSubmit={(event) => {
          event.preventDefault();
          submitProfile();
        }}
      >
        {questions.map((question) => (
          <Field key={question.id} label={question.prompt}>
            {({ inputId }) =>
              question.type === 'single' ? (
                <select
                  id={inputId}
                  value={typeof answers[question.id] === 'string' ? String(answers[question.id]) : ''}
                  onChange={(event) => {
                    analytics.recordProfileEdit(question.dimension);
                    setAnswer(question.id, event.target.value === '' ? null : event.target.value);
                  }}
                  data-testid={`review-${question.id}`}
                >
                  <option value="">Prefer not to say</option>
                  {(question.options ?? []).map((option) => (
                    <option value={option.value} key={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              ) : (
                <input
                  id={inputId}
                  type="number"
                  min={question.min}
                  max={question.max}
                  value={
                    typeof answers[question.id] === 'number' ? String(answers[question.id]) : ''
                  }
                  onChange={(event) => {
                    analytics.recordProfileEdit(question.dimension);
                    setAnswer(
                      question.id,
                      event.target.value === '' ? null : Number(event.target.value),
                    );
                  }}
                  data-testid={`review-${question.id}`}
                />
              )
            }
          </Field>
        ))}

        <p className="notice">{PRIVACY_NOTICE}</p>

        <div className="hero__actions">
          <Button
            variant="secondary"
            onClick={() => navigate({ name: 'assessment' })}
            data-testid="back-to-questions"
          >
            Back to questions
          </Button>
          <Button type="submit" data-testid="confirm-result">
            See my result
          </Button>
        </div>
      </form>
    </section>
  );
}