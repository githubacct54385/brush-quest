import type { DateKey } from './dates';
import type { DaySummary } from './store';

/** Seconds to brush each quarter. 8 is about what he does now (30 seconds total), 30 is the dentist guidance. */
export const SIDE_OPTIONS = [8, 10, 12, 15, 20, 25, 30] as const;
export const FULL_SIDE_SECONDS = 30;
export const DEFAULT_SIDE_SECONDS = 15;
/** With ramp-up on, add one step after this many full days (both brushes). */
export const RAMP_EVERY_DAYS = 3;

export interface LengthSettings {
  /** Starting seconds per side. */
  sideSeconds: number;
  /** Grow toward 30 seconds per side automatically. */
  ramp: boolean;
  /** Full days count toward ramp-up from this day on. */
  rampStart: DateKey | null;
}

export const DEFAULT_LENGTH: LengthSettings = { sideSeconds: DEFAULT_SIDE_SECONDS, ramp: false, rampStart: null };

export function isSideOption(n: unknown): n is (typeof SIDE_OPTIONS)[number] {
  return (SIDE_OPTIONS as readonly unknown[]).includes(n);
}

/** Closest allowed seconds-per-side. Ties go to the shorter one (gentler). */
export function nearestSideOption(seconds: number): number {
  let best: number = SIDE_OPTIONS[0];
  for (const o of SIDE_OPTIONS) if (Math.abs(o - seconds) < Math.abs(best - seconds)) best = o;
  return best;
}

/** How many ramp-up steps have been earned: one per RAMP_EVERY_DAYS full days since rampStart. */
export function rampSteps(settings: LengthSettings, days: readonly DaySummary[]): number {
  if (!settings.ramp || settings.rampStart === null) return 0;
  const start = settings.rampStart;
  const fullDays = days.filter((d) => d.date >= start && d.morning && d.evening).length;
  return Math.floor(fullDays / RAMP_EVERY_DAYS);
}

/** The seconds per side to use now, after any ramp-up. Never more than 30. */
export function effectiveSideSeconds(settings: LengthSettings, days: readonly DaySummary[]): number {
  const base = nearestSideOption(settings.sideSeconds);
  const idx = SIDE_OPTIONS.indexOf(base as (typeof SIDE_OPTIONS)[number]);
  const stepped = Math.min(SIDE_OPTIONS.length - 1, idx + rampSteps(settings, days));
  return SIDE_OPTIONS[stepped];
}

/** Total brush length for a given seconds per side. */
export function totalSeconds(sideSeconds: number): number {
  return sideSeconds * 4;
}
