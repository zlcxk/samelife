import { useEffect } from 'react';
import { useApp } from '../app/AppState';
import { navigate } from '../app/router';
import { analytics } from '../app/services';
import { Button } from '../ui/interaction';
import { useDocumentMeta } from '../ui/meta';

export default function LandingPage() {
  const { startAssessment } = useApp();

  useEffect(() => {
    analytics.record('landing_view');
  }, []);

  useDocumentMeta({
    title: 'SAME LIFE — Explore everyday life in China',
    description:
      'Understand your social position and explore a comparable life in China.',
  });

  return (
    <div className="landing landing--redesign landing--centered" data-testid="landing">
      <section className="landing-hero" aria-labelledby="landing-title">
        <div className="landing-hero__copy">
          <h1 id="landing-title">
            <span className="landing-hero__title-line">Your life, </span>
            <span className="landing-hero__title-line">seen from another side.</span>
          </h1>
          <p className="landing-hero__lede">
            Discover a life in China shaped by circumstances similar to yours.
          </p>
          <div className="hero__actions">
            <Button onClick={startAssessment} data-testid="start-assessment">
              Find my China life <span aria-hidden="true">↗</span>
            </Button>
            <Button
              variant="secondary"
              onClick={() => navigate({ name: 'atlas' })}
              data-testid="browse-atlas"
            >
              Explore all lives
            </Button>
          </div>
          <div className="landing-hero__note">
            <p data-testid="privacy-notice">
              No account is required. Your answers stay in this session by default.
            </p>
            <p data-testid="boundary-notice">
              Prototype with illustrative data — a population-level comparison, not a personal
              prediction.
            </p>
            <a className="text-link" href="#/model-card" data-testid="method-link">
              Privacy & methodology <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}