import { describe, expect, it } from 'vitest';
import { encouragement } from './encouragement';

describe('encouragement', () => {
  it('has a kind message for every cue', () => {
    expect(encouragement({ type: 'start' })).toBeTruthy();
    expect(encouragement({ type: 'halfway' })).toBeTruthy();
    expect(encouragement({ type: 'lastFive', quarter: 0 })).toBeTruthy();
    expect(encouragement({ type: 'done' })).toBeTruthy();
    for (const quarter of [1, 2, 3]) expect(encouragement({ type: 'quarterChange', quarter })).toBeTruthy();
  });
  it('never scolds', () => {
    const cues = [{ type: 'start' }, { type: 'halfway' }, { type: 'done' }, { type: 'lastFive', quarter: 1 }, { type: 'quarterChange', quarter: 2 }] as const;
    for (const c of cues) expect(encouragement(c)).not.toMatch(/bad|wrong|no!|slow|lazy/i);
  });
});
