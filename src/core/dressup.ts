import type { KeyValueStore } from '../settings';

/** Which accessory (by its position in the earned list) each creature wears. Local only. */
export type Worn = Record<string, number>;

export const DRESSUP_KEY = 'brush-quest:dressup';

export function loadWorn(store: KeyValueStore = localStorage): Worn {
  try {
    const raw = store.getItem(DRESSUP_KEY);
    if (raw === null) return {};
    const v = JSON.parse(raw) as unknown;
    if (typeof v !== 'object' || v === null || Array.isArray(v)) return {};
    const out: Worn = {};
    for (const [id, n] of Object.entries(v)) {
      if (typeof n === 'number' && Number.isInteger(n) && n >= 0 && n < 100000 && /^[a-z-]{1,40}$/.test(id)) out[id] = n;
    }
    return out;
  } catch {
    return {};
  }
}

export function saveWorn(worn: Worn, store: KeyValueStore = localStorage): void {
  try {
    store.setItem(DRESSUP_KEY, JSON.stringify(worn));
  } catch {
    // Dress-up is a nicety; ignore a full or blocked store.
  }
}

/** Puts an accessory on a creature, or takes it off with null. Pure. */
export function wear(worn: Worn, creatureId: string, index: number | null): Worn {
  const next = { ...worn };
  if (index === null) delete next[creatureId];
  else next[creatureId] = index;
  return next;
}

/** The accessory a creature wears, or null if none or if it is no longer owned (for example after days were deleted). */
export function wornIndex(worn: Worn, creatureId: string, ownedCount: number): number | null {
  const i = worn[creatureId];
  return i !== undefined && i < ownedCount ? i : null;
}
