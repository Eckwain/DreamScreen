import { STORAGE_KEY } from '../constants';

export const LocalStorageService = {
  getEntries() {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};

    try {
      const parsed = JSON.parse(raw);
      return parsed && typeof parsed === 'object' ? parsed : {};
    } catch {
      return {};
    }
  },

  saveEntries(entries) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
  },
};
