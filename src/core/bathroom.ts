import { addDays } from './dates';
import { localDateKey } from './store';
import type { KeyValueStore } from '../settings';

export type Level = 1 | 2 | 3 | 4 | 5;

export const LEVELS: { level: Level; label: string }[] = [
  { level: 1, label: 'A grown-up wipes, I watch' },
  { level: 2, label: 'A grown-up guides me step by step' },
  { level: 3, label: 'I wipe, a grown-up checks and finishes if needed' },
  { level: 4, label: 'I wipe, a grown-up checks, all clean' },
  { level: 5, label: 'All on my own, I tell a grown-up when done' },
];

export interface BathroomEntry {
  date: string;
  level: Level;
}

export interface BathroomData {
  /** Parent can turn the whole mode off. */
  enabled: boolean;
  entries: BathroomEntry[];
}

export const EMPTY_BATHROOM: BathroomData = { enabled: true, entries: [] };
export const BATHROOM_KEY = 'brush-quest:bathroom';
export const MAX_ENTRIES = 2000;

export interface BathroomReward {
  stickers: number;
  /** A sparkle on the end reveal (level 4 and 5). */
  sparkle: boolean;
  /** First time reaching a higher level than ever before. */
  movedUp: boolean;
}

/** Every level earns a sticker; 4 and 5 earn more; a first move up a level earns a small extra. Nothing is ever lost. */
export function rewardFor(level: Level, previous: readonly BathroomEntry[]): BathroomReward {
  const best = previous.reduce((m, e) => Math.max(m, e.level), 0);
  const movedUp = previous.length > 0 && level > best;
  const bonus = level === 5 ? 2 : level === 4 ? 1 : 0;
  return { stickers: 1 + bonus + (movedUp ? 1 : 0), sparkle: level >= 4, movedUp };
}

export function totalBathroomStickers(entries: readonly BathroomEntry[]): number {
  let total = 0;
  entries.forEach((e, i) => {
    total += rewardFor(e.level, entries.slice(0, i)).stickers;
  });
  return total;
}

export function addEntry(data: BathroomData, level: Level, now: Date): BathroomData {
  const entries = [...data.entries, { date: localDateKey(now), level }].slice(-MAX_ENTRIES);
  return { ...data, entries };
}

const isLevel = (n: unknown): n is Level => n === 1 || n === 2 || n === 3 || n === 4 || n === 5;

export function loadBathroom(store: KeyValueStore = localStorage): BathroomData {
  try {
    const raw = store.getItem(BATHROOM_KEY);
    if (raw === null) return EMPTY_BATHROOM;
    const v = JSON.parse(raw) as { enabled?: unknown; entries?: unknown };
    const entries = Array.isArray(v.entries)
      ? v.entries
          .filter(
            (e): e is BathroomEntry =>
              typeof e === 'object' && e !== null && typeof (e as BathroomEntry).date === 'string' && isLevel((e as BathroomEntry).level),
          )
          .slice(-MAX_ENTRIES)
      : [];
    return { enabled: typeof v.enabled === 'boolean' ? v.enabled : true, entries };
  } catch {
    return EMPTY_BATHROOM;
  }
}

export function saveBathroom(data: BathroomData, store: KeyValueStore = localStorage): boolean {
  try {
    store.setItem(BATHROOM_KEY, JSON.stringify(data));
    return true;
  } catch {
    return false;
  }
}

export interface BathroomSummary {
  /** The helper level of the most recent entry, or null if none yet. */
  last: Level | null;
  /** Entries in the last 7 days (today and the six days before). */
  thisWeek: number;
}

/** A calm summary for the home tile: where he was last time and how often this week. A log, not a grade. */
export function bathroomSummary(entries: readonly BathroomEntry[], today: string): BathroomSummary {
  const from = addDays(today, -6);
  return {
    last: entries[entries.length - 1]?.level ?? null,
    thisWeek: entries.filter((e) => e.date >= from && e.date <= today).length,
  };
}

/** Removes the bathroom entries for the given days (used when a grown-up deletes days). */
export function removeBathroomDays(data: BathroomData, dates: readonly string[]): BathroomData {
  const gone = new Set(dates);
  return { ...data, entries: data.entries.filter((e) => !gone.has(e.date)) };
}
