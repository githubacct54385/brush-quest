import { addDays, type DateKey } from './dates';
import { isDateKey, type KeyValueStore } from './store';

/** A parent-side log of baths and showers. No rewards: it is a basic routine, just tracked. */
export type WashSlot = 'night' | 'morning';
export type WashKind = 'bath' | 'shower';

export interface WashEntry {
  date: DateKey;
  slot: WashSlot;
  kind: WashKind;
}

export const WASH_KEY = 'brush-quest:wash';
export const MAX_WASH_ENTRIES = 3000;

const isSlot = (v: unknown): v is WashSlot => v === 'night' || v === 'morning';
const isKind = (v: unknown): v is WashKind => v === 'bath' || v === 'shower';

/** Sorted by date (night before morning is not needed: one entry per date and slot). */
function normalize(entries: readonly WashEntry[]): WashEntry[] {
  const seen = new Map<string, WashEntry>();
  for (const e of entries) seen.set(`${e.date}|${e.slot}`, { date: e.date, slot: e.slot, kind: e.kind });
  return [...seen.values()]
    .sort((a, b) => (a.date === b.date ? (a.slot < b.slot ? 1 : -1) : a.date < b.date ? -1 : 1))
    .slice(-MAX_WASH_ENTRIES);
}

export function parseWash(value: unknown): WashEntry[] {
  if (!Array.isArray(value)) return [];
  const out: WashEntry[] = [];
  for (const e of value) {
    if (typeof e !== 'object' || e === null) continue;
    const { date, slot, kind } = e as Record<string, unknown>;
    if (isDateKey(date) && isSlot(slot) && isKind(kind)) out.push({ date, slot, kind });
  }
  return normalize(out);
}

export function loadWash(store: KeyValueStore = localStorage): WashEntry[] {
  try {
    const raw = store.getItem(WASH_KEY);
    return raw === null ? [] : parseWash(JSON.parse(raw));
  } catch {
    return [];
  }
}

export function saveWash(entries: readonly WashEntry[], store: KeyValueStore = localStorage): boolean {
  try {
    store.setItem(WASH_KEY, JSON.stringify(entries));
    return true;
  } catch {
    return false;
  }
}

export function washOn(entries: readonly WashEntry[], date: DateKey, slot: WashSlot): WashKind | null {
  return entries.find((e) => e.date === date && e.slot === slot)?.kind ?? null;
}

/** Sets a bath or shower for that day and slot. Tapping the same kind again clears it. */
export function toggleWash(entries: readonly WashEntry[], date: DateKey, slot: WashSlot, kind: WashKind): WashEntry[] {
  const current = washOn(entries, date, slot);
  const rest = entries.filter((e) => !(e.date === date && e.slot === slot));
  return current === kind ? normalize(rest) : normalize([...rest, { date, slot, kind }]);
}

export type MorningStatus = 'done' | 'covered' | 'needed';

/**
 * Is the morning of this day taken care of?
 * done: a bath or shower was logged this morning.
 * covered: he washed the night before, so the morning does not need one.
 * needed: neither, so he needs one this morning.
 */
export function morningStatus(entries: readonly WashEntry[], date: DateKey): MorningStatus {
  if (washOn(entries, date, 'morning')) return 'done';
  if (washOn(entries, addDays(date, -1), 'night')) return 'covered';
  return 'needed';
}

/**
 * True when today still needs a wash: nothing this morning, nothing last night, and nothing tonight yet.
 * Stays quiet until the log has at least one entry, so it never nags before the feature is in use.
 */
export function needsWashToday(entries: readonly WashEntry[], today: DateKey): boolean {
  if (entries.length === 0) return false;
  return morningStatus(entries, today) === 'needed' && !washOn(entries, today, 'night');
}

export interface WashDay {
  date: DateKey;
  night: WashKind | null;
  morning: WashKind | null;
  morningStatus: MorningStatus;
}

/** The last `count` days, newest first, ending today. */
export function washHistory(entries: readonly WashEntry[], today: DateKey, count = 14): WashDay[] {
  return Array.from({ length: count }, (_, i) => {
    const date = addDays(today, -i);
    return { date, night: washOn(entries, date, 'night'), morning: washOn(entries, date, 'morning'), morningStatus: morningStatus(entries, date) };
  });
}

/** Days in the last 7 (including today) with at least one bath or shower. */
export function washDaysThisWeek(entries: readonly WashEntry[], today: DateKey): number {
  const from = addDays(today, -6);
  return new Set(entries.filter((e) => e.date >= from && e.date <= today).map((e) => e.date)).size;
}
