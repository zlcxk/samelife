import { useEffect } from 'react';
import { ARCHETYPES, SOURCES, SYNTHETIC_NOTICE } from '../data/synthetic';
import { useRoute, navigate } from '../app/router';
import { analytics } from '../app/services';
import {
  CONTENT_TYPE_LABELS,
  EDITORIAL_LABEL_LABELS,
  LIFE_STORY_SECTIONS,
} from '../domain/content-model';
import type {
  CompositePersona,
  LifeProfile,
  LifeStorySectionId,
  PublicSupportStatus,
} from '../domain/types';

const STORY_GROUPS: { title: string; sections: LifeStorySectionId[] }[] = [
  {
    title: 'Home & Family',
    sections: ['where_home_is', 'family_and_relationships'],
  },
  {
    title: 'Work & Money',
    sections: ['work_and_survival', 'money_and_reality'],
  },
  {
    title: 'Everyday Life',
    sections: ['a_day_in_their_life', 'mind_culture_free_time', 'unexpected_details'],
  },
  {
    title: 'Hopes & Choices',
    sections: ['hopes_choices_challenges', 'regional_variations'],
  },
];

const SECTION_LABELS = Object.fromEntries(
  LIFE_STORY_SECTIONS.map((section) => [section.id, section.label]),
) as Record<LifeStorySectionId, string>;
import { EmptyState } from '../ui/interaction';
import { useDocumentMeta } from '../ui/meta';

const PROFILE_LABELS: { key: keyof LifeProfile; label: string }[] = [
  { key: 'definition', label: 'Definition' },
  { key: 'inclusion', label: 'Inclusion' },
  { key: 'exclusion', label: 'Exclusion' },
  { key: 'population', label: 'Population' },
  { key: 'demographics', label: 'Demographics' },
  { key: 'work', label: 'Work' },
  { key: 'income', label: 'Income' },
  { key: 'assets', label: 'Assets and debt' },
  { key: 'housing', label: 'Housing' },
  { key: 'consumption', label: 'Consumption' },
  { key: 'protection', label: 'Protection' },
  { key: 'geography', label: 'Geography' },
  { key: 'mobility', label: 'Mobility' },
  { key: 'limitations', label: 'Data limitations' },
];

const SUPPORT_STATUS_LABELS: Record<PublicSupportStatus, string> = {
  system_available: 'System available',
  potentially_applicable: 'Potentially applicable',
  illustrative_scenario: 'Illustrative scenario',
};

const PERSONA_LABELS: { key: keyof CompositePersona; label: string }[] = [
  { key: 'background', label: 'Background' },
  { key: 'work', label: 'Work' },
  { key: 'income', label: 'Income' },
  { key: 'housing', label: 'Housing' },
  { key: 'family', label: 'Family' },
  { key: 'daily', label: 'Daily life' },
  { key: 'culture', label: 'Culture and free time' },
  { key: 'hopes', label: 'Hopes' },
  { key: 'challenges', label: 'Challenges' },
];

export default function ArchetypePage() {
  const route = useRoute();
  const archetype = ARCHETYPES.find(
    (item) => item.id === (route.name === 'archetype' ? route.id : '') && item.status === 'Published',
  );

  useDocumentMeta({
    title: archetype ? `${archetype.nameEn} — SAME LIFE` : 'Profile not found — SAME LIFE',
    description: archetype?.summary ?? 'This profile is not published.',
    type: 'article',
  });

  useEffect(() => {
    if (archetype) analytics.record('story_open', { archetypeId: archetype.id });
  }, [archetype?.id]);

  if (!archetype) {
    return (
      <EmptyState
        title="Profile not found or not published"
        description="Published profiles appear in the Atlas. Draft profiles are not public."
        actionLabel="Back to the Atlas"
        onAction={() => navigate({ name: 'atlas' })}
      />
    );
  }

  const sourceById = new Map(SOURCES.map((source) => [source.id, source]));
  const evidenceById = new Map(archetype.evidence.map((evidence) => [evidence.id, evidence]));

  return (
    <article className="archetype-page" data-testid="archetype-page" aria-labelledby="archetype-title">
      <p className="eyebrow">{archetype.domain}</p>
      <h1 id="archetype-title">{archetype.nameEn}</h1>
      <p className="sample-card__zh" lang="zh-CN">
        {archetype.nameZh}
      </p>
      <p className="hero__lede">{archetype.summary}</p>
      <p className="hero__boundary">A population-level comparison, not a personal prediction.</p>
      <p className="notice">{SYNTHETIC_NOTICE}</p>
      <p className="image-note">Last updated {archetype.updatedAt}.</p>

      {archetype.geographicContext ? (
        <section className="geo-section" data-testid="geographic-context" aria-labelledby="geo-title">
          <h2 id="geo-title">Where They Live & Work</h2>
          <div className="geo-grid">
            <div>
              <h3>Home</h3>
              <p>{archetype.geographicContext.region.description}</p>
              <p>
                {archetype.geographicContext.residence.areaType}
                {archetype.geographicContext.residence.housingType
                  ? ` · ${archetype.geographicContext.residence.housingType}`
                  : ''}
              </p>
              <p>{archetype.geographicContext.residence.description}</p>
            </div>
            <div>
              <h3>Work</h3>
              <p>
                {archetype.geographicContext.workplace.areaType}
                {archetype.geographicContext.workplace.industryOrWorkplaceType
                  ? ` · ${archetype.geographicContext.workplace.industryOrWorkplaceType}`
                  : ''}
              </p>
              <p>{archetype.geographicContext.workplace.description}</p>
            </div>
            <div>
              <h3>Commute</h3>
              <p>
                {archetype.geographicContext.commute.modes.join(', ')}
                {archetype.geographicContext.commute.durationRange
                  ? ` · ${archetype.geographicContext.commute.durationRange}`
                  : ''}
              </p>
              <p>{archetype.geographicContext.commute.description}</p>
              {archetype.geographicContext.commute.isIllustrative ? (
                <p className="image-note">Illustrative commute range.</p>
              ) : null}
            </div>
          </div>
        </section>
      ) : null}

      {archetype.publicSupport ? (
        <section className="support-section" data-testid="public-support" aria-labelledby="support-title">
          <h2 id="support-title">Public Support</h2>
          {archetype.publicSupport.introduction ? (
            <p>{archetype.publicSupport.introduction}</p>
          ) : null}
          <ul className="support-list">
            {archetype.publicSupport.items.map((item, index) => (
              <li key={`${item.programName}-${index}`} data-testid={`public-support-${index}`}>
                <div className="support-head">
                  <strong>{item.programName}</strong>
                  <span className="support-status">{SUPPORT_STATUS_LABELS[item.status]}</span>
                </div>
                <p>{item.description}</p>
                {item.eligibilityFactors?.length ? (
                  <p>
                    <strong>Eligibility factors:</strong> {item.eligibilityFactors.join(', ')}
                  </p>
                ) : null}
                {item.localityScope ? (
                  <p>
                    <strong>Scope:</strong> {item.localityScope}
                  </p>
                ) : null}
                {item.limitations ? <p className="image-note">{item.limitations}</p> : null}
              </li>
            ))}
          </ul>
          <p className="notice">This is not a benefits eligibility determination.</p>
        </section>
      ) : null}

      <details className="profile-details" data-testid="life-profile">
        <summary id="life-profile-title">Group profile and definitions</summary>
        <dl className="profile-list">
          {PROFILE_LABELS.map(({ key, label }) => (
            <div key={key}>
              <dt>{label}</dt>
              <dd>{archetype.lifeProfile[key]}</dd>
            </div>
          ))}
        </dl>
      </details>

      <section aria-labelledby="life-story-title" data-testid="life-story">
        <h2 id="life-story-title">Life Story</h2>
        <p className="story-intro">{archetype.lifeStory.sections.at_a_glance}</p>
        {STORY_GROUPS.map((group) => (
          <section className="story-group" key={group.title}>
            <h3>{group.title}</h3>
            {group.sections.map((sectionId) => (
              <div className="story-subsection" key={sectionId}>
                <h4>{SECTION_LABELS[sectionId]}</h4>
                <p>{archetype.lifeStory.sections[sectionId]}</p>
              </div>
            ))}
          </section>
        ))}
      </section>

      <section aria-labelledby="personas-title">
        <h2 id="personas-title">Composite Personas</h2>
        <p>These are illustrative profiles, not real interviewees.</p>
        <div className="persona-grid">
          {archetype.personas.map((persona) => (
            <article className="persona-card" key={persona.id} data-testid={`persona-${persona.id}`}>
              <p className="eyebrow">{persona.label}</p>
              <h3>{persona.name}</h3>
              <dl className="persona-list">
                {PERSONA_LABELS.map(({ key, label }) => (
                  <div key={key}>
                    <dt>{label}</dt>
                    <dd>{persona[key]}</dd>
                  </div>
                ))}
              </dl>
              <p className="evidence-links">
                Evidence:{' '}
                {persona.evidenceIds.map((evidenceId) => {
                  const evidence = evidenceById.get(evidenceId);
                  return evidence ? (
                    <a key={evidenceId} href={`#evidence-${evidenceId}`}>
                      {evidenceId}
                    </a>
                  ) : null;
                })}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section aria-labelledby="life-cards-title">
        <h2 id="life-cards-title">Life details</h2>
        <div className="life-card-grid">
          {archetype.lifeCards.map((card) => {
            const evidence = evidenceById.get(card.evidenceId);
            const source = evidence ? sourceById.get(evidence.sourceId) : undefined;
            return (
              <article className="life-card" key={card.id} data-testid={`life-card-${card.id}`}>
                <p className="eyebrow">
                  {CONTENT_TYPE_LABELS[card.contentType]} ·{' '}
                  {EDITORIAL_LABEL_LABELS[card.editorialLabel]}
                </p>
                <h3>{card.title}</h3>
                <p>{card.body}</p>
                {evidence ? (
                  <p className="life-card__source">
                    {evidence.claim} {source?.title} · {evidence.referenceYear} · {evidence.region}
                  </p>
                ) : null}
              </article>
            );
          })}
        </div>
      </section>

      <section aria-labelledby="media-title">
        <h2 id="media-title">Images</h2>
        <div className="media-grid">
          {archetype.media.map((asset) => (
            <figure key={asset.id} data-testid={`media-${asset.id}`}>
              {asset.url ? (
                <img className="role-image" src={asset.url} alt={asset.alt} loading="lazy" />
              ) : (
                <div className="media-placeholder" role="img" aria-label={asset.alt}>
                  <span>
                    {asset.kind === 'ai_illustration' ? 'AI illustration' : 'Illustrative image'}
                  </span>
                </div>
              )}
              <figcaption>
                {asset.kind === 'ai_illustration' ? 'AI illustration' : 'Illustrative photo'} ·{' '}
                {asset.source} · {asset.author} · {asset.license}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <details className="evidence-register" aria-labelledby="evidence-title">
        <summary id="evidence-title">Evidence register</summary>
        <p className="notice">
          Current prototype source records are synthetic fixtures; no Supported Fact or Reasoned
          Synthesis claims are published.
        </p>
        <ul>
          {archetype.evidence.map((evidence) => {
            const source = sourceById.get(evidence.sourceId);
            return (
              <li key={evidence.id} id={`evidence-${evidence.id}`} data-testid={`evidence-${evidence.id}`}>
                <strong>{CONTENT_TYPE_LABELS[evidence.contentType]}</strong> ·{' '}
                {EDITORIAL_LABEL_LABELS[evidence.editorialLabel]} {evidence.claim}{' '}
                {source?.title} · {evidence.referenceYear} · {evidence.region}
              </li>
            );
          })}
        </ul>
      </details>

      <a className="text-link" href="#/atlas">
        Back to the Atlas
      </a>
    </article>
  );
}