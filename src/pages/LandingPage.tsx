import { useEffect } from 'react';
import { useApp } from '../app/AppState';
import { navigate } from '../app/router';
import { analytics } from '../app/services';
import { Button } from '../ui/interaction';
import { useDocumentMeta } from '../ui/meta';

const HERO_IMAGE =
  'https://images.unsplash.com/photo-1697859654964-3efe30b6f1ec?auto=format&fit=crop&w=1600&q=85';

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
    <div className="landing landing--redesign" data-testid="landing">
      <section className="landing-hero" aria-labelledby="landing-title">
        <div className="landing-hero__copy">
          <h1 id="landing-title">SAME LIFE</h1>
          <p className="landing-hero__lede">
            Understand your social position and explore a comparable life in China.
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
        </div>

        <div className="landing-hero__visual">
          <div className="hero-photo-wrap">
            <img
              className="hero-photo"
              src={HERO_IMAGE}
              alt="A busy commercial street in Shanghai at night"
              fetchPriority="high"
            />
          </div>
        </div>
      </section>

      <section className="privacy-panel landing-privacy" aria-labelledby="privacy-title">
        <div>
          <h2 id="privacy-title">Private by default.</h2>
          <p data-testid="privacy-notice">
            No account is required. Your answers stay in this session by default.
          </p>
          <p className="prototype-note" data-testid="boundary-notice">
            Prototype with illustrative data — a population-level comparison, not a personal
            prediction.
          </p>
        </div>
        <a className="text-link" href="#/model-card" data-testid="method-link">
          Privacy & methodology <span aria-hidden="true">↗</span>
        </a>
      </section>
      <p className="image-note">Photography is illustrative.</p>
    </div>
  );
}