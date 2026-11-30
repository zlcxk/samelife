import { useEffect, useMemo } from 'react';
import { useApp } from '../app/AppState';
import { useRoute, navigate } from '../app/router';
import { analytics } from '../app/services';
import { ARCHETYPES } from '../data/synthetic';
import { createPostcardConfig, parsePostcardModules } from '../domain/postcard';
import { PostcardBack, PostcardFront } from '../ui/PostcardPreview';
import { Button, EmptyState } from '../ui/interaction';
import { useDocumentMeta } from '../ui/meta';

export default function SharedPostcardPage() {
  const route = useRoute();
  const { startAssessment } = useApp();
  const archetype = ARCHETYPES.find(
    (item) => item.id === (route.name === 'share' ? route.id : '') && item.status === 'Published',
  );
  const config = useMemo(() => {
    if (!archetype) return null;
    const modules =
      route.name === 'share' && route.modules !== undefined
        ? parsePostcardModules(route.modules.join(','))
        : undefined;
    return createPostcardConfig(archetype, modules);
  }, [archetype, route]);

  useDocumentMeta({
    title: config ? `${config.title} — shared SAME LIFE card` : 'Shared card — SAME LIFE',
    description:
      'A shared SAME LIFE postcard. An exploratory, illustrative portrait of life in China.',
  });

  useEffect(() => {
    analytics.record('referral_visit', { archetypeId: archetype?.id ?? 'unknown' });
  }, [archetype?.id]);

  if (!archetype || !config) {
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
      <h1 id="shared-title">{config.title}</h1>
      <p lang="zh-CN">{config.nameZh}</p>
      <p className="hero__lede">{config.summary}</p>

      <div className="postcard-previews">
        <PostcardFront config={config} />
        <PostcardBack config={config} />
      </div>

      <div className="hero__actions">
        <Button
          onClick={() => {
            analytics.recordReferralStart();
            startAssessment();
          }}
          data-testid="referral-start"
        >
          See my own type
        </Button>
        <Button
          variant="secondary"
          onClick={() => navigate({ name: 'archetype', id: config.archetypeId })}
        >
          Read the full story
        </Button>
      </div>
    </article>
  );
}