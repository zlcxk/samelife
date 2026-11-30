import { useEffect, useMemo, useState } from 'react';
import { useApp } from '../app/AppState';
import { navigate } from '../app/router';
import { analytics } from '../app/services';
import { ARCHETYPES } from '../data/synthetic';
import {
  copyPostcardLink,
  createPostcardConfig,
  defaultPostcardModuleIds,
  downloadPostcardPng,
  sharePostcard,
} from '../domain/postcard';
import type { PostcardModuleId } from '../domain/types';
import { PostcardBack, PostcardFront } from '../ui/PostcardPreview';
import { Button, ConfirmDialog, EmptyState } from '../ui/interaction';
import { useDocumentMeta } from '../ui/meta';

export default function PostcardPage() {
  const { result, startAssessment } = useApp();
  const archetype = result
    ? ARCHETYPES.find(
        (item) =>
          item.id === result.primaryMatch.candidate.archetypeId && item.status === 'Published',
      )
    : undefined;
  const [selected, setSelected] = useState<PostcardModuleId[]>(() =>
    archetype ? defaultPostcardModuleIds(archetype) : [],
  );
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    if (archetype) setSelected(defaultPostcardModuleIds(archetype));
  }, [archetype?.id]);

  useEffect(() => {
    if (archetype) analytics.record('postcard_create', { archetypeId: archetype.id });
  }, [archetype?.id]);

  const config = useMemo(
    () => (archetype ? createPostcardConfig(archetype, selected) : null),
    [archetype, selected],
  );

  useDocumentMeta({
    title: config ? `${config.title} postcard — SAME LIFE` : 'Postcard — SAME LIFE',
    description:
      'A SAME LIFE postcard. An exploratory, illustrative portrait of life in China.',
  });

  if (!result || !archetype || !config) {
    return (
      <EmptyState
        title="No postcard content yet"
        description="Complete a profile and open a published result to create a postcard."
        actionLabel="Start the profile"
        onAction={startAssessment}
      />
    );
  }

  const toggleModule = (id: PostcardModuleId) => {
    setSelected((previous) =>
      previous.includes(id) ? previous.filter((value) => value !== id) : [...previous, id],
    );
  };

  const download = async (side: 'front' | 'back') => {
    try {
      await downloadPostcardPng(config, side);
      setMessage(`Postcard ${side} downloaded as PNG.`);
    } catch {
      setMessage(`Could not download the ${side} image. Please try again.`);
    }
  };

  return (
    <section className="page postcard-page" data-testid="postcard" aria-labelledby="postcard-title">
      <p className="eyebrow">Postcard</p>
      <h1 id="postcard-title">Create a postcard</h1>
      <p>
        Choose the life details to include. The preview updates immediately, and the download
        uses the same card you see.
      </p>

      <div className="postcard-studio">
        <div className="postcard-previews">
          <PostcardFront config={config} />
          <PostcardBack config={config} />
        </div>

        <aside className="postcard-controls" aria-labelledby="postcard-controls-title">
          <h2 id="postcard-controls-title">Include on the back</h2>
          {config.modules.map((module) => (
            <label className="toggle-row" key={module.id}>
              <input
                type="checkbox"
                checked={config.selectedModuleIds.includes(module.id)}
                onChange={() => toggleModule(module.id)}
                data-testid={`module-${module.id}`}
              />
              {module.label}
            </label>
          ))}
          <p className="notice">
            These details describe the role group, not you. Raw answers and personal financial
            data are never included.
          </p>

          <div className="hero__actions">
            <Button variant="secondary" onClick={() => void download('front')} data-testid="download-front">
              Download front PNG
            </Button>
            <Button variant="secondary" onClick={() => void download('back')} data-testid="download-back">
              Download back PNG
            </Button>
            <Button
              variant="secondary"
              onClick={async () => {
                await copyPostcardLink(config);
                analytics.record('share_action', {
                  channel: 'copy',
                  archetypeId: config.archetypeId,
                });
                setMessage('Share link copied. It restores your selected modules.');
              }}
              data-testid="copy-link"
            >
              Copy link
            </Button>
            <Button onClick={() => setConfirmOpen(true)} data-testid="share-card">
              Share card
            </Button>
          </div>

          {message ? (
            <p className="notice" role="status" data-testid="postcard-message">
              {message}
            </p>
          ) : null}

          <div className="hero__actions">
            <Button
              variant="quiet"
              onClick={() => navigate({ name: 'archetype', id: config.archetypeId })}
            >
              Read the full story
            </Button>
            <Button variant="quiet" onClick={() => navigate({ name: 'result' })}>
              Back to result
            </Button>
          </div>
        </aside>
      </div>

      <ConfirmDialog
        open={confirmOpen}
        title="Share this postcard?"
        description="Anyone with the link will see the card with the modules you selected."
        confirmLabel="Share card"
        onConfirm={async () => {
          try {
            await sharePostcard(config);
            analytics.record('share_action', {
              channel: 'system',
              archetypeId: config.archetypeId,
            });
            setMessage('Share action completed.');
          } catch {
            setMessage('Share was cancelled.');
          } finally {
            setConfirmOpen(false);
          }
        }}
        onCancel={() => setConfirmOpen(false)}
      >
        <p data-testid="confirm-share-summary">
          Final card: {config.title} · {config.nameZh} · {config.selectedModuleIds.length} selected
          modules
        </p>
      </ConfirmDialog>
    </section>
  );
}