import { describe, expect, it } from 'vitest';
import { describeEvent } from './ResultScreen';

describe('track events on the result screen', () => {
  it('names track prizes and rank-ups in plain words', () => {
    expect(describeEvent({ type: 'trackStop', date: '2026-01-02', step: 2, kind: 'accessory', chapter: 'Tide Pool', big: false })).toBe('Track prize: an accessory!');
    expect(describeEvent({ type: 'trackStop', date: '2026-01-03', step: 3, kind: 'friend', chapter: 'Tide Pool', big: true })).toBe('Tide Pool done!');
    expect(describeEvent({ type: 'rankUp', date: '2026-01-10', rankId: 'bubble-scrubber', rankName: 'Bubble Scrubber' })).toBe('New rank: Bubble Scrubber!');
  });
});
