import { describe, expect, it } from 'vitest';
import { ARCHETYPE } from '../data/synthetic';
import { urlContainsAnswers } from './privacy';
import {
  availablePostcardModules,
  createPostcardConfig,
  defaultPostcardModuleIds,
  parsePostcardModules,
  postcardShareUrl,
} from './postcard';

describe('postcard model', () => {
  it('defaults to work, home and family but not public support', () => {
    const config = createPostcardConfig(ARCHETYPE);
    expect(config.title).toBe('A Life Around the Factory');
    expect(config.selectedModuleIds).toEqual(['work', 'home', 'family']);
    expect(config.modules.map((module) => module.id)).toContain('publicSupport');
  });

  it('builds module details from role fields rather than hardcoded personal data', () => {
    const modules = availablePostcardModules(ARCHETYPE);
    const work = modules.find((module) => module.id === 'work');
    const home = modules.find((module) => module.id === 'home');
    const support = modules.find((module) => module.id === 'publicSupport');
    expect(work?.detail).toContain('Rotating day and night shifts');
    expect(home?.detail).toContain('Rented room');
    expect(support?.detail).toContain('Illustrative');
  });

  it('preserves an explicit empty selection and ignores unknown modules', () => {
    expect(createPostcardConfig(ARCHETYPE, []).selectedModuleIds).toEqual([]);
    expect(parsePostcardModules('work,unknown,publicSupport')).toEqual(['work', 'publicSupport']);
    expect(defaultPostcardModuleIds(ARCHETYPE)).toEqual(['work', 'home', 'family']);
  });

  it('creates a share URL with role version and modules but no answers', () => {
    const config = createPostcardConfig(ARCHETYPE, ['work', 'publicSupport']);
    const url = postcardShareUrl(config);
    expect(url).toContain('#/share/archetype-factory');
    expect(url).toContain('modules=work%2CpublicSupport');
    expect(url).toContain('v=sample-archetype-2');
    expect(urlContainsAnswers(url, { household_income: '50_75k' })).toBe(false);
  });
});