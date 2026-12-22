import { addDays, type DateKey } from './dates';
import { isDateKey, type KeyValueStore } from './store';

/** A parent-side log of baths and showers. No rewards: it is a basic routine, just tracked. */
export type WashSlot = 'night' | 'morning';
/** 'later' means he did not wash in that slot and a grown-up chose to do it later (at night: "in the morning"; in the morning: "tomorrow"). */
export type WashKind = 'bath' | 'shower' | 'later';
export type RealWash = 'bath' | 'shower';

/** True for an actual bath or shower, false for a "later" note or nothing. */
export const isWashed = (kind: WashKind | null): kind is RealWash => kind === 'bath' || kind === 'shower';

export interface WashEntry {
  date: DateKey;
  slot: WashSlot;
  kind: WashKind;
}

export const WASH_KEY = 'brush-quest:wash';
export const MAX_WASH_ENTRIES = 3000;

const isSlot = (v: unknown): v is WashSlot => v === 'night' || v === 'morning';
const isKind = (v: unknown): v is WashKind => v === 'bath' || v === 'shower' || v === 'later';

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

/** Sets what happened for that day and slot, replacing anything already there. */
export function setWash(entries: readonly WashEntry[], date: DateKey, slot: WashSlot, kind: WashKind): WashEntry[] {
  return normalize([...entries.filter((e) => !(e.date === date && e.slot === slot)), { date, slot, kind }]);
}

/** Removes the entry for that day and slot. */
export function clearWash(entries: readonly WashEntry[], date: DateKey, slot: WashSlot): WashEntry[] {
  return entries.filter((e) => !(e.date === date && e.slot === slot));
}

export type MorningStatus = 'done' | 'covered' | 'needed';

/**
 * Is the morning of this day taken care of?
 * done: a bath or shower was logged this morning.
 * covered: he washed the night before, so the morning does not need one.
 * needed: neither, so he needs one this morning.
 */
export function morningStatus(entries: readonly WashEntry[], date: DateKey): MorningStatus {
  if (isWashed(washOn(entries, date, 'morning'))) return 'done';
  if (isWashed(washOn(entries, addDays(date, -1), 'night'))) return 'covered';
  return 'needed';
}

/**
 * Where he stands today, for the home tile.
 * new: nothing has ever been logged. ok: washed today or last night. later: a grown-up said "later". needed: nothing covers it.
 */
export type WashStatus = 'new' | 'ok' | 'later' | 'needed';

export function washStatus(entries: readonly WashEntry[], today: DateKey): WashStatus {
  if (entries.length === 0) return 'new';
  if (morningStatus(entries, today) !== 'needed' || isWashed(washOn(entries, today, 'night'))) return 'ok';
  if (washOn(entries, today, 'night') === 'later' || washOn(entries, today, 'morning') === 'later') return 'later';
  return 'needed';
}

/** True when he still needs a bath or shower and nothing has been put off. */
export function needsWashToday(entries: readonly WashEntry[], today: DateKey): boolean {
  return washStatus(entries, today) === 'needed';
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

/** Days in the last 7 (including today) with a bath or shower. */
export function washDaysThisWeek(entries: readonly WashEntry[], today: DateKey): number {
  const from = addDays(today, -6);
  return new Set(entries.filter((e) => isWashed(e.kind) && e.date >= from && e.date <= today).map((e) => e.date)).size;
}
