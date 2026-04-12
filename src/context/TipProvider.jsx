import { createContext, useState, useEffect, useCallback } from 'react';
import { APP_VERSION } from '../config.js';
import { getTipStore, markTipSeen as persistMarkSeen, resetAllTips as persistReset } from '../utils/tipStore.js';

export const TipContext = createContext(null);

/**
 * Holds the seen-tip list in memory to avoid reading localStorage on every mount.
 * On mount it also handles the version-based auto-reset:
 *   if the stored version differs from APP_VERSION the seen list is wiped and
 *   the new version is written back — so users automatically see tips added in
 *   a new release.
 */
export function TipProvider({ children }) {
  const [seen, setSeen] = useState(() => {
    const store = getTipStore();
    return store ? store.seen : null; // null → storage unavailable, never show tips
  });

  // Version-based auto-reset: getTipStore() already handles the wipe on version
  // mismatch and persists the fresh store. We sync in-memory state here.
  useEffect(() => {
    const store = getTipStore();
    if (store) {
      setSeen(store.seen);
    }
  }, []);

  const isTipSeen = useCallback(
    (key) => {
      if (seen === null) return true; // storage unavailable → hide all tips
      return seen.includes(key);
    },
    [seen]
  );

  const markTipSeen = useCallback((key) => {
    setSeen((prev) => {
      if (!prev || prev.includes(key)) return prev;
      const next = [...prev, key];
      persistMarkSeen(key);
      return next;
    });
  }, []);

  const resetAllTips = useCallback(() => {
    persistReset();
    setSeen([]);
  }, []);

  return (
    <TipContext.Provider value={{ isTipSeen, markTipSeen, resetAllTips }}>
      {children}
    </TipContext.Provider>
  );
}
