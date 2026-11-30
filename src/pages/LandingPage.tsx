import { useEffect } from 'react';
import { ARCHETYPE, SYNTHETIC_NOTICE } from '../data/synthetic';
import { PRIVACY_NOTICE } from '../domain/privacy';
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
    title: 'SAME LIFE — A population-level comparison',
    description:
      'See what everyday life looks like for people in China with a social position like yours. A population-level comparison, not a personal prediction.',
  });

  return (
    <div className="landing" data-testid="landing">
      <section className="hero" aria-labelledby="landing-title">
        <p className="eyebrow">United States → China</p>
        <h1 id="landing-title">SAME LIFE</h1>
        <p className="hero__lede">
          See what everyday life looks like for people in China with a social position like yours.
        </p>
        <p className="hero__boundary" data-testid="boundary-notice">
          A population-level comparison, not a personal prediction.
        </p>
        <div className="hero__actions">
          <Button onClick={startAssessment} data-testid="start-assessment">
            Find my China Life Type
          </Button>
          <Button
            variant="secondary"
            onClick={() => navigate({ name: 'atlas' })}
            data-testid="browse-atlas"
          >
            Explore the Atlas
          </Button>
        </div>
      </section>

      <aside className="sample-card" data-testid="sample-card" aria-labelledby="sample-title">
        <p className="eyebrow">Illustrative example</p>
        <h2 id="sample-title">{ARCHETYPE.nameEn}</h2>
        <p className="sample-card__zh" lang="zh-CN">
          {ARCHETYPE.nameZh}
        </p>
        <p>{ARCHETYPE.summary}</p>
        <p className="notice">{SYNTHETIC_NOTICE}</p>
        <a className="text-link" href={`#/atlas/${ARCHETYPE.id}`}>
          Read the illustrative profile
        </a>
      </aside>

      <section className="value-grid" aria-labelledby="value-title">
        <h2 id="value-title">What you can learn</h2>
        <div className="value-card">
          <h3>A broader view than income</h3>
          <p>Household, work, housing, education, and protection are considered together.</p>
        </div>
        <div className="value-card">
          <h3>Evidence before story</h3>
          <p>Every key fact in the prototype points to a source, a year, and a region.</p>
        </div>
        <div className="value-card">
          <h3>Share a life, not your data</h3>
          <p>Postcards hide income, assets, debt, family identity, and raw answers by default.</p>
        </div>
      </section>

      <section className="privacy-panel" aria-labelledby="privacy-title">
        <h2 id="privacy-title">Private by default</h2>
        <p data-testid="privacy-notice">{PRIVACY_NOTICE}</p>
        <a className="text-link" href="#/model-card" data-testid="method-link">
          How the comparison works
        </a>
      </section>
    </div>
  );
}