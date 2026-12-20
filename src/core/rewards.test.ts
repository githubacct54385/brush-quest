import { describe, expect, it } from 'vitest';
import { addDays, daysBetween } from './dates';
import { computeProgress as computeWith, type BrushEntry } from './rewards';
import { formForXp } from './creatures';

/** These tests cover the older streak-milestone unlocks, so they turn that rule on. */
const computeProgress = (l: readonly BrushEntry[], today: string) => computeWith(l, today, { streakUnlocksUntil: 'always' });

const START = '2026-01-01';
const dayN = (n: number) => addDays(START, n - 1);

/** Both brushes on days 1..days, except the day numbers in `skip` (no brushes) or `half` (morning only). */
function log(days: number, opts: { skip?: number[]; half?: number[] } = {}): BrushEntry[] {
  const out: BrushEntry[] = [];
  for (let n = 1; n <= days; n++) {
    if (opts.skip?.includes(n)) continue;
    out.push({ date: dayN(n), slot: 'morning' });
    if (!opts.half?.includes(n)) out.push({ date: dayN(n), slot: 'evening' });
  }
  return out;
}

const state = (days: number) => computeProgress(log(days), dayN(days));
const form = (p: ReturnType<typeof computeProgress>, id: string) => p.creatures.find((c) => c.id === id)?.form;
const has = (p: ReturnType<typeof computeProgress>, id: string) => p.creatures.some((c) => c.id === id);

describe('dates', () => {
  it('adds days across month ends', () => {
    expect(addDays('2026-01-31', 1)).toBe('2026-02-01');
    expect(daysBetween('2026-01-01', '2026-01-08')).toBe(7);
  });
});

describe('forms', () => {
  it('uses different thresholds for rare creatures', () => {
    expect(formForXp('common', 3)).toBe(1);
    expect(formForXp('common', 4)).toBe(2);
    expect(formForXp('common', 12)).toBe(3);
    expect(formForXp('rare', 7)).toBe(1);
    expect(formForXp('rare', 8)).toBe(2);
    expect(formForXp('rare', 24)).toBe(3);
  });
});

describe('first brush', () => {
  it('empty log has nothing', () => {
    const p = computeProgress([], '2026-01-01');
    expect(p.creatures).toEqual([]);
    expect(p.next?.creature.id).toBe('chompy');
  });

  it('the very first brush unlocks the starter creature', () => {
    const p = computeProgress([{ date: START, slot: 'morning' }], START);
    expect(p.creatures.map((c) => c.id)).toEqual(['chompy']);
    expect(p.totalBrushes).toBe(1);
    // The daily sticker, plus the sticker at the first stop on the track.
    expect(p.stickers).toBe(2);
    expect(p.accessories).toBe(0);
  });

  it('counts duplicate entries once', () => {
    const e: BrushEntry = { date: START, slot: 'morning' };
    expect(computeProgress([e, e], START).totalBrushes).toBe(1);
  });

  it('counts at most two brushes (one per slot) per day', () => {
    const many: BrushEntry[] = Array.from({ length: 6 }, (_, i) => ({ date: START, slot: i % 2 ? 'evening' : 'morning' }));
    expect(computeProgress(many, START).totalBrushes).toBe(2);
    const once = computeProgress(log(1), START);
    expect(computeProgress([...log(1), ...log(1)], START)).toEqual(once);
  });
});

describe('perfect streak progression table (SPEC.md)', () => {
  it('day 1: Chompy F1', () => {
    const p = state(1);
    expect(form(p, 'chompy')).toBe(1);
    expect(p.creatures).toHaveLength(1);
  });
  it('day 2: Chompy F2 on the 4th brush', () => {
    expect(form(state(2), 'chompy')).toBe(2);
  });
  it('day 3: streak 3 unlocks Sparkle Snail', () => {
    const p = state(3);
    expect(has(p, 'sparkle-snail')).toBe(true);
    expect(form(p, 'sparkle-snail')).toBe(1);
  });
  it('day 5: Snail F2', () => {
    expect(form(state(5), 'sparkle-snail')).toBe(2);
    expect(form(state(4), 'sparkle-snail')).toBe(1);
  });
  it('day 6: Chompy F3', () => {
    expect(form(state(6), 'chompy')).toBe(3);
    expect(form(state(5), 'chompy')).toBe(2);
  });
  it('day 7: Bubblebop unlocks with a week chest', () => {
    const p = state(7);
    expect(has(p, 'bubblebop')).toBe(true);
    expect(p.weekChests).toBe(1);
    // 7 daily stickers + 3 chest stickers + 3 track stops. 7 daily accessories + 2 track stops.
    expect(p.stickers).toBe(13);
    expect(p.accessories).toBe(9);
  });
  it('day 10: Chompy and Snail F3, Bubblebop F2', () => {
    const p = state(10);
    expect(form(p, 'chompy')).toBe(3);
    expect(form(p, 'sparkle-snail')).toBe(3);
    expect(form(p, 'bubblebop')).toBe(2);
  });
  it('day 14: Minty Moth unlocks, Bubblebop F3', () => {
    const p = state(14);
    expect(has(p, 'minty-moth')).toBe(true);
    expect(form(p, 'bubblebop')).toBe(3);
  });
  it('day 21: Gleamfin unlocks, Moth F3', () => {
    const p = state(21);
    expect(has(p, 'gleamfin')).toBe(true);
    expect(form(p, 'minty-moth')).toBe(3);
  });
  it('day 30: Fuzzbeam (rare) unlocks, Gleamfin F3', () => {
    const p = state(30);
    expect(has(p, 'fuzzbeam')).toBe(true);
    expect(form(p, 'gleamfin')).toBe(3);
  });
  it('day 50: Twirlfox (rare) unlocks, Fuzzbeam F3, six others F3', () => {
    const p = state(50);
    expect(has(p, 'twirlfox')).toBe(true);
    expect(form(p, 'twirlfox')).toBe(1);
    expect(form(p, 'fuzzbeam')).toBe(3);
    expect(p.creatures.filter((c) => c.form === 3)).toHaveLength(6);
    expect(p.creatures).toHaveLength(7);
    expect(p.totalBrushes).toBe(100);
    expect(p.streak).toBe(50);
    expect(p.next?.creature.id).toBe('pebblepup');
    expect(p.next?.daysNeeded).toBe(26);
  });
  it('reports form-ups and unlocks as events', () => {
    const p = state(3);
    expect(p.events).toContainEqual({ type: 'unlock', date: dayN(1), creatureId: 'chompy' });
    expect(p.events).toContainEqual({ type: 'formUp', date: dayN(2), creatureId: 'chompy', form: 2 });
    expect(p.events).toContainEqual({ type: 'unlock', date: dayN(3), creatureId: 'sparkle-snail' });
  });
});

describe('gentle misses', () => {
  it('today is never a miss until it ends', () => {
    const p = computeProgress(log(3, { half: [3] }), dayN(3));
    expect(p.streak).toBe(2);
    expect(p.events.some((e) => e.type === 'graceUsed')).toBe(false);
  });

  it('a single missed day uses the grace day and keeps the streak', () => {
    const p = computeProgress(log(8, { skip: [4] }), dayN(8));
    // days 1-3 and 5-8 are full: 7 full days, miss absorbed by grace
    expect(p.streak).toBe(7);
    expect(p.events).toContainEqual({ type: 'graceUsed', date: dayN(4) });
  });

  it('a partial day counts as a miss, not as streak progress', () => {
    const p = computeProgress(log(5, { half: [4] }), dayN(5));
    expect(p.streak).toBe(4);
  });

  it('a second miss within a week drops the streak by 3, not to zero', () => {
    const p = computeProgress(log(10, { skip: [5, 7] }), dayN(10));
    // days 1-4 full (4), day 5 grace, day 6 full (5), day 7 miss: 5-3=2, days 8-10 full: 5
    expect(p.streak).toBe(5);
    expect(p.events).toContainEqual({ type: 'streakDrop', date: dayN(7), from: 5, to: 2 });
  });

  it('the grace day comes back after a week', () => {
    const p = computeProgress(log(14, { skip: [4, 11] }), dayN(14));
    expect(p.events.filter((e) => e.type === 'graceUsed')).toHaveLength(2);
    expect(p.events.some((e) => e.type === 'streakDrop')).toBe(false);
    expect(p.streak).toBe(12);
  });

  it('the streak never goes below zero', () => {
    const p = computeProgress(log(3), dayN(12));
    expect(p.streak).toBe(0);
  });

  it('misses never remove creatures, forms, stickers or accessories', () => {
    const before = computeProgress(log(10), dayN(10));
    const after = computeProgress(log(10), dayN(40));
    expect(after.creatures.map((c) => c.id)).toEqual(before.creatures.map((c) => c.id));
    expect(after.creatures.map((c) => c.form)).toEqual(before.creatures.map((c) => c.form));
    expect(after.stickers).toBe(before.stickers);
    expect(after.accessories).toBe(before.accessories);
    expect(after.bestStreak).toBe(10);
    expect(after.streak).toBeLessThan(before.streak);
  });

  it('a milestone reached once stays unlocked after the streak drops', () => {
    const entries = [...log(7), ...log(40).filter((e) => e.date >= dayN(30))];
    const p = computeProgress(entries, dayN(40));
    expect(has(p, 'bubblebop')).toBe(true);
  });

  it('ignores entries dated after today', () => {
    const p = computeProgress([{ date: dayN(5), slot: 'morning' }], dayN(1));
    expect(p.totalBrushes).toBe(0);
  });
});

describe('the rewards track', () => {
  const oneBrushDays = (n: number): BrushEntry[] => Array.from({ length: n }, (_, i) => ({ date: dayN(i + 1), slot: 'morning' as const }));

  it('brings Sparkle Snail on day 3 even with one brush a day and no streak rule', () => {
    const p = computeWith(oneBrushDays(3), dayN(3));
    expect(p.creatures.map((c) => c.id)).toEqual(['chompy', 'sparkle-snail']);
    expect(p.events).toContainEqual({ type: 'unlock', date: dayN(3), creatureId: 'sparkle-snail' });
  });
  it('a missed day never delays or costs a friend, it only waits for the next brush', () => {
    const log = [...oneBrushDays(2), { date: dayN(6), slot: 'morning' as const }];
    expect(computeWith(log, dayN(6)).creatures.map((c) => c.id)).toEqual(['chompy', 'sparkle-snail']);
  });
  it('gives a sticker or accessory at small stops and records each stop as an event', () => {
    const p = computeWith(oneBrushDays(2), dayN(2));
    expect(p.events.filter((e) => e.type === 'trackStop').map((e) => (e.type === 'trackStop' ? [e.step, e.kind] : []))).toEqual([
      [1, 'sticker'],
      [2, 'accessory'],
    ]);
    expect(p.accessories).toBe(1);
  });
  it('announces a rank-up when the brush count crosses a threshold', () => {
    const p = computeWith(oneBrushDays(10), dayN(10));
    expect(p.events).toContainEqual({ type: 'rankUp', date: dayN(10), rankId: 'bubble-scrubber', rankName: 'Bubble Scrubber' });
  });
  it('keeps streak-unlocked friends he already earned (grandfathering) and then follows the track', () => {
    const p = computeWith(log(14), dayN(14), { streakUnlocksUntil: dayN(7) });
    expect(has(p, 'bubblebop')).toBe(true);
    expect(has(p, 'minty-moth')).toBe(false);
  });
  it('reports days to the next friend from the track', () => {
    const p = computeWith(oneBrushDays(1), dayN(1));
    expect(p.next).toMatchObject({ daysNeeded: 2, chapterDays: 3 });
    expect(p.next?.creature.id).toBe('sparkle-snail');
  });
});
