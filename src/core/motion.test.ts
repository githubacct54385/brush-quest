import { describe, expect, it } from 'vitest';
import { loadMotion, MOTION_KEY, reduceMotion, saveMotion } from './motion';

const mem = () => {
  const m = new Map<string, string>();
  return { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => void m.set(k, v) };
};

describe('motion setting', () => {
  it('reduces only when the phone asks and animations are not forced on', () => {
    expect(reduceMotion('auto', true)).toBe(true);
    expect(reduceMotion('auto', false)).toBe(false);
    expect(reduceMotion('on', true)).toBe(false);
    expect(reduceMotion('on', false)).toBe(false);
  });
  it('defaults to following the phone and remembers "on"', () => {
    const s = mem();
    expect(loadMotion(s)).toBe('auto');
    saveMotion('on', s);
    expect(loadMotion(s)).toBe('on');
    s.setItem(MOTION_KEY, 'junk');
    expect(loadMotion(s)).toBe('auto');
  });
});
