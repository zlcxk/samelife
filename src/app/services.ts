import { createSeededStudio } from '../data/studio';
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