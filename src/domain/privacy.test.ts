import { beforeEach, describe, expect, it } from 'vitest';
import type { AssessmentAnswers } from './types';
import {
  assertShareLinkSafe,
  createShareLink,
  parseShareLink,
  SavedResultStore,
  SessionStore,
  urlContainsAnswers,
} from './privacy';

class MemoryStorage {
  private readonly values = new Map<string, string>();

  getItem(key: string): string | null {
    return this.values.get(key) ?? null;
  }

  setItem(key: string, value: string): void {
    this.values.set(key, value);
  }

  removeItem(key: string): void {
    this.values.delete(key);
  }
}

describe('privacy', () => {
  let session: SessionStore;
  let saved: SavedResultStore;

  beforeEach(() => {
    session = new SessionStore();
    saved = new SavedResultStore(new MemoryStorage(), session);
  });

  it('keeps answers in the session by default', () => {
    session.set('profile', { income: '50_75k' });
    expect(session.get('profile')).toEqual({ income: '50_75k' });
    expect(saved.load()).toBeNull();
    expect(saved.hasConsent()).toBe(false);
  });

  it('requires separate consent before saving and supports deletion', () => {
    expect(() => saved.save({ profile: 'x' })).toThrow(/consent/i);
    saved.grantConsent();
    saved.save({ profile: 'x' });
    expect(saved.load()).toEqual({ profile: 'x' });
    saved.deleteSaved();
    expect(saved.load()).toBeNull();
    expect(saved.hasConsent()).toBe(true);
  });

  it('revokes consent and removes saved data', () => {
    saved.grantConsent();
    saved.save({ profile: 'x' });
    saved.revokeConsent();
    expect(saved.hasConsent()).toBe(false);
    expect(saved.load()).toBeNull();
  });

  it('creates a share link with only the archetype identifier', () => {
    const link = createShareLink('archetype-factory');
    expect(link).toBe('#/share/archetype-factory');
    expect(parseShareLink(link)).toBe('archetype-factory');
  });

  it('detects raw answers in a share URL', () => {
    const answers: AssessmentAnswers = {
      household_income: '100_150k',
      occupation: 'manufacturing',
    };
    expect(urlContainsAnswers('#/share/archetype-factory', answers)).toBe(false);
    expect(urlContainsAnswers('#/share/archetype-factory?income=100_150k', answers)).toBe(true);
    expect(() =>
      assertShareLinkSafe('#/share/archetype-factory?occupation=manufacturing', answers),
    ).toThrow(/raw assessment answers/i);
  });
});