import { createSeededStudio } from '../data/studio';
import { AnalyticsLedger } from '../domain/analytics';
import { SavedResultStore, SessionStore } from '../domain/privacy';

function createStorage(): Storage {
  if (typeof window !== 'undefined' && window.localStorage) {
    return window.localStorage;
  }
  const values = new Map<string, string>();
  return {
    get length() {
      return values.size;
    },
    clear: () => values.clear(),
    getItem: (key: string) => values.get(key) ?? null,
    key: (index: number) => [...values.keys()][index] ?? null,
    removeItem: (key: string) => {
      values.delete(key);
    },
    setItem: (key: string, value: string) => {
      values.set(key, value);
    },
  };
}

export const sessionStore = new SessionStore();
export const savedStore = new SavedResultStore(createStorage(), sessionStore);
export const studio = createSeededStudio();
export const analytics = new AnalyticsLedger({
  resultUnderstandingRate: 0,
  explanationComprehensionRate: 0,
  sourceTrustScore: 0,
  staleContentCount: 0,
  dualReviewCoverage: 1,
  modelErrorVariation: 'Not measured in the synthetic fixture.',
});