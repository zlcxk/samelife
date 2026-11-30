import { useMemo, useState } from 'react';
import { ARCHETYPES, ATLAS_DOMAINS, SYNTHETIC_NOTICE } from '../data/synthetic';
import { EmptyState } from '../ui/interaction';
import { useDocumentMeta } from '../ui/meta';

const published = ARCHETYPES.filter((archetype) => archetype.status === 'Published');

const DOMAIN_META: Record<string, { intro: string; image: string }> = {
  'Rural & Agricultural Life': {
    intro: 'Farming households, village routines and rural change.',
    image: 'https://images.unsplash.com/photo-1776687856110-a1f738a07a6b?auto=format&fit=crop&w=800&q=82',
  },
  'Migrant & Mobile Life': {
    intro: 'People whose work, home and family cross regions.',
    image: 'https://images.unsplash.com/photo-1697859654964-3efe30b6f1ec?auto=format&fit=crop&w=800&q=82',
  },
  'Industrial & Skilled Labor': {
    intro: 'Factory work, skilled trades and industrial communities.',
    image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=800&q=82',
  },
  'Platform & Gig Economy': {
    intro: 'Delivery, driving, independent work and platform routines.',
    image: 'https://images.unsplash.com/photo-1750513450692-8674319f31fb?auto=format&fit=crop&w=800&q=82',
  },
  'Service & Care Work': {
    intro: 'The people who keep neighborhoods, shops and services running.',
    image: 'https://images.unsplash.com/photo-1750513450692-8674319f31fb?auto=format&fit=crop&w=800&q=82',
  },
  'County & Community Life': {
    intro: 'Everyday life in county towns and local communities.',
    image: 'https://images.unsplash.com/photo-1776687856110-a1f738a07a6b?auto=format&fit=crop&w=800&q=82',
  },
  'Salaried & Professional Life': {
    intro: 'Office work, professional careers and urban households.',
    image: 'https://images.unsplash.com/photo-1697859654964-3efe30b6f1ec?auto=format&fit=crop&w=800&q=82',
  },
  'Business & Self-Employment': {
    intro: 'Small businesses, family shops and independent livelihoods.',
    image: 'https://images.unsplash.com/photo-1750513450692-8674319f31fb?auto=format&fit=crop&w=800&q=82',
  },
  'Youth & Education': {
    intro: 'Students, early careers and the transition into work.',
    image: 'https://images.unsplash.com/photo-1697859654964-3efe30b6f1ec?auto=format&fit=crop&w=800&q=82',
  },
  'Retirement & Vulnerable Living': {
    intro: 'Later life, social support and households facing instability.',
    image: 'https://images.unsplash.com/photo-1776687856110-a1f738a07a6b?auto=format&fit=crop&w=800&q=82',
  },
};

function imageFor(archetype: (typeof published)[number]) {
  return DOMAIN_META[archetype.domain]?.image ?? DOMAIN_META['County & Community Life'].image;
}

export default function AtlasPage() {
  const [domain, setDomain] = useState('All domains');
  const [region, setRegion] = useState('All regions');
  const [lifeStage, setLifeStage] = useState('All life stages');
  const [query, setQuery] = useState('');

  useDocumentMeta({
    title: 'China Life Atlas — Explore everyday life in China | SAME LIFE',
    description:
      'Explore published profiles of people, households and everyday life across China. Search by work, region and life stage.',
  });

  const regions = useMemo(() => [...new Set(published.map((item) => item.region))], []);
  const lifeStages = useMemo(
    () => [...new Set(published.flatMap((item) => item.lifeStageTags))],
    [],
  );

  const filtered = published.filter((archetype) => {
    const haystack = [
      archetype.nameEn,
      archetype.nameZh,
      archetype.domain,
      archetype.region,
      archetype.summary,
      ...archetype.occupationTags,
      ...archetype.lifeStageTags,
    ].join(' ').toLowerCase();
    return (
      (domain === 'All domains' || archetype.domain === domain) &&
      (region === 'All regions' || archetype.region === region) &&
      (lifeStage === 'All life stages' || archetype.lifeStageTags.includes(lifeStage)) &&
      (!query.trim() || haystack.includes(query.trim().toLowerCase()))
    );
  });

  const clearFilters = () => {
    setDomain('All domains');
    setRegion('All regions');
    setLifeStage('All life stages');
    setQuery('');
  };

  return (
    <section className="atlas atlas--redesign" data-testid="atlas" aria-labelledby="atlas-title">
      <div className="atlas-intro">
        <div>
          <p className="eyebrow"><span className="eyebrow__dot" /> THE CHINA LIFE ATLAS</p>
          <h1 id="atlas-title">Explore the lives behind the numbers.</h1>
          <p className="atlas-intro__lede">
            A growing guide to the people, households and everyday realities that make up life across China.
          </p>
        </div>
        <div className="atlas-intro__aside">
          <span className="atlas-count">{published.length.toString().padStart(2, '0')}</span>
          <span className="atlas-count-label">published profile{published.length === 1 ? '' : 's'} in this prototype</span>
        </div>
      </div>

      <p className="notice atlas-notice">{SYNTHETIC_NOTICE}</p>

      <div className="atlas-search-row">
        <label className="atlas-search" htmlFor="atlas-search">
          <span aria-hidden="true">⌕</span>
          <input
            id="atlas-search"
            type="search"
            placeholder="Search people, work, households or places…"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            aria-label="Search people, work, households or places in China"
            data-testid="atlas-search"
          />
        </label>
        <div className="atlas-search-help">Explore by topic or use the filters below.</div>
      </div>

      <section className="atlas-domains" aria-labelledby="domains-title">
        <div className="section-heading section-heading--compact">
          <div>
            <p className="eyebrow">BROWSE BY TOPIC</p>
            <h2 id="domains-title">Everyday life, in many forms.</h2>
          </div>
          <span className="subtle-count">{ATLAS_DOMAINS.length} life domains</span>
        </div>
        <nav className="atlas-domain-list" aria-label="Atlas domains">
          {['All domains', ...ATLAS_DOMAINS].map((item) => {
            const count = item === 'All domains' ? published.length : published.filter((p) => p.domain === item).length;
            return (
              <button
                type="button"
                key={item}
                className={`atlas-domain-chip${domain === item ? ' is-active' : ''}`}
                aria-pressed={domain === item}
                aria-label={item}
                onClick={() => setDomain(item)}
                data-testid={`domain-${item}`}
              >
                <span>{item}</span>
                <small>{count}</small>
              </button>
            );
          })}
        </nav>
      </section>

      <section className="atlas-results" aria-labelledby="results-title">
        <div className="atlas-results__top">
          <div>
            <p className="eyebrow">PUBLISHED PROFILES</p>
            <h2 id="results-title">Find a life to explore.</h2>
          </div>
          <div className="atlas-filters">
            <label>
              <span>Region</span>
              <select value={region} onChange={(event) => setRegion(event.target.value)} data-testid="filter-region">
                <option>All regions</option>
                {regions.map((item) => <option key={item}>{item}</option>)}
              </select>
            </label>
            <label>
              <span>Life stage</span>
              <select value={lifeStage} onChange={(event) => setLifeStage(event.target.value)} data-testid="filter-life-stage">
                <option>All life stages</option>
                {lifeStages.map((item) => <option key={item}>{item}</option>)}
              </select>
            </label>
          </div>
        </div>

        <div className="atlas-results__meta">
          <span>{filtered.length} {filtered.length === 1 ? 'profile' : 'profiles'}</span>
          {(domain !== 'All domains' || region !== 'All regions' || lifeStage !== 'All life stages' || query) ? (
            <button type="button" className="clear-filters" onClick={clearFilters}>Clear filters ×</button>
          ) : (
            <span className="atlas-sort-note">Profiles are not ranked by social status.</span>
          )}
        </div>

        {filtered.length === 0 ? (
          <EmptyState
            title="No published profiles match these filters"
            description="Try another search or clear the filters. New profiles appear after editorial review."
            actionLabel="Clear filters"
            onAction={clearFilters}
          />
        ) : (
          <div className="atlas-grid atlas-grid--visual">
            {filtered.map((archetype) => (
              <article className="atlas-card atlas-card--visual" key={archetype.id} data-testid={`atlas-card-${archetype.id}`}>
                <a className="atlas-card__image" href={`#/atlas/${archetype.id}`} aria-label={`Explore ${archetype.nameEn}`}>
                  <img src={imageFor(archetype)} alt={`Illustrative scene for ${archetype.nameEn}`} loading="lazy" />
                  <span className="atlas-card__image-label">ILLUSTRATIVE SCENE</span>
                  <span className="atlas-card__open" aria-hidden="true">↗</span>
                </a>
                <div className="atlas-card__body">
                  <div className="atlas-card__eyebrow">
                    <span>{archetype.domain}</span>
                    <span>{archetype.region}</span>
                  </div>
                  <h3>{archetype.nameEn}</h3>
                  <p className="sample-card__zh" lang="zh-CN">{archetype.nameZh}</p>
                  <p className="atlas-card__summary">{archetype.summary}</p>
                  <div className="atlas-card__tags">
                    {archetype.lifeStageTags.slice(0, 2).map((tag) => <span key={tag}>{tag}</span>)}
                    {archetype.occupationTags.slice(0, 1).map((tag) => <span key={tag}>{tag}</span>)}
                  </div>
                  <a className="atlas-card__link" href={`#/atlas/${archetype.id}`}>Explore this life <span aria-hidden="true">→</span></a>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
      <p className="image-note">Images are illustrative. Each published profile will identify the media source, license and context.</p>
    </section>
  );
}
