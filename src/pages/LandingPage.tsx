import { useEffect } from 'react';
import { ARCHETYPE, SYNTHETIC_NOTICE } from '../data/synthetic';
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
  { title: 'Work & industry', detail: 'Factories, trades and service work', image: IMAGE.factory, alt: 'Illustrative industrial work scene' },
  { title: 'Rural & county life', detail: 'Farming, small towns and local households', image: IMAGE.rural, alt: 'Rural village homes and road in China' },
  { title: 'Everyday city life', detail: 'Markets, commutes and neighborhood routines', image: IMAGE.market, alt: 'People shopping at a neighborhood market in Beijing' },
];

export default function LandingPage() {
  const { startAssessment } = useApp();

  useEffect(() => {
    analytics.record('landing_view');
  }, []);

  useDocumentMeta({
    title: 'SAME LIFE — Explore everyday life in China',
    description:
      'Discover how people in China live across different social positions, regions, jobs and households. A population-level comparison, not a personal prediction.',
  });

  return (
    <div className="landing landing--redesign" data-testid="landing">
      <section className="landing-hero" aria-labelledby="landing-title">
        <div className="landing-hero__copy">
          <p className="eyebrow"><span className="eyebrow__dot" /> UNITED STATES <span aria-hidden="true">→</span> CHINA</p>
          <h1 id="landing-title">Your life, seen from another side.</h1>
          <p className="landing-hero__lede">
            Discover how people in China live at a comparable place in society — beyond income alone.
          </p>
          <p className="hero__boundary" data-testid="boundary-notice">
            A population-level comparison, not a personal prediction.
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
          <div className="landing-proof" aria-label="Privacy and experience highlights">
            <span><strong>12</strong> quick questions</span>
            <span><strong>No</strong> exact salary</span>
            <span><strong>No</strong> account required</span>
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
            <div className="hero-photo__caption">
              <span>EVERYDAY CHINA</span>
              <span>01 / 04</span>
            </div>
          </div>
          <aside className="hero-feature-card" data-testid="sample-card" aria-labelledby="sample-title">
            <div className="hero-feature-card__top">
              <span className="status-dot" />
              <span>ILLUSTRATIVE PROFILE</span>
            </div>
            <p className="hero-feature-card__kicker">A life shaped by work and family</p>
            <h2 id="sample-title">{ARCHETYPE.nameEn}</h2>
            <p className="sample-card__zh" lang="zh-CN">{ARCHETYPE.nameZh}</p>
            <p className="hero-feature-card__summary">{ARCHETYPE.summary}</p>
            <p className="notice notice--compact">{SYNTHETIC_NOTICE}</p>
            <a className="text-link" href={`#/atlas/${ARCHETYPE.id}`}>
              Read the sample profile <span aria-hidden="true">↗</span>
            </a>
          </aside>
        </div>
      </section>

      <section className="landing-trust" aria-label="How SAME LIFE works">
        <div><span className="trust-icon">◎</span><span><strong>More than income</strong><small>Work, family, housing and place</small></span></div>
        <div><span className="trust-icon">⌕</span><span><strong>Evidence-led</strong><small>Facts, sources and clear limitations</small></span></div>
        <div><span className="trust-icon">↗</span><span><strong>Private by default</strong><small>Share a story, not your answers</small></span></div>
      </section>

      <section className="landing-section" aria-labelledby="explore-title">
        <div className="section-heading">
          <div>
            <p className="eyebrow">START EXPLORING</p>
            <h2 id="explore-title">A closer look at everyday life.</h2>
            <p>Go beyond headlines. Meet the people, households and routines behind the numbers.</p>
          </div>
          <a className="section-link" href="#/atlas">Browse the Atlas <span aria-hidden="true">→</span></a>
        </div>
        <div className="landing-domain-grid">
          {domains.map((domain, index) => (
            <a className="landing-domain-card" href="#/atlas" key={domain.title}>
              <div className="landing-domain-card__image">
                <img src={domain.image} alt={domain.alt} loading="lazy" />
                <span className="image-index">0{index + 1}</span>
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
          <p className="eyebrow">A DIFFERENT KIND OF COMPARISON</p>
          <h2 id="method-title">Same coordinates. A different social context.</h2>
          <p>We look at the wider picture — not just what someone earns, but the conditions that shape everyday life.</p>
          <a className="section-link" href="#/model-card">How the comparison works <span aria-hidden="true">→</span></a>
        </div>
        <div className="method-points">
          <div><span>01</span><div><h3>Understand your position</h3><p>Household resources, work, education, housing and protection.</p></div></div>
          <div><span>02</span><div><h3>Find a comparable group</h3><p>Compare social positions, while keeping important differences visible.</p></div></div>
          <div><span>03</span><div><h3>Explore lives in context</h3><p>Read the stories, routines and realities behind a population profile.</p></div></div>
        </div>
      </section>

      <section className="landing-cta" aria-labelledby="cta-title">
        <div>
          <p className="eyebrow">START WITH YOUR STORY</p>
          <h2 id="cta-title">Curious where your coordinates lead?</h2>
          <p>A short, private profile is the starting point. You can also explore China without taking the quiz.</p>
        </div>
        <div className="landing-cta__actions">
          <Button onClick={startAssessment}>Find my China life <span aria-hidden="true">↗</span></Button>
          <a href="#/atlas" className="section-link">Explore the Atlas →</a>
        </div>
      </section>

      <section className="privacy-panel landing-privacy" aria-labelledby="privacy-title">
        <div>
          <p className="eyebrow">YOUR INFORMATION</p>
          <h2 id="privacy-title">Private by default.</h2>
          <p data-testid="privacy-notice">{PRIVACY_NOTICE}</p>
        </div>
        <a className="text-link" href="#/model-card" data-testid="method-link">Privacy & methodology <span aria-hidden="true">↗</span></a>
      </section>
      <p className="image-note">Photography is illustrative in this prototype. Published life profiles will use reviewed and appropriately licensed media.</p>
    </div>
  );
}
