import { describe, expect, it } from 'vitest';
import { DRESSUP_KEY, loadWorn, saveWorn, wear, wearExclusive, wearerOf, wornDecoration, wornIndex, loadWornStickers, saveWornStickers, STICKER_WORN_KEY } from './dressup';

const mem = () => {
  const m = new Map<string, string>();
  return { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => void m.set(k, v), removeItem: (k: string) => void m.delete(k) };
};

describe('dress-up', () => {
  it('wears and removes accessories without mutating', () => {
    const a = wear({}, 'chompy', 3);
    expect(a).toEqual({ chompy: 3 });
    expect(wear(a, 'chompy', null)).toEqual({});
    expect(a).toEqual({ chompy: 3 });
  });
  it('ignores an accessory that is no longer owned', () => {
    expect(wornIndex({ chompy: 5 }, 'chompy', 3)).toBeNull();
    expect(wornIndex({ chompy: 2 }, 'chompy', 3)).toBe(2);
    expect(wornIndex({}, 'chompy', 3)).toBeNull();
  });
  it('round-trips and rejects bad data', () => {
    const s = mem();
    saveWorn({ chompy: 1 }, s);
    expect(loadWorn(s)).toEqual({ chompy: 1 });
    s.setItem(DRESSUP_KEY, '{"chompy":-1,"x y":2,"snorkle":"a","pebblepup":4}');
    expect(loadWorn(s)).toEqual({ pebblepup: 4 });
    s.setItem(DRESSUP_KEY, '[1]');
    expect(loadWorn(s)).toEqual({});
    s.setItem(DRESSUP_KEY, 'nope');
    expect(loadWorn(s)).toEqual({});
  });
});

describe('one accessory per friend', () => {
  it('moves an accessory from the friend who wore it', () => {
    const a = wearExclusive({ chompy: 2, snorkle: 0 }, 'pebblepup', 2);
    expect(a).toEqual({ pebblepup: 2, snorkle: 0 });
  });
  it('keeps others when taking one off or changing', () => {
    expect(wearExclusive({ chompy: 2, snorkle: 0 }, 'chompy', null)).toEqual({ snorkle: 0 });
    expect(wearExclusive({ chompy: 2 }, 'chompy', 1)).toEqual({ chompy: 1 });
  });
  it('finds who wears an owned accessory', () => {
    expect(wearerOf({ chompy: 2 }, 2, 3)).toBe('chompy');
    expect(wearerOf({ chompy: 2 }, 2, 2)).toBeNull();
    expect(wearerOf({}, 0, 3)).toBeNull();
  });
});

describe('wornDecoration', () => {
  const decorations = [
    { kind: 'hat', hex: '#111111' },
    { kind: 'bow', hex: '#222222' },
  ];
  it('returns the kind and colour of what the friend wears', () => {
    expect(wornDecoration({ chompy: 1 }, 'chompy', decorations)).toEqual({ kind: 'bow', hex: '#222222' });
  });
  it('returns null when nothing is worn or the item is no longer owned', () => {
    expect(wornDecoration({}, 'chompy', decorations)).toBeNull();
    expect(wornDecoration({ chompy: 5 }, 'chompy', decorations)).toBeNull();
  });
});

describe('worn stickers', () => {
  it('are saved apart from accessories', () => {
    const s = mem();
    saveWorn({ chompy: 1 }, s);
    saveWornStickers({ chompy: 3 }, s);
    expect(loadWorn(s)).toEqual({ chompy: 1 });
    expect(loadWornStickers(s)).toEqual({ chompy: 3 });
    s.setItem(STICKER_WORN_KEY, 'nonsense');
    expect(loadWornStickers(s)).toEqual({});
  });
});
