import type { AssessmentAnswers } from './types';

const CONSENT_KEY = 'same-life:consent';
const RESULT_KEY = 'same-life:saved-result';
const SHARE_PREFIX = '#/share/';

export interface KeyValueStorage {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem(key: string): void;
}

export class SessionStore {
  private readonly values = new Map<string, unknown>();

  set(key: string, value: unknown): void {
    this.values.set(key, value);
  }

  get<T>(key: string): T | null {
    return (this.values.get(key) as T | undefined) ?? null;
  }

  has(key: string): boolean {
    return this.values.has(key);
  }

  remove(key: string): void {
    this.values.delete(key);
  }

  clear(): void {
    this.values.clear();
  }

  get size(): number {
    return this.values.size;
  }
}

export class SavedResultStore {
  constructor(
    private readonly storage: KeyValueStorage,
    private readonly session: SessionStore,
  ) {}

  hasConsent(): boolean {
    return this.storage.getItem(CONSENT_KEY) === 'true';
  }

  grantConsent(): void {
    this.storage.setItem(CONSENT_KEY, 'true');
  }

  revokeConsent(): void {
    this.storage.removeItem(CONSENT_KEY);
    this.storage.removeItem(RESULT_KEY);
  }

  save(payload: unknown): void {
    if (!this.hasConsent()) {
      throw new Error('Separate consent is required before saving a result.');
    }
    this.storage.setItem(RESULT_KEY, JSON.stringify(payload));
  }

  load<T>(): T | null {
    const raw = this.storage.getItem(RESULT_KEY);
    if (!raw) return null;
    try {
      return JSON.parse(raw) as T;
    } catch {
      return null;
    }
  }

  deleteSaved(): void {
    this.storage.removeItem(RESULT_KEY);
  }

  clearSession(): void {
    this.session.clear();
  }
}

export function createShareLink(archetypeId: string): string {
  return `${SHARE_PREFIX}${encodeURIComponent(archetypeId)}`;
}

export function parseShareLink(hash: string): string | null {
  if (!hash.startsWith(SHARE_PREFIX)) return null;
  const encoded = hash.slice(SHARE_PREFIX.length);
  if (!encoded) return null;
  return decodeURIComponent(encoded);
}

export function urlContainsAnswers(url: string, answers: AssessmentAnswers): boolean {
  return Object.values(answers).some((value) => {
    if (value === null || value === undefined) return false;
    if (Array.isArray(value)) {
      return value.some((item) => item.length >= 3 && url.includes(item));
    }
    const text = String(value);
    return text.length >= 3 && url.includes(text);
  });
}

export function assertShareLinkSafe(url: string, answers: AssessmentAnswers): void {
  if (urlContainsAnswers(url, answers)) {
    throw new Error('Share link must not contain raw assessment answers.');
  }
}

export const PRIVACY_NOTICE =
  'No account is required. Answers stay in this session by default. Saving requires separate consent, and saved results can be deleted at any time.';