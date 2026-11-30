import { useMemo } from 'react';
import { useRoute, navigate } from '../app/router';
import { ARCHETYPES, CANDIDATES } from '../data/synthetic';
import { createPostcardFields } from '../domain/postcard';
import { EmptyState } from '../ui/interaction';
import { useDocumentMeta } from '../ui/meta';

export default function SharedPostcardPage() {
  const route = useRoute();
  const archetype = ARCHETYPES.find(
    (item) => item.id === (route.name === 'share' ? route.id : '') && item.status === 'Published',
  );
  const candidate = CANDIDATES.find((item) => item.archetypeId === archetype?.id);
  const fields = useMemo(
    () => (archetype ? createPostcardFields(archetype, candidate) : null),
    [archetype, candidate],
  );

  useDocumentMeta({
    title: fields ? `${fields.nameEn} — shared SAME LIFE card` : 'Shared card — SAME LIFE',
    description:
      'A shared SAME LIFE postcard. A population-level comparison, not a personal prediction.',
  });

  if (!archetype || !fields) {
    return (
      <EmptyState
        title="This shared card is not available"
        description="The card may be unpublished, removed, or mistyped."
        actionLabel="Explore the Atlas"
        onAction={() => navigate({ name: 'atlas' })}
      />
    );
  }

  return (
    <article className="page shared-postcard" data-testid="shared-postcard" aria-labelledby="shared-title">
      <p className="eyebrow">Shared card</p>
      <h1 id="shared-title">{fields.nameEn}</h1>
      <p lang="zh-CN">{fields.nameZh}</p>
      <p className="hero__lede">{fields.summary}</p>
      <p className="hero__boundary">A population-level comparison, not a personal prediction.</p>

      <div className="postcard-layout">
        <section className="postcard-front" aria-label="Postcard front">
          <p className="eyebrow">SAME LIFE · Your China Life Type</p>
          <div className="postcard-image" role="img" aria-label={fields.imageAlt}>
            <span>Illustrative scene</span>
          </div>
          <p>{fields.summary}</p>
          <p className="hero__boundary">United States → China</p>
        </section>
        <section className="postcard-back" aria-label="Postcard back">
          <h2>On the back</h2>
          <ul>
            {fields.traits.map((trait) => (
              <li key={trait}>{trait}</li>
            ))}
          </ul>
          <p>{fields.surprisingFact}</p>
          <p className="life-card__source">
            {fields.dataYear} · {fields.sourceLabel}
          </p>
          <a className="text-link" href={`#/atlas/${fields.archetypeId}`}>
            Read the full profile
          </a>
        </section>
      </div>
    </article>
  );
}