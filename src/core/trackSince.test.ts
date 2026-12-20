import { describe, expect, it } from 'vitest';
import { TRACK_SINCE_KEY, loadStreakCutoff } from './trackSince';

const mem = () => {
  const m = new Map<string, string>();
  return { m, getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => void m.set(k, v) };
};

describe('loadStreakCutoff', () => {
  it('keeps what an existing user earned: the first run saves today as the cutoff', () => {
    const s = mem();
    expect(loadStreakCutoff([{ date: '2026-01-02', slot: 'morning' }], '2026-01-05', s)).toBe('2026-01-05');
    expect(s.m.get(TRACK_SINCE_KEY)).toBe('2026-01-05');
    expect(loadStreakCutoff([{ date: '2026-01-02', slot: 'morning' }], '2026-02-01', s)).toBe('2026-01-05');
  });
  it('gives a new user the track only, and remembers it even after they start brushing', () => {
    const s = mem();
    expect(loadStreakCutoff([], '2026-01-05', s)).toBeNull();
    expect(loadStreakCutoff([{ date: '2026-01-06', slot: 'morning' }], '2026-01-06', s)).toBeNull();
  });
  it('ignores a damaged value', () => {
    const s = mem();
    s.setItem(TRACK_SINCE_KEY, 'x');
    expect(loadStreakCutoff([], '2026-01-05', s)).toBeNull();
  });
});
