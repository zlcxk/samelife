import type {
  Archetype,
  PostcardConfig,
  PostcardModule,
  PostcardModuleId,
} from './types';
import { createShareLink } from './privacy';

export const POSTCARD_MODULES: { id: PostcardModuleId; label: string }[] = [
  { id: 'work', label: 'Work & Income' },
  { id: 'home', label: 'Home & Housing' },
  { id: 'family', label: 'Family & Care' },
  { id: 'publicSupport', label: 'Public Support' },
];

export const POSTCARD_MODULE_IDS = POSTCARD_MODULES.map((module) => module.id);

function nonEmpty(value: string | undefined): string | null {
  return value && value.trim() ? value.trim() : null;
}

export function availablePostcardModules(archetype: Archetype): PostcardModule[] {
  const work = nonEmpty(archetype.lifeProfile.work);
  const home =
    nonEmpty(archetype.geographicContext?.residence.areaType) ??
    nonEmpty(archetype.lifeProfile.housing);
  const family =
    nonEmpty(archetype.lifeProfile.demographics) ??
    nonEmpty(archetype.lifeStory.sections.family_and_relationships);
  const support =
    nonEmpty(archetype.publicSupport?.introduction) ??
    nonEmpty(archetype.publicSupport?.items[0]?.description);

  return [
    work ? { id: 'work' as const, label: 'Work & Income', detail: work } : null,
    home ? { id: 'home' as const, label: 'Home & Housing', detail: home } : null,
    family ? { id: 'family' as const, label: 'Family & Care', detail: family } : null,
    support
      ? {
          id: 'publicSupport' as const,
          label: 'Public Support',
          detail: `${support} Illustrative; not an eligibility determination.`,
        }
      : null,
  ].filter((module): module is PostcardModule => module !== null);
}

export function defaultPostcardModuleIds(archetype: Archetype): PostcardModuleId[] {
  const available = new Set(availablePostcardModules(archetype).map((module) => module.id));
  return (['work', 'home', 'family'] as PostcardModuleId[]).filter((id) => available.has(id));
}

export function parsePostcardModules(raw: string | null | undefined): PostcardModuleId[] {
  if (!raw) return [];
  const values = raw.split(',').map((value) => value.trim());
  return [...new Set(values.filter((value): value is PostcardModuleId =>
    POSTCARD_MODULE_IDS.includes(value as PostcardModuleId),
  ))];
}

export function createPostcardConfig(
  archetype: Archetype,
  selectedIds?: PostcardModuleId[],
): PostcardConfig {
  const modules = availablePostcardModules(archetype);
  const available = new Set(modules.map((module) => module.id));
  const requested = selectedIds ?? defaultPostcardModuleIds(archetype);
  const selectedModuleIds = [
    ...new Set(requested.filter((id) => available.has(id))),
  ];

  return {
    archetypeId: archetype.id,
    version: archetype.contentVersion,
    title: archetype.postcardTitle ?? archetype.nameEn,
    nameZh: archetype.nameZh,
    summary: archetype.summary,
    imageUrl: archetype.postcardImageUrl ?? archetype.media[0]?.url,
    imageAlt:
      archetype.postcardImageAlt ??
      archetype.media[0]?.alt ??
      `Illustrative scene for ${archetype.nameEn}`,
    modules,
    selectedModuleIds,
    exploratoryNote:
      'An exploratory, illustrative portrait of life in China. Not a personal prediction.',
  };
}

export function postcardShareUrl(config: PostcardConfig): string {
  const params = new URLSearchParams({
    v: config.version,
    modules: config.selectedModuleIds.join(','),
  });
  return new URL(
    `${createShareLink(config.archetypeId)}?${params.toString()}`,
    window.location.href,
  ).href;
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

export async function copyPostcardLink(config: PostcardConfig): Promise<string> {
  const url = postcardShareUrl(config);
  await copyText(url);
  return url;
}

export async function sharePostcard(config: PostcardConfig): Promise<void> {
  const url = postcardShareUrl(config);
  if (navigator.share) {
    await navigator.share({
      title: config.title,
      text: config.summary,
      url,
    });
    return;
  }
  await copyText(url);
}

async function loadImage(src: string | undefined): Promise<HTMLImageElement | null> {
  if (!src) return null;
  return new Promise((resolve) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => resolve(null);
    image.src = src;
  });
}

function drawImageCover(
  context: CanvasRenderingContext2D,
  image: HTMLImageElement,
  x: number,
  y: number,
  width: number,
  height: number,
): void {
  const scale = Math.max(width / image.width, height / image.height);
  const drawWidth = image.width * scale;
  const drawHeight = image.height * scale;
  context.drawImage(
    image,
    x + (width - drawWidth) / 2,
    y + (height - drawHeight) / 2,
    drawWidth,
    drawHeight,
  );
}

function wrapText(
  context: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number,
  maxLines = 3,
): number {
  const words = text.split(/\s+/);
  let line = '';
  let lines = 0;
  for (const word of words) {
    const candidate = line ? `${line} ${word}` : word;
    if (context.measureText(candidate).width > maxWidth && line) {
      context.fillText(line, x, y + lines * lineHeight);
      lines += 1;
      line = word;
      if (lines >= maxLines) break;
    } else {
      line = candidate;
    }
  }
  if (line && lines < maxLines) {
    context.fillText(line, x, y + lines * lineHeight);
    lines += 1;
  }
  return lines;
}

function roundedRect(
  context: CanvasRenderingContext2D,
  x: number,
  y: number,
  width: number,
  height: number,
  radius: number,
): void {
  context.beginPath();
  context.roundRect(x, y, width, height, radius);
  context.fill();
}

export async function downloadPostcardPng(
  config: PostcardConfig,
  side: 'front' | 'back',
): Promise<void> {
  const canvas = document.createElement('canvas');
  canvas.width = 1800;
  canvas.height = 1200;
  const context = canvas.getContext('2d');
  if (!context) throw new Error('Canvas is not available.');

  context.fillStyle = '#f7f5ef';
  context.fillRect(0, 0, canvas.width, canvas.height);

  if (side === 'front') {
    const image = await loadImage(config.imageUrl);
    if (image) {
      drawImageCover(context, image, 0, 470, 1800, 730);
      const gradient = context.createLinearGradient(0, 0, 0, 520);
      gradient.addColorStop(0, 'rgba(247,245,239,1)');
      gradient.addColorStop(0.7, 'rgba(247,245,239,0.94)');
      gradient.addColorStop(1, 'rgba(247,245,239,0)');
      context.fillStyle = gradient;
      context.fillRect(0, 0, 1800, 560);
    }
    context.fillStyle = '#163d34';
    context.font = '700 42px Inter, sans-serif';
    context.fillText('SAME LIFE', 96, 112);
    context.fillRect(330, 94, 600, 3);
    context.fillStyle = '#6b746e';
    context.font = '500 28px Inter, sans-serif';
    context.fillText('CHINA', 1520, 112);
    context.fillStyle = '#111';
    context.font = '800 150px Inter, sans-serif';
    context.fillText('SAME LIFE', 90, 330);
    context.fillText('in China', 90, 480);
    context.fillStyle = '#4e5b56';
    context.font = 'italic 40px Georgia, serif';
    context.fillText('Different lives. A shared country.', 96, 560);
  } else {
    context.fillStyle = '#f7f5ef';
    context.fillRect(0, 0, 1800, 1200);
    context.fillStyle = '#163d34';
    context.font = '700 36px Inter, sans-serif';
    context.fillText('SAME LIFE', 96, 100);
    context.fillStyle = '#6b746e';
    context.font = '500 26px Inter, sans-serif';
    context.fillText('CHINA', 1540, 100);
    context.fillStyle = '#111';
    context.font = '800 72px Inter, sans-serif';
    wrapText(context, config.title, 96, 230, 1300, 80, 2);
    context.fillStyle = '#6b746e';
    context.font = '500 34px Inter, sans-serif';
    context.fillText(config.nameZh, 96, 330);
    context.fillStyle = '#3e4a45';
    context.font = '400 34px Inter, sans-serif';
    const summaryLines = wrapText(context, config.summary, 96, 400, 1400, 44, 2);

    let cursorY = 400 + summaryLines * 44 + 50;
    const selected = config.modules.filter((module) =>
      config.selectedModuleIds.includes(module.id),
    );
    for (const module of selected) {
      context.fillStyle = '#e8f0ec';
      roundedRect(context, 90, cursorY - 38, 1620, 110, 24);
      context.fillStyle = '#111';
      context.font = '700 32px Inter, sans-serif';
      context.fillText(module.label, 130, cursorY + 8);
      context.fillStyle = '#4e5b56';
      context.font = '400 28px Inter, sans-serif';
      wrapText(context, module.detail, 540, cursorY + 8, 1120, 34, 1);
      cursorY += 136;
    }

    context.strokeStyle = '#cfd8d2';
    context.lineWidth = 2;
    context.beginPath();
    context.moveTo(96, 1030);
    context.lineTo(1704, 1030);
    context.stroke();
    context.fillStyle = '#4e5b56';
    context.font = '400 28px Inter, sans-serif';
    wrapText(context, config.exploratoryNote, 96, 1080, 1450, 38, 2);
    context.fillStyle = '#163d34';
    context.font = '700 28px Inter, sans-serif';
    context.fillText('SAME LIFE', 1500, 1140);
  }

  const blob = await new Promise<Blob | null>((resolve) => {
    canvas.toBlob((value) => resolve(value), 'image/png');
  });
  if (!blob) throw new Error('Could not create the PNG image.');

  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = `same-life-${config.archetypeId}-${side}.png`;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  URL.revokeObjectURL(url);
}