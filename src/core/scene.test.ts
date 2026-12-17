import { describe, expect, it } from 'vitest';
import { PLAQUE_BUGS, bugsLeft } from './scene';

describe('bugsLeft', () => {
  it('starts with every bug and ends with none', () => {
    expect(bugsLeft(0)).toBe(PLAQUE_BUGS);
    expect(bugsLeft(1)).toBe(0);
  });
  it('removes one bug per eighth of the quarter', () => {
    expect(bugsLeft(0.01)).toBe(8);
    expect(bugsLeft(0.125)).toBe(7);
    expect(bugsLeft(0.5)).toBe(4);
    expect(bugsLeft(0.99)).toBe(1);
  });
  it('never goes up as time passes', () => {
    let prev = Infinity;
    for (let i = 0; i <= 100; i++) {
      const n = bugsLeft(i / 100);
      expect(n).toBeLessThanOrEqual(prev);
      prev = n;
    }
  });
  it('clamps odd input', () => {
    expect(bugsLeft(-1)).toBe(PLAQUE_BUGS);
    expect(bugsLeft(5)).toBe(0);
    expect(bugsLeft(NaN)).toBe(PLAQUE_BUGS);
  });
});
