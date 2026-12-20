import { isDateKey, type KeyValueStore } from './store';
import type { DateKey } from './dates';
import type { BrushEntry } from './rewards';

/**
 * Friends used to unlock at streak milestones and now arrive at the end of each track chapter. So that
 * nothing he already earned is lost, this remembers the day the track began: streak unlocks still count
 * up to and including that day. A brand new user gets 'none', so only the track applies to them.
 */
export const TRACK_SINCE_KEY = 'brush-quest:track-since';

/** Reads the saved day (or null for 'none'), saving it first if this is the first time the app has run with the track. */
export function loadStreakCutoff(log: readonly BrushEntry[], today: DateKey, store: KeyValueStore = localStorage): DateKey | null {
  try {
    const raw = store.getItem(TRACK_SINCE_KEY);
    if (raw === 'none') return null;
    if (raw !== null && isDateKey(raw)) return raw;
    const value = log.length > 0 ? today : 'none';
    store.setItem(TRACK_SINCE_KEY, value);
    return value === 'none' ? null : today;
  } catch {
    return log.length > 0 ? today : null;
  }
}
