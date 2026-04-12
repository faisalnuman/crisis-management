import { APP_VERSION } from '../config.js';

const STORAGE_KEY = 'crisis_tip_store';

/**
 * Reads localStorage, validates the stored version against APP_VERSION.
 * If version mismatch or parse error, returns a fresh store (all tips unseen).
 * Returns null when localStorage is unavailable (private/incognito mode).
 */
export function getTipStore() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && parsed.version === APP_VERSION && Array.isArray(parsed.seen)) {
        return parsed;
      }
    }
    // Missing, corrupt, or version mismatch → fresh store
    const fresh = { version: APP_VERSION, seen: [] };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(fresh));
    return fresh;
  } catch {
    // localStorage unavailable (private mode, quota exceeded, etc.) — fail silently
    return null;
  }
}

/** Returns true if the tip has already been dismissed by the user. */
export function isTipSeen(tipKey) {
  const store = getTipStore();
  if (!store) return true; // hide tips when storage is unavailable
  return store.seen.includes(tipKey);
}

/** Marks a tip as dismissed and persists to localStorage. */
export function markTipSeen(tipKey) {
  try {
    const store = getTipStore();
    if (!store) return;
    if (!store.seen.includes(tipKey)) {
      store.seen = [...store.seen, tipKey];
      localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
    }
  } catch {
    // fail silently
  }
}

/** Clears the seen list (keeps current version) and persists to localStorage. */
export function resetAllTips() {
  try {
    const reset = { version: APP_VERSION, seen: [] };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(reset));
  } catch {
    // fail silently
  }
}
