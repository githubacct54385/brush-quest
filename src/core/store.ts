import type { DateKey } from './dates';
import type { BrushEntry, Slot } from './rewards';

/** Everything is read back from storage as untrusted input, so it is validated strictly. */
export const STORAGE_KEY = 'brush-quest:data';
export const DATA_VERSION = 1;
export const MAX_ENTRIES = 20000;
/** Import files larger than this are rejected before parsing. */
export const MAX_IMPORT_BYTES = 1_000_000;

export interface KeyValueStore {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
}

export interface BrushData {
  version: typeof DATA_VERSION;
  log: BrushEntry[];
}

const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

export function isDateKey(v: unknown): v is DateKey {
  if (typeof v !== 'string' || !DATE_RE.test(v)) return false;
  // Rejects impossible dates like 2026-02-31.
  const t = new Date(`${v}T00:00:00Z`).getTime();
  return !Number.isNaN(t) && new Date(t).toISOString().slice(0, 10) === v;
}

function isSlot(v: unknown): v is Slot {
  return v === 'morning' || v === 'evening';
}

/** Sorted, de-duplicated copy of the log. */
export function normalizeLog(log: readonly BrushEntry[]): BrushEntry[] {
  const seen = new Set<string>();
  const out: BrushEntry[] = [];
  for (const e of log) {
    const key = `${e.date}|${e.slot}`;
    if (seen.has(key)) continue;
    seen.add(key);
    out.push({ date: e.date, slot: e.slot });
  }
  return out.sort((a, b) => (a.date === b.date ? (a.slot < b.slot ? 1 : -1) : a.date < b.date ? -1 : 1));
}

/**
 * Validates untrusted data. Returns null if it is not a valid brush data object.
 * Unknown extra fields are dropped.
 */
export function parseData(value: unknown): BrushData | null {
  if (typeof value !== 'object' || value === null) return null;
  const v = value as Record<string, unknown>;
  if (v.version !== DATA_VERSION || !Array.isArray(v.log)) return null;
  if (v.log.length > MAX_ENTRIES) return null;
  const log: BrushEntry[] = [];
  for (const e of v.log) {
    if (typeof e !== 'object' || e === null) return null;
    const { date, slot } = e as Record<string, unknown>;
    if (!isDateKey(date) || !isSlot(slot)) return null;
    log.push({ date, slot });
  }
  return { version: DATA_VERSION, log: normalizeLog(log) };
}

export function emptyData(): BrushData {
  return { version: DATA_VERSION, log: [] };
}

/** Loads saved data, falling back to empty if it is missing, corrupt or storage is unavailable. */
export function loadData(store: KeyValueStore = localStorage): BrushData {
  try {
    const raw = store.getItem(STORAGE_KEY);
    if (raw === null || raw.length > MAX_IMPORT_BYTES) return emptyData();
    return parseData(JSON.parse(raw)) ?? emptyData();
  } catch {
    return emptyData();
  }
}

/** Returns true if saved. Storage can be unavailable (private mode, full). */
export function saveData(data: BrushData, store: KeyValueStore = localStorage): boolean {
  try {
    store.setItem(STORAGE_KEY, JSON.stringify(data));
    return true;
  } catch {
    return false;
  }
}

export function addBrush(data: BrushData, entry: BrushEntry): BrushData {
  if (data.log.some((e) => e.date === entry.date && e.slot === entry.slot)) return data;
  return { ...data, log: normalizeLog([...data.log, entry]) };
}

export function removeBrush(data: BrushData, entry: BrushEntry): BrushData {
  return { ...data, log: data.log.filter((e) => !(e.date === entry.date && e.slot === entry.slot)) };
}

/** Removes every brush on the given days. Days with no brushes are ignored. */
export function removeDays(data: BrushData, dates: readonly DateKey[]): BrushData {
  const drop = new Set(dates);
  return { ...data, log: data.log.filter((e) => !drop.has(e.date)) };
}

/** Deletes everything. */
export function clearAll(): BrushData {
  return emptyData();
}

export interface DaySummary {
  date: DateKey;
  morning: boolean;
  evening: boolean;
}

/** One row per day that has at least one brush, newest first. */
export function daySummaries(data: BrushData): DaySummary[] {
  const days = new Map<DateKey, DaySummary>();
  for (const e of data.log) {
    const d = days.get(e.date) ?? { date: e.date, morning: false, evening: false };
    d[e.slot] = true;
    days.set(e.date, d);
  }
  return [...days.values()].sort((a, b) => (a.date < b.date ? 1 : -1));
}

/** Local calendar day as YYYY-MM-DD. */
export function localDateKey(d: Date): DateKey {
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${d.getFullYear()}-${month}-${day}`;
}

/** Before noon is the morning brush, otherwise evening. */
export function slotFor(d: Date): Slot {
  return d.getHours() < 12 ? 'morning' : 'evening';
}

/**
 * The entry to log for a brush finished at `now`. At most two brushes count per calendar day,
 * whatever the time: the first is logged as the 'morning' slot and the second as 'evening'
 * (the names are just the two slots of a day). Null once both are taken, so extra brushes earn
 * nothing. The brush itself is never blocked.
 */
export function nextFreeSlot(data: BrushData, now: Date): BrushEntry | null {
  const date = localDateKey(now);
  const taken = new Set(data.log.filter((e) => e.date === date).map((e) => e.slot));
  const slot: Slot | undefined = (['morning', 'evening'] as const).find((s) => !taken.has(s));
  return slot ? { date, slot } : null;
}

/** JSON text for a backup file. */
export function exportData(data: BrushData, sessionSeconds: number): string {
  return JSON.stringify({ app: 'brush-quest', ...data, settings: { sessionSeconds } }, null, 2);
}

export class ImportError extends Error {}

/** Parses a backup file. Throws ImportError with a friendly message if it is not valid. */
export function importData(text: string): BrushData {
  if (text.length > MAX_IMPORT_BYTES) throw new ImportError('That file is too big to be a Brush Quest backup.');
  let json: unknown;
  try {
    json = JSON.parse(text);
  } catch {
    throw new ImportError('That file is not a Brush Quest backup.');
  }
  const data = parseData(json);
  if (!data || (json as Record<string, unknown>).app !== 'brush-quest') {
    throw new ImportError('That file is not a Brush Quest backup.');
  }
  return data;
}

