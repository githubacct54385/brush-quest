import { describe, expect, it } from 'vitest';
import {
  DEFAULT_LENGTH,
  RAMP_EVERY_DAYS,
  SIDE_OPTIONS,
  effectiveSideSeconds,
  isSideOption,
  nearestSideOption,
  rampSteps,
  totalSeconds,
  type LengthSettings,
} from './length';
import { createSession } from './session';
import type { DaySummary } from './store';

const full = (date: string): DaySummary => ({ date, morning: true, evening: true });
const half = (date: string): DaySummary => ({ date, morning: true, evening: false });
const days = (n: number, from = 1): DaySummary[] => Array.from({ length: n }, (_, i) => full(`2026-02-${String(from + i).padStart(2, '0')}`));
const ramp = (side: number, start = '2026-02-01'): LengthSettings => ({ sideSeconds: side, ramp: true, rampStart: start });

describe('side options', () => {
  it('goes from short to the full 30 seconds', () => {
    expect(SIDE_OPTIONS[0]).toBeLessThanOrEqual(10);
    expect(SIDE_OPTIONS[SIDE_OPTIONS.length - 1]).toBe(30);
    expect([...SIDE_OPTIONS]).toEqual([...SIDE_OPTIONS].sort((a, b) => a - b));
  });
  it('every option makes a valid session', () => {
    for (const s of SIDE_OPTIONS) expect(() => createSession(totalSeconds(s))).not.toThrow();
  });
  it('totals are four sides', () => {
    expect(totalSeconds(30)).toBe(120);
    expect(totalSeconds(10)).toBe(40);
  });
  it('validates and snaps', () => {
    expect(isSideOption(15)).toBe(true);
    expect(isSideOption(7)).toBe(false);
    expect(isSideOption('15')).toBe(false);
    expect(nearestSideOption(7.5)).toBe(8);
    expect(nearestSideOption(22.5)).toBe(20);
    expect(nearestSideOption(500)).toBe(30);
    expect(nearestSideOption(-3)).toBe(8);
  });
});

describe('effective length without ramp-up', () => {
  it('is just the chosen length, whatever has been brushed', () => {
    expect(effectiveSideSeconds({ ...DEFAULT_LENGTH, sideSeconds: 10 }, days(30))).toBe(10);
  });
});

describe('ramp-up', () => {
  it('adds one step per 3 full days', () => {
    expect(RAMP_EVERY_DAYS).toBe(3);
    expect(effectiveSideSeconds(ramp(10), days(2))).toBe(10);
    expect(effectiveSideSeconds(ramp(10), days(3))).toBe(12);
    expect(effectiveSideSeconds(ramp(10), days(5))).toBe(12);
    expect(effectiveSideSeconds(ramp(10), days(6))).toBe(15);
    expect(effectiveSideSeconds(ramp(10), days(9))).toBe(20);
    expect(effectiveSideSeconds(ramp(10), days(12))).toBe(25);
    expect(effectiveSideSeconds(ramp(10), days(15))).toBe(30);
  });
  it('stops at 30 seconds per side', () => {
    expect(effectiveSideSeconds(ramp(10), days(28))).toBe(30);
    expect(effectiveSideSeconds(ramp(30), days(28))).toBe(30);
  });
  it('only counts full days since the ramp started', () => {
    const d = [full('2026-01-30'), full('2026-01-31'), full('2026-02-01'), half('2026-02-02'), full('2026-02-03')];
    expect(rampSteps(ramp(10), d)).toBe(0); // only two full days since 2026-02-01
    expect(effectiveSideSeconds(ramp(10), d)).toBe(10);
  });
  it('a missed day only slows it, nothing is lost', () => {
    const d = [...days(2), ...days(2, 4)]; // day 3 missed: four full days in total
    expect(effectiveSideSeconds(ramp(10), d)).toBe(12);
  });
  it('does nothing without a start day', () => {
    expect(rampSteps({ sideSeconds: 10, ramp: true, rampStart: null }, days(9))).toBe(0);
  });
  it('starts from a non-first option', () => {
    expect(effectiveSideSeconds(ramp(20), days(3))).toBe(25);
    expect(effectiveSideSeconds(ramp(20), days(6))).toBe(30);
  });
});
