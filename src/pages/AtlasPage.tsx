import { useMemo, useState } from 'react';
import { ARCHETYPES, ATLAS_DOMAINS, SYNTHETIC_NOTICE } from '../data/synthetic';
import { EmptyState } from '../ui/interaction';
import { useDocumentMeta } from '../ui/meta';

const published = ARCHETYPES.filter((archetype) => archetype.status === 'Published');

export default function AtlasPage() {
  const [domain, setDomain] = useState('All domains');
  const [region, setRegion] = useState('All regions');
  const [lifeStage, setLifeStage] = useState('All life stages');

  useDocumentMeta({
    title: 'China Life Atlas — SAME LIFE',
    description:
      'Browse published, evidence-backed profiles of everyday life in China. No social-rank ordering.',
  });

  const regions = useMemo(() => [...new Set(published.map((item) => item.region))], []);
  const lifeStages = useMemo(
    () => [...new Set(published.flatMap((item) => item.lifeStageTags))],
    [],
  );
  const filtered = published.filter(
    (archetype) =>
      (domain === 'All domains' || archetype.domain === domain) &&
      (region === 'All regions' || archetype.region === region) &&
      (lifeStage === 'All life stages' || archetype.lifeStageTags.includes(lifeStage)),
  );

  const clearFilters = () => {
    setDomain('All domains');
    setRegion('All regions');
    setLifeStage('All life stages');
  };

  return (
    <section className="atlas" data-testid="atlas" aria-labelledby="atlas-title">
      <p className="eyebrow">Public directory</p>
      <h1 id="atlas-title">China Life Atlas</h1>
      <p>
        Browse published profiles of everyday life in China. The Atlas is a navigation aid, not a
        ranking of social positions.
      </p>
      <p className="notice">{SYNTHETIC_NOTICE}</p>

      <nav className="domain-nav" aria-label="Atlas domains">
        {['All domains', ...ATLAS_DOMAINS].map((item) => (
          <button
            type="button"
            key={item}
            className={`chip${domain === item ? ' chip--active' : ''}`}
            aria-pressed={domain === item}
            onClick={() => setDomain(item)}
            data-testid={`domain-${item}`}
          >
            {item}
          </button>
        ))}
      </nav>

      <div className="filter-row">
        <label>
          Region
          <select
            value={region}
            onChange={(event) => setRegion(event.target.value)}
            data-testid="filter-region"
          >
            <option>All regions</option>
            {regions.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
        </label>
        <label>
          Life stage
          <select
            value={lifeStage}
            onChange={(event) => setLifeStage(event.target.value)}
            data-testid="filter-life-stage"
          >
            <option>All life stages</option>
            {lifeStages.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
        </label>
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          title="No published profiles match these filters"
          description="Clear the filters to see every published profile."
          actionLabel="Clear filters"
          onAction={clearFilters}
        />
      ) : (
        <div className="atlas-grid">
          {filtered.map((archetype) => (
            <article
              className="atlas-card"
              key={archetype.id}
              data-testid={`atlas-card-${archetype.id}`}
            >
              <p className="eyebrow">{archetype.domain}</p>
              <h2>{archetype.nameEn}</h2>
              <p className="sample-card__zh" lang="zh-CN">
                {archetype.nameZh}
              </p>
              <p>{archetype.summary}</p>
              <p className="atlas-card__meta">
                {archetype.region} · {archetype.economyBand} · {archetype.lifeStageTags.join(', ')}
              </p>
              <a className="text-link" href={`#/atlas/${archetype.id}`}>
                Read the profile
              </a>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}