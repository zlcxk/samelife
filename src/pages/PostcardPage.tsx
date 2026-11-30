import { useEffect, useMemo, useState } from 'react';
import { useApp } from '../app/AppState';
import { navigate } from '../app/router';
import { analytics } from '../app/services';
import { ARCHETYPES } from '../data/synthetic';
import {
  copyPostcardLink,
  createPostcardFields,
  downloadPostcard,
  incomeBandLabel,
  sharePostcard,
} from '../domain/postcard';
import type { PostcardFields } from '../domain/types';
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
  const candidate = result?.primaryMatch.candidate;
  const initialFields = useMemo(
    () => (archetype ? createPostcardFields(archetype, candidate) : null),
    [archetype, candidate],
  );
  const [fields, setFields] = useState<PostcardFields | null>(initialFields);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    if (initialFields) setFields(initialFields);
  }, [initialFields]);

  useEffect(() => {
    if (fields) analytics.record('postcard_create', { archetypeId: fields.archetypeId });
  }, [fields?.archetypeId]);

  useDocumentMeta({
    title: fields ? `${fields.nameEn} postcard — SAME LIFE` : 'Postcard — SAME LIFE',
    description: 'A privacy-safe SAME LIFE postcard. A population-level comparison, not a personal prediction.',
  });

  if (!result || !archetype || !fields) {
    return (
      <EmptyState
        title="No postcard content yet"
        description="Complete a profile and open a published result to create a postcard."
        actionLabel="Start the profile"
        onAction={startAssessment}
      />
    );
  }

  const toggle = (key: keyof Pick<PostcardFields, 'showIncome' | 'showAssets' | 'showDebt' | 'showFamily'>) => {
    setFields({ ...fields, [key]: !fields[key] });
  };

  return (
    <section className="page postcard-page" data-testid="postcard" aria-labelledby="postcard-title">
      <p className="eyebrow">Privacy-safe share</p>
      <h1 id="postcard-title">Create a postcard</h1>
      <p>
        Choose what is visible, preview the final card, then download or share. Raw answers are
        never included.
      </p>

      <div className="postcard-layout">
        <div className="postcard-preview" data-testid="postcard-preview">
          <section className="postcard-front" data-testid="postcard-front" aria-label="Postcard front">
            <p className="eyebrow">SAME LIFE · Your China Life Type</p>
            <h2>{fields.nameEn}</h2>
            <p lang="zh-CN">{fields.nameZh}</p>
            <div className="postcard-image" role="img" aria-label={fields.imageAlt}>
              <span>Illustrative scene</span>
            </div>
            <p>{fields.summary}</p>
            <p className="hero__boundary">United States → China</p>
            <p className="notice">A population-level comparison, not a personal prediction.</p>
          </section>

          <section className="postcard-back" data-testid="postcard-back" aria-label="Postcard back">
            <h2>On the back</h2>
            <h3>Three traits</h3>
            <ul>
              {fields.traits.map((trait) => (
                <li key={trait}>{trait}</li>
              ))}
            </ul>
            <h3>One evidence-backed detail</h3>
            <p>{fields.surprisingFact}</p>
            <p className="life-card__source">
              {fields.dataYear} · {fields.sourceLabel}
            </p>
            <a className="text-link" href={`#/atlas/${fields.archetypeId}`}>
              Read the full profile
            </a>
          </section>

          {fields.showIncome ? (
            <p className="notice" data-testid="postcard-income">
              Income band: {incomeBandLabel(candidate?.incomeRange ?? [0, 0])}
            </p>
          ) : null}
          {fields.showAssets ? (
            <p className="notice" data-testid="postcard-assets">
              Financial buffer: limited in this illustrative group.
            </p>
          ) : null}
          {fields.showDebt ? (
            <p className="notice" data-testid="postcard-debt">
              Debt pressure: moderate in this illustrative group.
            </p>
          ) : null}
          {fields.showFamily ? (
            <p className="notice" data-testid="postcard-family">
              Household: family with children in this illustrative group.
            </p>
          ) : null}
        </div>

        <aside className="postcard-controls" aria-labelledby="postcard-controls-title">
          <h2 id="postcard-controls-title">What is visible?</h2>
          <p className="notice">
            Income, assets, debt, family identity, and raw answers are hidden by default.
          </p>
          <label className="toggle-row">
            <input
              type="checkbox"
              checked={fields.showIncome}
              onChange={() => toggle('showIncome')}
              data-testid="toggle-income"
            />
            Show a coarse income band
          </label>
          <label className="toggle-row">
            <input
              type="checkbox"
              checked={fields.showAssets}
              onChange={() => toggle('showAssets')}
              data-testid="toggle-assets"
            />
            Show a coarse financial buffer
          </label>
          <label className="toggle-row">
            <input
              type="checkbox"
              checked={fields.showDebt}
              onChange={() => toggle('showDebt')}
              data-testid="toggle-debt"
            />
            Show a coarse debt pressure
          </label>
          <label className="toggle-row">
            <input
              type="checkbox"
              checked={fields.showFamily}
              onChange={() => toggle('showFamily')}
              data-testid="toggle-family"
            />
            Show a coarse household type
          </label>

          <div className="hero__actions">
            <Button
              variant="secondary"
              onClick={() => {
                downloadPostcard(fields);
                setMessage('Postcard downloaded as an SVG image.');
              }}
              data-testid="download-card"
            >
              Download card
            </Button>
            <Button
              variant="secondary"
              onClick={async () => {
                await copyPostcardLink(fields.archetypeId);
                analytics.record('share_action', {
                  channel: 'copy',
                  archetypeId: fields.archetypeId,
                });
                setMessage('Share link copied. No raw answers are included.');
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

          <Button variant="quiet" onClick={() => navigate({ name: 'result' })}>
            Back to result
          </Button>
        </aside>
      </div>

      <ConfirmDialog
        open={confirmOpen}
        title="Share this postcard?"
        description="Anyone with the link will see the final card. Review the visible fields first."
        confirmLabel="Share card"
        onConfirm={async () => {
          try {
            await sharePostcard(fields);
            analytics.record('share_action', {
              channel: 'system',
              archetypeId: fields.archetypeId,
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
          Final card: {fields.nameEn} · {fields.nameZh} · United States → China
        </p>
      </ConfirmDialog>
    </section>
  );
}