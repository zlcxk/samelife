import { useState } from 'react';
import { useApp } from '../app/AppState';
import { navigate } from '../app/router';
import { ARCHETYPES } from '../data/synthetic';
import { DIMENSION_LABELS } from '../domain/dimensions';
import type { FeedbackCategory } from '../domain/types';
import { Button, EmptyState } from '../ui/interaction';
import { useDocumentMeta } from '../ui/meta';

const FEEDBACK_OPTIONS: { category: FeedbackCategory; label: string }[] = [
  { category: 'accurate', label: 'This feels accurate' },
  { category: 'not_right', label: 'This does not feel right' },
  { category: 'story_not_representative', label: 'The story does not represent this group' },
  { category: 'regional_detail_wrong', label: 'A regional detail is missing or wrong' },
];

export default function ResultPage() {
  const {
    result,
    consent,
    message,
    startAssessment,
    grantConsent,
    revokeConsent,
    saveResult,
    deleteSaved,
    submitFeedback,
  } = useApp();
  const [feedbackSent, setFeedbackSent] = useState<FeedbackCategory | null>(null);

  useDocumentMeta({
    title: result ? `${result.primaryMatch.candidate.nameEn} — SAME LIFE` : 'Your result — SAME LIFE',
    description: result
      ? `${result.primaryMatch.candidate.nameEn}: a population-level comparison, not a personal prediction.`
      : 'Your SAME LIFE result.',
  });

  if (!result) {
    return (
      <EmptyState
        title="No result yet"
        description="Complete a Quick Profile to see a mapped life type."
        actionLabel="Start the profile"
        onAction={startAssessment}
      />
    );
  }

  const candidate = result.primaryMatch.candidate;
  const publishedArchetype = ARCHETYPES.find(
    (archetype) => archetype.id === candidate.archetypeId && archetype.status === 'Published',
  );
  const alternative = result.alternativeMatch;

  return (
    <div className="result" data-testid="result">
      <section className="result-hero" aria-labelledby="result-title">
        <p className="eyebrow">Your China Life Match</p>
        <p className="exploratory-badge" data-testid="exploratory-match">
          Exploratory match
        </p>
        <h1 id="result-title" data-testid="primary-match">
          {candidate.nameEn}
        </h1>
        <p className="sample-card__zh" lang="zh-CN">
          {candidate.nameZh}
        </p>
        <p className="hero__lede">{publishedArchetype?.summary ?? candidate.nameEn}</p>
        <p className="hero__boundary">
          A population-level comparison, not a personal prediction.
        </p>
        <div className="hero__actions">
          {publishedArchetype ? (
            <Button
              onClick={() => navigate({ name: 'archetype', id: publishedArchetype.id })}
              data-testid="open-profile"
            >
              Explore this life
            </Button>
          ) : null}
          <Button
            variant="secondary"
            onClick={() => navigate({ name: 'postcard' })}
            data-testid="create-postcard"
          >
            Create a postcard
          </Button>
        </div>
        {publishedArchetype?.media[0] ? (
          <figure className="result-visual" data-testid="role-preview">
            {publishedArchetype.media[0].url ? (
              <img
                className="result-visual__image"
                src={publishedArchetype.media[0].url}
                alt={publishedArchetype.media[0].alt}
                loading="lazy"
              />
            ) : (
              <div
                className="media-placeholder"
                role="img"
                aria-label={publishedArchetype.media[0].alt}
              >
                <span>Illustrative scene</span>
              </div>
            )}
            <figcaption>
              Illustrative scene · {publishedArchetype.media[0].source} ·{' '}
              {publishedArchetype.media[0].license}
            </figcaption>
          </figure>
        ) : null}
      </section>

      <section className="why-match" data-testid="why-match" aria-labelledby="why-title">
        <h2 id="why-title">Why this match</h2>
        <p>{result.whyMatch}</p>
      </section>

      {message ? (
        <p className="notice" role="status" data-testid="result-message">
          {message}
        </p>
      ) : null}

      <p className="notice" data-testid="exploratory-notice">
        This is a prototype comparison using synthetic fixture data. It is not a validated
        statistical match, and no similarity percentage is claimed.
      </p>

      <section className="material-differences" aria-labelledby="material-title">
        <h2 id="material-title">Where life differs</h2>
        <ul data-testid="material-differences">
          {result.materialDifferences.length > 0 ? (
            result.materialDifferences.map((difference) => (
              <li key={difference.dimension}>
                <strong>{DIMENSION_LABELS[difference.dimension]}</strong>: {difference.note}
              </li>
            ))
          ) : (
            <li>No material differences were detected in the compared dimensions.</li>
          )}
        </ul>
      </section>

      {alternative ? (
        <section className="alternative-card" aria-labelledby="alternative-title">
          <p className="eyebrow">Alternative candidate</p>
          <h2 id="alternative-title">{alternative.candidate.nameEn}</h2>
          <p lang="zh-CN">{alternative.candidate.nameZh}</p>
          <p>
            The top candidates are close enough that this alternative should be considered rather
            than treated as a single certain answer.
          </p>
        </section>
      ) : null}

      <details className="result-details" data-testid="method-details">
        <summary>Method and data limits</summary>
        <dl className="method-grid">
          <div>
            <dt>Mapping inputs coverage</dt>
            <dd data-testid="coverage">{result.profileCoverage}</dd>
          </div>
          <div>
            <dt>Data quality</dt>
            <dd>{result.dataQuality}</dd>
          </div>
          <div>
            <dt>Content confidence</dt>
            <dd>{result.contentConfidence}</dd>
          </div>
          <div>
            <dt>Data freshness</dt>
            <dd>{result.dataFreshness}</dd>
          </div>
        </dl>
        <p>
          This is a fixture mapping. No calibrated confidence or similarity percentage is
          claimed. <a href="#/model-card">Read the model card</a>.
        </p>
        <div className="dimension-columns" aria-label="Dimension comparison">
          <div>
            <h3>Similar dimensions</h3>
            <ul data-testid="similar-dimensions">
              {result.similarDimensions.map((dimension) => (
                <li key={dimension}>{DIMENSION_LABELS[dimension]}</li>
              ))}
            </ul>
          </div>
          <div>
            <h3>Different dimensions</h3>
            <ul data-testid="different-dimensions">
              {result.differentDimensions.length > 0 ? (
                result.differentDimensions.map((dimension) => (
                  <li key={dimension}>{DIMENSION_LABELS[dimension]}</li>
                ))
              ) : (
                <li>No large differences in the compared dimensions.</li>
              )}
            </ul>
          </div>
          <div>
            <h3>Not comparable</h3>
            <ul data-testid="non-comparable-dimensions">
              {result.nonComparableDimensions.map((dimension) => (
                <li key={dimension}>{DIMENSION_LABELS[dimension]}</li>
              ))}
            </ul>
          </div>
        </div>
        <ul data-testid="result-versions">
          <li>Assessment: {result.versions.assessment}</li>
          <li>Mapping model: {result.versions.mappingModel}</li>
          <li>Data snapshot: {result.versions.dataSnapshot}</li>
          <li>Content: {result.versions.content}</li>
          <li>Model card: {result.modelCardId}</li>
        </ul>
      </details>

      <section className="feedback-panel" aria-labelledby="feedback-title">
        <h2 id="feedback-title">Does this result feel right?</h2>
        <div className="hero__actions">
          {FEEDBACK_OPTIONS.map((option) => (
            <Button
              key={option.category}
              variant={feedbackSent === option.category ? 'primary' : 'secondary'}
              onClick={() => {
                submitFeedback(option.category);
                setFeedbackSent(option.category);
              }}
              data-testid={`feedback-${option.category}`}
            >
              {option.label}
            </Button>
          ))}
        </div>
      </section>

      <section className="privacy-panel" aria-labelledby="save-title">
        <h2 id="save-title">Save or delete this result</h2>
        <p>
          Answers stay in this session by default. Saving is optional and requires separate
          consent.
        </p>
        <div className="hero__actions">
          {!consent ? (
            <Button onClick={grantConsent} data-testid="grant-consent">
              Allow saving this result
            </Button>
          ) : (
            <>
              <Button onClick={saveResult} data-testid="save-result">
                Save result
              </Button>
              <Button variant="secondary" onClick={deleteSaved} data-testid="delete-saved">
                Delete saved result
              </Button>
              <Button variant="quiet" onClick={revokeConsent} data-testid="revoke-consent">
                Revoke consent
              </Button>
            </>
          )}
        </div>
      </section>
    </div>
  );
}