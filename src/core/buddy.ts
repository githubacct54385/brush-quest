import type { KeyValueStore } from '../settings';

/** Which friend cheers him on while he brushes. null means "my newest friend". Local only. */
type BuddyStore = KeyValueStore & { removeItem(key: string): void };

export const BUDDY_KEY = 'brush-quest:buddy';

export function loadBuddy(store: KeyValueStore = localStorage): string | null {
  try {
    const raw = store.getItem(BUDDY_KEY);
    return raw !== null && /^[a-z-]{1,40}$/.test(raw) ? raw : null;
  } catch {
    return null;
  }
}

export function saveBuddy(id: string | null, store: BuddyStore = localStorage): void {
  try {
    if (id === null) store.removeItem(BUDDY_KEY);
    else store.setItem(BUDDY_KEY, id);
  } catch {
    // A nicety; ignore a full or blocked store.
  }
}

/**
 * The friend who appears while brushing: his choice if he still owns it (for example after
 * days were deleted it may be gone), otherwise the newest friend. `owned` is in unlock order.
 */
export function pickBuddy<T extends { id: string }>(owned: readonly T[], chosen: string | null): T | undefined {
  return owned.find((f) => f.id === chosen) ?? owned[owned.length - 1];
}
