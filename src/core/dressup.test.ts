import { describe, expect, it } from 'vitest';
import { DRESSUP_KEY, loadWorn, saveWorn, wear, wornIndex } from './dressup';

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
