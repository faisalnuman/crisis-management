import { useState, useContext } from 'react';
import { TipContext } from '../context/TipProvider.jsx';
import { markTipSeen } from '../utils/tipStore.js';

/**
 * Returns { visible, dismiss } for the given tipKey.
 * Prefers the in-memory TipContext when available (avoids repeated localStorage reads).
 * Falls back to a direct localStorage read when used outside TipProvider.
 */
export function useTip(tipKey) {
  const ctx = useContext(TipContext);

  const [dismissed, setDismissed] = useState(false);

  const seen = ctx ? ctx.isTipSeen(tipKey) : dismissed;

  function dismiss() {
    if (ctx) {
      ctx.markTipSeen(tipKey);
    } else {
      markTipSeen(tipKey);
      setDismissed(true);
    }
  }

  return { visible: !seen, dismiss };
}
