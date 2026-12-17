import { STORAGE_KEY, STORAGE_VERSION } from '../constants';
import { createDemoEntries } from '../lib/demoData';
import { validateEntry } from '../lib/sleep';

const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

function createEmptyStore() {
  return { version: STORAGE_VERSION, seeded: true, entries: {} };
}

function normalizeStore(parsed) {
  const entries = parsed?.entries;
  if (!entries || typeof entries !== 'object' || Array.isArray(entries)) return null;
  return {
    version: STORAGE_VERSION,
    seeded: parsed.seeded !== false,
    entries,
  };
}

function readStore() {
  let raw;
  try {
    raw = localStorage.getItem(STORAGE_KEY);
  } catch {
    return createEmptyStore();
  }
  if (raw === null) return null;

  try {
    return normalizeStore(JSON.parse(raw)) ?? createEmptyStore();
  } catch {
    return createEmptyStore();
  }
}

function writeStore(store) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
}

export function fetchEntries() {
  const store = readStore();
  if (store) return store.entries;

  // при первом запуске создаём демо-записи за текущий месяц
  const entries = createDemoEntries();
  writeStore({ version: STORAGE_VERSION, seeded: true, entries });
  return entries;
}

export function saveEntry(input) {
  if (!DATE_PATTERN.test(input.date ?? '')) {
    throw new Error('Некорректная дата записи');
  }
  const errors = validateEntry(input);
  const firstError = Object.values(errors)[0];
  if (firstError) throw new Error(firstError);

  const store = readStore() ?? createEmptyStore();
  const now = new Date().toISOString();
  const previous = store.entries[input.date];

  const entry = {
    date: input.date,
    bedtime: input.bedtime,
    wakeTime: input.wakeTime,
    quality: input.quality,
    screenMinutes: input.screenMinutes,
    createdAt: previous?.createdAt ?? now,
    updatedAt: now,
  };

  writeStore({ ...store, entries: { ...store.entries, [entry.date]: entry } });
  return entry;
}

export function deleteEntry(date) {
  const store = readStore();
  if (!store || !store.entries[date]) return;

  const entries = { ...store.entries };
  delete entries[date];
  writeStore({ ...store, entries });
}

export function clearEntries() {
  const store = readStore() ?? createEmptyStore();
  writeStore({ ...store, seeded: true, entries: {} });
}
