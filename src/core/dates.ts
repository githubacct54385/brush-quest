/** Calendar days are plain 'YYYY-MM-DD' strings in the device's local time. */
export type DateKey = string;

const DAY_MS = 24 * 60 * 60 * 1000;

function toUtcMs(date: DateKey): number {
  const [y, m, d] = date.split('-').map(Number);
  return Date.UTC(y, m - 1, d);
}

export function addDays(date: DateKey, days: number): DateKey {
  return new Date(toUtcMs(date) + days * DAY_MS).toISOString().slice(0, 10);
}

export function daysBetween(from: DateKey, to: DateKey): number {
  return Math.round((toUtcMs(to) - toUtcMs(from)) / DAY_MS);
}
