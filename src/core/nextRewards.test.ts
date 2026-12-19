import { describe, expect, it } from 'vitest';
import { nextRewards } from './nextRewards';
import { computeProgress, type BrushEntry } from './rewards';

const day = (date: string): BrushEntry[] => [
  { date, slot: 'morning' },
  { date, slot: 'evening' },
];
const get = (goals: ReturnType<typeof nextRewards>, id: string) => goals.find((g) => g.id === id);

describe('nextRewards', () => {
  it('starts with the first friend before any brush', () => {
    const goals = nextRewards(computeProgress([], '2026-03-01'), 0);
    expect(get(goals, 'friend')?.hint).toMatch(/first friend/);
    expect(get(goals, 'grow')).toBeUndefined();
    expect(get(goals, 'chest')).toBeUndefined();
    expect(get(goals, 'sticker')?.done).toBe(0);
  });

  it('counts days towards the next friend', () => {
    const log = [...day('2026-03-01'), ...day('2026-03-02')];
    const goals = nextRewards(computeProgress(log, '2026-03-03'), 0);
    const f = get(goals, 'friend')!;
    expect([f.done, f.total]).toEqual([2, 3]);
    expect(f.hint).toBe('1 more day of full brushing.');
    expect(f.creatureId).toBe('sparkle-snail');
  });

  it("tracks today's sticker and accessory", () => {
    const p = computeProgress([{ date: '2026-03-01', slot: 'morning' }], '2026-03-01');
    expect(get(nextRewards(p, 1), 'sticker')?.done).toBe(1);
    const a = get(nextRewards(p, 1), 'accessory')!;
    expect([a.done, a.total]).toEqual([1, 2]);
    expect(a.hint).toBe('Brush once more today to earn an accessory.');
    expect(get(nextRewards(p, 2), 'accessory')?.hint).toMatch(/earned/);
    expect(get(nextRewards(p, 9), 'accessory')?.done).toBe(2);
  });

  it('shows the friend closest to growing up', () => {
    // Chompy has 3 brushes (needs 4 for form 2).
    const log = [...day('2026-03-01'), { date: '2026-03-02', slot: 'morning' as const }];
    const g = get(nextRewards(computeProgress(log, '2026-03-02'), 1), 'grow')!;
    expect(g.creatureId).toBe('chompy');
    expect([g.done, g.total]).toEqual([3, 4]);
    expect(g.hint).toBe('1 more brush to grow up.');
  });

  it('skips friends that are fully grown', () => {
    const log = Array.from({ length: 6 }, (_, i) => day(`2026-03-0${i + 1}`)).flat();
    const goals = nextRewards(computeProgress(log, '2026-03-07'), 0);
    const g = get(goals, 'grow');
    expect(g?.creatureId).not.toBe('chompy');
  });
});
