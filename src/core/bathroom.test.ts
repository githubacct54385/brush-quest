import { describe, expect, it } from 'vitest';
import { bathroomSummary, removeBathroomDays, addEntry, EMPTY_BATHROOM, loadBathroom, rewardFor, saveBathroom, totalBathroomStickers, type BathroomEntry } from './bathroom';

const e = (level: 1 | 2 | 3 | 4 | 5): BathroomEntry => ({ date: '2026-01-05', level });

describe('bathroom rewards', () => {
  it('every level earns a sticker', () => {
    for (const l of [1, 2, 3, 4, 5] as const) expect(rewardFor(l, [e(5)]).stickers).toBeGreaterThanOrEqual(1);
  });
  it('levels 4 and 5 earn a bonus and a sparkle', () => {
    expect(rewardFor(3, [e(3)])).toEqual({ stickers: 1, sparkle: false, movedUp: false });
    expect(rewardFor(4, [e(4)])).toEqual({ stickers: 2, sparkle: true, movedUp: false });
    expect(rewardFor(5, [e(5)]).stickers).toBe(3);
  });
  it('moving up for the first time gives a small extra, the first ever entry does not', () => {
    expect(rewardFor(2, [])).toEqual({ stickers: 1, sparkle: false, movedUp: false });
    expect(rewardFor(3, [e(2)]).movedUp).toBe(true);
    expect(rewardFor(3, [e(2)]).stickers).toBe(2);
    expect(rewardFor(2, [e(3)]).movedUp).toBe(false);
  });
  it('a lower level never takes anything away', () => {
    const up = [e(3), e(5)];
    expect(totalBathroomStickers([...up, e(1)])).toBeGreaterThan(totalBathroomStickers(up));
  });
});

describe('bathroom storage', () => {
  const mem = () => {
    const m = new Map<string, string>();
    return { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => void m.set(k, v), removeItem: (k: string) => void m.delete(k) };
  };
  it('round-trips and ignores bad data', () => {
    const s = mem();
    expect(loadBathroom(s)).toEqual(EMPTY_BATHROOM);
    const d = addEntry(EMPTY_BATHROOM, 4, new Date(2026, 0, 5));
    expect(saveBathroom(d, s)).toBe(true);
    expect(loadBathroom(s)).toEqual(d);
    s.setItem('brush-quest:bathroom', '{"enabled":false,"entries":[{"date":1,"level":9},{"date":"2026-01-05","level":2}]}');
    expect(loadBathroom(s)).toEqual({ enabled: false, entries: [{ date: '2026-01-05', level: 2 }] });
    s.setItem('brush-quest:bathroom', 'nope');
    expect(loadBathroom(s)).toEqual(EMPTY_BATHROOM);
  });
});

describe('bathroom stickers in the collection', () => {
  it('totals what the entries earned, in order', () => {
    expect(totalBathroomStickers([])).toBe(0);
    // 1 (first) + 2 (level 4) + 1 + 2 + 1 (level 5 after 4: moved up) = per rewardFor
    expect(totalBathroomStickers([e(2), e(4)])).toBe(1 + rewardFor(4, [e(2)]).stickers);
  });
});

describe('bathroomSummary', () => {
  it('is empty with no entries', () => {
    expect(bathroomSummary([], '2026-01-10')).toEqual({ last: null, thisWeek: 0 });
  });
  it('shows the last level and counts the last seven days only', () => {
    const entries: BathroomEntry[] = [
      { date: '2026-01-02', level: 1 },
      { date: '2026-01-05', level: 3 },
      { date: '2026-01-10', level: 4 },
    ];
    // Jan 4 to Jan 10 counts: the 5th and the 10th.
    expect(bathroomSummary(entries, '2026-01-10')).toEqual({ last: 4, thisWeek: 2 });
  });
});

describe('removeBathroomDays', () => {
  it('drops entries on the deleted days and keeps the rest and the on/off setting', () => {
    const data = { enabled: false, entries: [{ date: '2026-01-04', level: 2 as const }, { date: '2026-01-05', level: 3 as const }] };
    expect(removeBathroomDays(data, ['2026-01-05'])).toEqual({ enabled: false, entries: [{ date: '2026-01-04', level: 2 }] });
  });
});
