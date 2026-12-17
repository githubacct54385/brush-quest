import { describe, expect, it } from 'vitest';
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
  it('picks the time-of-day slot, else the other, else nothing', () => {
    let d = emptyData();
    expect(nextFreeSlot(d, at(8))).toEqual(entry('2026-01-05', 'morning'));
    d = addBrush(d, entry('2026-01-05', 'morning'));
    expect(nextFreeSlot(d, at(9))).toEqual(entry('2026-01-05', 'evening'));
    d = addBrush(d, entry('2026-01-05', 'evening'));
    expect(nextFreeSlot(d, at(20))).toBeNull();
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
