import type { Archetype, CandidateGroup, PostcardFields } from './types';
import { createShareLink } from './privacy';

export const DEFAULT_POSTCARD_FLAGS = {
  showIncome: false,
  showAssets: false,
  showDebt: false,
  showFamily: false,
};

export function createPostcardFields(
  archetype: Archetype,
  candidate: CandidateGroup | undefined,
): PostcardFields {
  return {
    archetypeId: archetype.id,
    nameEn: archetype.nameEn,
    nameZh: archetype.nameZh,
    summary: archetype.summary,
    imageAlt: archetype.media[0]?.alt ?? 'Illustrative scene',
    traits: archetype.lifeCards.slice(0, 3).map((card) => card.title),
    surprisingFact: archetype.evidence[0]?.claim ?? 'No evidence item is attached.',
    dataYear: String(candidate?.referenceYear ?? archetype.evidence[0]?.referenceYear ?? ''),
    sourceLabel: candidate?.license ?? 'Synthetic fixture',
    ...DEFAULT_POSTCARD_FLAGS,
  };
}

export function incomeBandLabel(range: [number, number]): string {
  if (range[1] <= 30_000) return 'lower income band';
  if (range[1] <= 60_000) return 'moderate income band';
  if (range[1] <= 100_000) return 'middle income band';
  return 'higher income band';
}

function escapeXml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;');
}

export function buildPostcardSvg(fields: PostcardFields): string {
  const traits = fields.traits.map((trait) => `<li>${escapeXml(trait)}</li>`).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800" viewBox="0 0 1200 800" role="img" aria-label="${escapeXml(fields.nameEn)} postcard">
  <rect width="1200" height="800" fill="#f5f2ea"/>
  <rect x="40" y="40" width="1120" height="720" rx="36" fill="#dcebe4" stroke="#1f6f5c" stroke-width="4"/>
  <text x="90" y="130" font-family="Georgia, serif" font-size="34" fill="#134b3e" letter-spacing="8">SAME LIFE</text>
  <text x="90" y="205" font-family="sans-serif" font-size="22" fill="#5c665f" letter-spacing="4">YOUR CHINA LIFE TYPE</text>
  <text x="90" y="310" font-family="Georgia, serif" font-size="64" fill="#17201c">${escapeXml(fields.nameEn)}</text>
  <text x="90" y="365" font-family="sans-serif" font-size="30" fill="#5c665f">${escapeXml(fields.nameZh)}</text>
  <foreignObject x="90" y="420" width="760" height="160">
    <p xmlns="http://www.w3.org/1999/xhtml" style="font-family: sans-serif; font-size: 26px; color: #17201c; margin: 0;">${escapeXml(fields.summary)}</p>
  </foreignObject>
  <text x="90" y="640" font-family="sans-serif" font-size="22" fill="#134b3e">United States → China</text>
  <text x="90" y="690" font-family="sans-serif" font-size="20" fill="#5c665f">A population-level comparison, not a personal prediction.</text>
  <text x="900" y="640" font-family="sans-serif" font-size="22" fill="#17201c">On the back</text>
  <foreignObject x="900" y="660" width="220" height="100">
    <ul xmlns="http://www.w3.org/1999/xhtml" style="font-family: sans-serif; font-size: 18px; color: #17201c; margin: 0; padding-left: 18px;">${traits}</ul>
  </foreignObject>
</svg>`;
}

export async function copyText(text: string): Promise<void> {
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(text);
    return;
  }
  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.setAttribute('readonly', 'true');
  textarea.style.position = 'fixed';
  textarea.style.opacity = '0';
  document.body.appendChild(textarea);
  textarea.select();
  document.execCommand('copy');
  textarea.remove();
}

export function postcardShareUrl(archetypeId: string): string {
  return new URL(createShareLink(archetypeId), window.location.href).href;
}

export async function copyPostcardLink(archetypeId: string): Promise<string> {
  const url = postcardShareUrl(archetypeId);
  await copyText(url);
  return url;
}

export async function sharePostcard(fields: PostcardFields): Promise<void> {
  const url = postcardShareUrl(fields.archetypeId);
  if (navigator.share) {
    await navigator.share({
      title: fields.nameEn,
      text: fields.summary,
      url,
    });
    return;
  }
  await copyText(url);
}

export function downloadPostcard(fields: PostcardFields): void {
  const blob = new Blob([buildPostcardSvg(fields)], { type: 'image/svg+xml' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = `same-life-${fields.archetypeId}.svg`;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  URL.revokeObjectURL(url);
}