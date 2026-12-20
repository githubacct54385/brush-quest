import type { KeyValueStore } from '../settings';

/** Which accessory (by its position in the earned list) each creature wears. Local only. */
export type Worn = Record<string, number>;

export const DRESSUP_KEY = 'brush-quest:dressup';

export function loadWorn(store: KeyValueStore = localStorage, key: string = DRESSUP_KEY): Worn {
  try {
    const raw = store.getItem(key);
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

export function saveWorn(worn: Worn, store: KeyValueStore = localStorage, key: string = DRESSUP_KEY): void {
  try {
    store.setItem(key, JSON.stringify(worn));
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

/** The friend wearing this accessory right now, or null. Only owned accessories count. */
export function wearerOf(worn: Worn, index: number, ownedCount: number): string | null {
  if (index >= ownedCount) return null;
  for (const [id, i] of Object.entries(worn)) if (i === index) return id;
  return null;
}

/**
 * Puts an accessory on a friend. An accessory is on one friend at a time, so it moves
 * from whoever wore it before. Pass null to take the friend's accessory off. Pure.
 */
export function wearExclusive(worn: Worn, creatureId: string, index: number | null): Worn {
  const next = wear(worn, creatureId, index);
  if (index !== null) {
    for (const [id, i] of Object.entries(next)) if (id !== creatureId && i === index) delete next[id];
  }
  return next;
}

/** What a friend is wearing, ready to draw (kind and colour), or null. `decorations` is in the order earned. */
export function wornDecoration<T extends { kind: string; hex: string }>(worn: Worn, creatureId: string, decorations: readonly T[]): { kind: T['kind']; hex: string } | null {
  const i = wornIndex(worn, creatureId, decorations.length);
  const d = i === null ? undefined : decorations[i];
  return d ? { kind: d.kind, hex: d.hex } : null;
}

/** Which sticker (by its position in the earned list) each friend wears. Local only. */
export const STICKER_WORN_KEY = 'brush-quest:dressup-stickers';

export function loadWornStickers(store: KeyValueStore = localStorage): Worn {
  return loadWorn(store, STICKER_WORN_KEY);
}

export function saveWornStickers(worn: Worn, store: KeyValueStore = localStorage): void {
  saveWorn(worn, store, STICKER_WORN_KEY);
}
