import { describe, expect, it } from 'vitest';
import { computeProgress } from './rewards';
import {
  ImportError,
  MAX_ENTRIES,
  STORAGE_KEY,
  addBrush,
  emptyData,
  exportData,
  importData,
  isDateKey,
  loadData,
  localDateKey,
  nextFreeSlot,
  parseData,
  removeBrush,
  removeDays,
  clearAll,
  daySummaries,
  saveData,
  slotFor,
  type KeyValueStore,
} from './store';

function fakeStore(initial: Record<string, string> = {}): KeyValueStore & { data: Record<string, string> } {
  const data = { ...initial };
  return {
    data,
    getItem: (k) => (k in data ? data[k] : null),
    setItem: (k, v) => {
      data[k] = v;
    },
  };
}

const entry = (date: string, slot: 'morning' | 'evening') => ({ date, slot });

describe('isDateKey', () => {
  it('accepts real dates only', () => {
    expect(isDateKey('2026-12-17')).toBe(true);
    expect(isDateKey('2026-02-31')).toBe(false);
    expect(isDateKey('2026-2-3')).toBe(false);
    expect(isDateKey('<script>')).toBe(false);
    expect(isDateKey(20261217)).toBe(false);
  });
});

describe('parseData (untrusted input)', () => {
  it('accepts valid data, sorts and de-duplicates', () => {
    const d = parseData({
      version: 1,
      log: [entry('2026-01-02', 'evening'), entry('2026-01-01', 'evening'), entry('2026-01-01', 'morning'), entry('2026-01-01', 'morning')],
    });
    expect(d?.log).toEqual([entry('2026-01-01', 'morning'), entry('2026-01-01', 'evening'), entry('2026-01-02', 'evening')]);
  });
  it('drops unknown fields on entries', () => {
    const d = parseData({ version: 1, log: [{ date: '2026-01-01', slot: 'morning', extra: '<img onerror=x>' }] });
    expect(d?.log[0]).toEqual(entry('2026-01-01', 'morning'));
  });
  it.each([
    ['null', null],
    ['a string', 'hello'],
    ['wrong version', { version: 2, log: [] }],
    ['log not an array', { version: 1, log: {} }],
    ['bad entry', { version: 1, log: [null] }],
    ['bad date', { version: 1, log: [entry('2026-13-01', 'morning')] }],
    ['bad slot', { version: 1, log: [{ date: '2026-01-01', slot: 'noon' }] }],
  ])('rejects %s', (_name, value) => {
    expect(parseData(value)).toBeNull();
  });
  it('rejects absurdly long logs', () => {
    const log = Array.from({ length: MAX_ENTRIES + 1 }, () => entry('2026-01-01', 'morning'));
    expect(parseData({ version: 1, log })).toBeNull();
  });
});

describe('load and save', () => {
  it('round-trips', () => {
    const store = fakeStore();
    const data = addBrush(emptyData(), entry('2026-01-01', 'morning'));
    expect(saveData(data, store)).toBe(true);
    expect(loadData(store)).toEqual(data);
  });
  it('falls back to empty on missing or corrupt data', () => {
    expect(loadData(fakeStore())).toEqual(emptyData());
    expect(loadData(fakeStore({ [STORAGE_KEY]: '{not json' }))).toEqual(emptyData());
    expect(loadData(fakeStore({ [STORAGE_KEY]: '{"version":1,"log":[{"date":"x","slot":"morning"}]}' }))).toEqual(emptyData());
  });
  it('survives storage that throws', () => {
    const broken: KeyValueStore = {
      getItem: () => {
        throw new Error('blocked');
      },
      setItem: () => {
        throw new Error('full');
      },
    };
    expect(loadData(broken)).toEqual(emptyData());
    expect(saveData(emptyData(), broken)).toBe(false);
  });
});

describe('log editing', () => {
  it('ignores duplicate brushes', () => {
    const d = addBrush(emptyData(), entry('2026-01-01', 'morning'));
    expect(addBrush(d, entry('2026-01-01', 'morning'))).toBe(d);
  });
  it('removes a brush', () => {
    const d = addBrush(addBrush(emptyData(), entry('2026-01-01', 'morning')), entry('2026-01-01', 'evening'));
    expect(removeBrush(d, entry('2026-01-01', 'morning')).log).toEqual([entry('2026-01-01', 'evening')]);
  });
});

describe('time of day', () => {
  const at = (h: number) => new Date(2026, 0, 5, h, 30);
  it('uses local date and noon as the morning/evening split', () => {
    expect(localDateKey(at(7))).toBe('2026-01-05');
    expect(slotFor(at(7))).toBe('morning');
    expect(slotFor(at(11))).toBe('morning');
    expect(slotFor(at(12))).toBe('evening');
  });
  it('counts the first two brushes of a day whatever the time, then nothing', () => {
    let d = emptyData();
    expect(nextFreeSlot(d, at(8))).toEqual(entry('2026-01-05', 'morning'));
    d = addBrush(d, entry('2026-01-05', 'morning'));
    // A second brush counts even at 9am, so two morning brushes make a full day.
    expect(nextFreeSlot(d, at(9))).toEqual(entry('2026-01-05', 'evening'));
    d = addBrush(d, entry('2026-01-05', 'evening'));
    expect(nextFreeSlot(d, at(10))).toBeNull();
    expect(nextFreeSlot(d, at(20))).toBeNull();
    // A brush logged as 'evening' first (parent added) leaves the other slot free.
    expect(nextFreeSlot(addBrush(emptyData(), entry('2026-01-05', 'evening')), at(21))).toEqual(entry('2026-01-05', 'morning'));
    // Next day is fresh.
    expect(nextFreeSlot(d, new Date(2026, 0, 6, 8))).toEqual(entry('2026-01-06', 'morning'));
  });
});

describe('export and import', () => {
  it('round-trips a backup', () => {
    const d = addBrush(emptyData(), entry('2026-01-01', 'morning'));
    const text = exportData(d, 90);
    expect(JSON.parse(text).settings).toEqual({ sessionSeconds: 90 });
    expect(importData(text)).toEqual(d);
  });
  it('rejects files that are not backups', () => {
    expect(() => importData('nope')).toThrow(ImportError);
    expect(() => importData('{"version":1,"log":[]}')).toThrow(ImportError);
    expect(() => importData(JSON.stringify({ app: 'brush-quest', version: 1, log: [{ date: 'x', slot: 'morning' }] }))).toThrow(ImportError);
    expect(() => importData('x'.repeat(1_000_001))).toThrow(ImportError);
  });
});

describe('deleting days', () => {
  const week = () => {
    let d = emptyData();
    for (let n = 1; n <= 7; n++) {
      const date = `2026-01-0${n}`;
      d = addBrush(addBrush(d, entry(date, 'morning')), entry(date, 'evening'));
    }
    return d;
  };

  it('removes only the chosen days, both slots', () => {
    const d = removeDays(week(), ['2026-01-02', '2026-01-05']);
    expect(daySummaries(d).map((s) => s.date)).toEqual(['2026-01-07', '2026-01-06', '2026-01-04', '2026-01-03', '2026-01-01']);
  });
  it('ignores days with no brushes and does not touch the original', () => {
    const original = week();
    const d = removeDays(original, ['2025-12-25']);
    expect(d.log).toHaveLength(14);
    removeDays(original, ['2026-01-01']);
    expect(original.log).toHaveLength(14);
  });
  it('clears everything', () => {
    expect(clearAll()).toEqual(emptyData());
    expect(computeProgress(clearAll().log, '2026-01-08').creatures).toEqual([]);
  });
  it('summarises days newest first with per-slot flags', () => {
    const d = addBrush(addBrush(emptyData(), entry('2026-01-01', 'evening')), entry('2026-01-02', 'morning'));
    expect(daySummaries(d)).toEqual([
      { date: '2026-01-02', morning: true, evening: false },
      { date: '2026-01-01', morning: false, evening: true },
    ]);
  });

  describe('rewards recompute from what remains', () => {
    it('deleting the last days rolls the streak and creatures back', () => {
      const full = computeProgress(week().log, '2026-01-07', { streakUnlocksUntil: 'always' });
      expect(full.streak).toBe(7);
      expect(full.creatures.map((c) => c.id)).toContain('bubblebop');
      const trimmed = removeDays(week(), ['2026-01-07', '2026-01-06', '2026-01-05']);
      const p = computeProgress(trimmed.log, '2026-01-04');
      expect(p.streak).toBe(4);
      expect(p.creatures.map((c) => c.id)).toEqual(['chompy', 'sparkle-snail']);
      expect(p.totalBrushes).toBe(8);
    });
    it('deleting a middle day makes it a missed day (grace first)', () => {
      const p = computeProgress(removeDays(week(), ['2026-01-04']).log, '2026-01-07');
      expect(p.streak).toBe(6);
      expect(p.events).toContainEqual({ type: 'graceUsed', date: '2026-01-04' });
    });
    it('deleting the first day moves the start of the log', () => {
      const p = computeProgress(removeDays(week(), ['2026-01-01']).log, '2026-01-07');
      expect(p.streak).toBe(6);
      expect(p.totalBrushes).toBe(12);
      expect(p.creatures[0].unlockedOn).toBe('2026-01-02');
    });
    it('deleting everything resets progress', () => {
      const p = computeProgress(clearAll().log, '2026-01-07');
      expect(p).toMatchObject({ streak: 0, bestStreak: 0, totalBrushes: 0, stickers: 0, accessories: 0 });
    });
  });
});
