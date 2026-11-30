import { describe, expect, it } from 'vitest';
import { ARCHETYPE, CANDIDATES } from '../data/synthetic';
import { urlContainsAnswers } from './privacy';
import {
  buildPostcardSvg,
  createPostcardFields,
  incomeBandLabel,
  postcardShareUrl,
} from './postcard';

const fields = createPostcardFields(ARCHETYPE, CANDIDATES[0]);

describe('postcard model', () => {
  it('hides sensitive fields by default', () => {
    expect(fields.showIncome).toBe(false);
    expect(fields.showAssets).toBe(false);
    expect(fields.showDebt).toBe(false);
    expect(fields.showFamily).toBe(false);
    expect(fields.traits).toHaveLength(3);
    expect(fields.surprisingFact).toMatch(/illustrative/i);
  });

  it('builds an SVG without raw answers', () => {
    const svg = buildPostcardSvg(fields);
    expect(svg).toContain('Factory Shift Worker Household');
    expect(svg).toContain('A population-level comparison, not a personal prediction.');
    expect(svg).not.toContain('50_75k');
  });

  it('creates a share link with only the archetype id', () => {
    const url = postcardShareUrl(fields.archetypeId);
    expect(url).toContain('#/share/archetype-factory');
    expect(urlContainsAnswers(url, { household_income: '50_75k' })).toBe(false);
  });

  it('labels income bands coarsely', () => {
    expect(incomeBandLabel([20_000, 28_000])).toBe('lower income band');
    expect(incomeBandLabel([45_000, 80_000])).toBe('middle income band');
    expect(incomeBandLabel([120_000, 180_000])).toBe('higher income band');
  });
});