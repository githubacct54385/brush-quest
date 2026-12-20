import { describe, expect, it } from 'vitest';
import { CHAPTER_LENGTHS, LONG_CHAPTER_DAYS, RANKS, chapterAt, chapterOfStep, rankFor, trackState } from './track';
import { CREATURES } from './creatures';
import type { BrushEntry } from './rewards';

const day = (n: number, slots: ('morning' | 'evening')[] = ['morning']): BrushEntry[] =>
  slots.map((slot) => ({ date: `2026-01-${String(n).padStart(2, '0')}`, slot }));

describe('chapters', () => {
  it('starts short for a hook and stretches out', () => {
    expect(CHAPTER_LENGTHS.slice(0, 3)).toEqual([3, 7, 10]);
    expect(chapterAt(0).length).toBe(3);
    expect(chapterAt(20).length).toBe(LONG_CHAPTER_DAYS);
  });
  it('lays chapters end to end with no gaps', () => {
    for (let i = 0; i < 30; i++) expect(chapterAt(i + 1).startStep).toBe(chapterAt(i).endStep + 1);
    expect(chapterAt(0).startStep).toBe(1);
  });
  it('ends each chapter with a friend, in the order the friends are listed, then packs forever', () => {
    CREATURES.slice(1).forEach((c, i) => {
      const big = chapterAt(i).stops.find((s) => s.big);
      expect(big).toMatchObject({ kind: 'friend', creatureId: c.id, step: chapterAt(i).endStep });
    });
    expect(chapterAt(CREATURES.length - 1).stops.find((s) => s.big)?.kind).toBe('pack');
    expect(chapterAt(50).stops.find((s) => s.big)?.kind).toBe('pack');
  });
  it('has something on every day of chapter 1 and spreads stops out later', () => {
    expect(chapterAt(0).stops.map((s) => s.step)).toEqual([1, 2, 3]);
    const late = chapterAt(6).stops.filter((s) => !s.big).map((s) => s.step);
    for (let i = 1; i < late.length; i++) expect((late[i] as number) - (late[i - 1] as number)).toBeGreaterThanOrEqual(2);
  });
  it('alternates stickers and accessories across chapters', () => {
    const kinds = [0, 1, 2, 3].flatMap((i) => chapterAt(i).stops.filter((s) => !s.big).map((s) => s.kind));
    kinds.forEach((k, i) => expect(k).toBe(i % 2 === 0 ? 'sticker' : 'accessory'));
  });
  it('finds the chapter for a step', () => {
    expect(chapterOfStep(1).index).toBe(0);
    expect(chapterOfStep(3).index).toBe(0);
    expect(chapterOfStep(4).index).toBe(1);
    expect(chapterOfStep(10).index).toBe(1);
    expect(chapterOfStep(11).index).toBe(2);
  });
});

describe('trackState', () => {
  it('starts at step 0 with nothing brushed', () => {
    const t = trackState([]);
    expect(t.steps).toBe(0);
    expect(t.nextStop.step).toBe(1);
    expect(t.rank.rank.name).toBe('Plaque Rookie');
  });
  it('moves one step per day, however many brushes that day has', () => {
    expect(trackState([...day(1, ['morning', 'evening']), ...day(2)]).steps).toBe(2);
  });
  it('is not hurt by missed days', () => {
    expect(trackState([...day(1), ...day(5), ...day(9)]).steps).toBe(3);
  });
  it('moves back when days are deleted (it is only the log)', () => {
    expect(trackState(day(1)).steps).toBe(1);
  });
  it('reports the next stop and the chapter end', () => {
    const t = trackState([...day(1), ...day(2)]);
    expect(t.daysToNextStop).toBe(1);
    expect(t.daysToNextBig).toBe(1);
    const done = trackState([...day(1), ...day(2), ...day(3)]);
    expect(done.chapter.index).toBe(1);
    expect(done.dayInChapter).toBe(0);
  });
  it('counts both brushes towards rank, so twice a day ranks up faster', () => {
    const once = trackState(Array.from({ length: 10 }, (_, i) => day(i + 1)).flat());
    expect(once.rank.rank.name).toBe('Bubble Scrubber');
    const twice = trackState(Array.from({ length: 5 }, (_, i) => day(i + 1, ['morning', 'evening'])).flat());
    expect(twice.rank.rank.name).toBe('Bubble Scrubber');
    expect(twice.steps).toBe(5);
  });
});

describe('ranks', () => {
  it('never go backwards and end at Cavity Crusher', () => {
    for (let i = 1; i < RANKS.length; i++) expect((RANKS[i] as { brushes: number }).brushes).toBeGreaterThan((RANKS[i - 1] as { brushes: number }).brushes);
    expect(rankFor(10000).rank.name).toBe('Cavity Crusher');
    expect(rankFor(10000).next).toBeNull();
  });
  it('says how far the next rank is', () => {
    expect(rankFor(7)).toMatchObject({ brushesToNext: 3 });
  });
});
