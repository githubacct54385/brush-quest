import { describe, expect, it } from 'vitest';
import { CREATURES } from '../core/creatures';
import { FRIEND_CHAPTER_COUNT, chapterAt, lastDesignedStep } from '../core/track';
import { chaptersToShow } from './TrackStrip';

describe('whole track view', () => {
  it('the last designed step is where the final friend arrives', () => {
    expect(FRIEND_CHAPTER_COUNT).toBe(CREATURES.length - 1);
    expect(lastDesignedStep()).toBe(136);
    const last = chapterAt(FRIEND_CHAPTER_COUNT - 1);
    expect(last.stops.at(-1)).toMatchObject({ kind: 'friend', step: 136 });
    expect(chapterAt(FRIEND_CHAPTER_COUNT).stops.at(-1)?.kind).toBe('pack');
  });
  it('always draws every designed chapter plus one pack chapter, and stays ahead of him', () => {
    expect(chaptersToShow(0)).toBe(FRIEND_CHAPTER_COUNT + 1);
    expect(chaptersToShow(5)).toBe(FRIEND_CHAPTER_COUNT + 1);
    expect(chaptersToShow(20)).toBe(23);
  });
});
