import { useEffect } from 'react';
import { ARCHETYPE } from '../data/synthetic';
import { PRIVACY_NOTICE } from '../domain/privacy';
import { useApp } from '../app/AppState';
import { navigate } from '../app/router';
import { analytics } from '../app/services';
import { Button } from '../ui/interaction';
import { useDocumentMeta } from '../ui/meta';

const IMAGE = {
  hero: 'https://images.unsplash.com/photo-1697859654964-3efe30b6f1ec?auto=format&fit=crop&w=1600&q=85',
  market: 'https://images.unsplash.com/photo-1750513450692-8674319f31fb?auto=format&fit=crop&w=900&q=82',
  rural: 'https://images.unsplash.com/photo-1776687856110-a1f738a07a6b?auto=format&fit=crop&w=900&q=82',
  factory: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=900&q=82',
};

const domains = [
  { title: 'Work & industry', detail: 'Factory floors, skilled trades and local services', image: IMAGE.factory, alt: 'Illustrative industrial work scene' },
  { title: 'Rural & county life', detail: 'Daily life in villages and county towns', image: IMAGE.rural, alt: 'Rural village homes and road in China' },
  { title: 'Everyday city life', detail: 'Markets, commutes and neighborhood streets', image: IMAGE.market, alt: 'People shopping at a neighborhood market in Beijing' },
];

export default function LandingPage() {
  const { startAssessment } = useApp();

  useEffect(() => {
    analytics.record('landing_view');
  }, []);

  useDocumentMeta({
    title: 'SAME LIFE — Explore everyday life in China',
    description:
      'Discover how people in China live across different social positions, regions, jobs and households. A group comparison, not a personal prediction.',
  });

  return (
    <div className="landing landing--redesign" data-testid="landing">
      <section className="landing-hero" aria-labelledby="landing-title">
        <div className="landing-hero__copy">
          <p className="eyebrow">UNITED STATES <span aria-hidden="true">→</span> CHINA</p>
          <h1 id="landing-title">Your life, seen from another side.</h1>
          <p className="landing-hero__lede">
            Discover a life in China shaped by circumstances similar to yours — from work and family to housing and place.
          </p>
          <p className="hero__boundary" data-testid="boundary-notice">
            A group comparison, not a personal prediction.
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
          <div className="landing-proof" aria-label="Quick profile details">
            <span>12 questions</span>
            <span>No exact salary</span>
            <span>No account needed</span>
          </div>
        </div>

        <div className="landing-hero__visual">
          <div className="hero-photo-wrap">
            <img
              className="hero-photo"
              src={IMAGE.hero}
              alt="A busy commercial street in Shanghai at night"
              fetchPriority="high"
            />
          </div>
          <aside className="hero-feature-card" data-testid="sample-card" aria-labelledby="sample-title">
            <div className="hero-feature-card__top">A SAMPLE LIFE</div>
            <h2 id="sample-title">{ARCHETYPE.nameEn}</h2>
            <p className="hero-feature-card__summary">
              A household shaped by rotating factory shifts, shared care and a home near work.
            </p>
            <p className="notice notice--compact">Illustrative sample — not real population data.</p>
            <a className="text-link" href={`#/atlas/${ARCHETYPE.id}`}>
              View example <span aria-hidden="true">↗</span>
            </a>
          </aside>
        </div>
      </section>

      <section className="landing-trust" aria-label="What matters">
        <div><strong>More than income</strong></div>
        <div><strong>Grounded in evidence</strong></div>
        <div><strong>Private by default</strong></div>
      </section>

      <section className="landing-section" aria-labelledby="explore-title">
        <div className="section-heading">
          <div>
            <h2 id="explore-title">A closer look at everyday life.</h2>
            <p>Explore the work, places and routines behind the headlines.</p>
          </div>
          <a className="section-link" href="#/atlas">Browse all lives <span aria-hidden="true">→</span></a>
        </div>
        <div className="landing-domain-grid">
          {domains.map((domain) => (
            <a className="landing-domain-card" href="#/atlas" key={domain.title}>
              <div className="landing-domain-card__image">
                <img src={domain.image} alt={domain.alt} loading="lazy" />
              </div>
              <div className="landing-domain-card__body">
                <div>
                  <h3>{domain.title}</h3>
                  <p>{domain.detail}</p>
                </div>
                <span className="card-arrow" aria-hidden="true">↗</span>
              </div>
            </a>
          ))}
        </div>
      </section>

      <section className="landing-method" aria-labelledby="method-title">
        <div className="landing-method__intro">
          <h2 id="method-title">Life is shaped by more than income.</h2>
          <p>Work, family, housing and where you live all shape everyday choices.</p>
          <a className="section-link" href="#/model-card">How it works <span aria-hidden="true">→</span></a>
        </div>
        <div className="method-points">
          <div><h3>Start with your household</h3><p>Consider work, income, family and housing together.</p></div>
          <div><h3>Find a similar place</h3><p>Compare circumstances, not job titles.</p></div>
          <div><h3>See everyday life</h3><p>Stories bring the details behind the numbers to life.</p></div>
        </div>
      </section>

      <section className="landing-cta" aria-labelledby="cta-title">
        <div>
          <h2 id="cta-title">Curious what a similar life in China looks like?</h2>
          <p>Start with a short profile, or explore the Atlas on your own.</p>
        </div>
        <div className="landing-cta__actions">
          <Button onClick={startAssessment}>Find my China life <span aria-hidden="true">↗</span></Button>
          <a href="#/atlas" className="section-link">Explore all lives →</a>
        </div>
      </section>

      <section className="privacy-panel landing-privacy" aria-labelledby="privacy-title">
        <div>
          <h2 id="privacy-title">Your answers stay private.</h2>
          <p data-testid="privacy-notice">{PRIVACY_NOTICE}</p>
        </div>
        <a className="text-link" href="#/model-card" data-testid="method-link">Privacy & methodology <span aria-hidden="true">↗</span></a>
      </section>
      <p className="image-note">Images are illustrative in this prototype.</p>
    </div>
  );
}
