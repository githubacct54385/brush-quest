import { describe, expect, it } from 'vitest';
import { buildInventory, decorationId, decorationIndex } from './inventory';
import { computeProgress, type BrushEntry } from './rewards';

const day = (date: string): BrushEntry[] => [
  { date, slot: 'morning' },
  { date, slot: 'evening' },
];

describe('inventory', () => {
  it('is empty before any brush', () => {
    const inv = buildInventory(computeProgress([], '2026-03-01'));
    expect(inv.friends).toEqual([]);
    expect(inv.stickers).toEqual([]);
    expect(inv.decorations).toEqual([]);
    expect(inv.totals).toEqual({ friends: 12, stickers: 64, decorations: 40 });
  });

  it('lists friends with their form names and what was earned', () => {
    const log = [...day('2026-03-01'), ...day('2026-03-02'), ...day('2026-03-03')];
    const inv = buildInventory(computeProgress(log, '2026-03-04'));
    expect(inv.friends.map((f) => f.name)).toEqual(['Chompfin', 'Sparkle Snail']);
    // A daily sticker and accessory per day, plus the first three stops on the track.
    expect(inv.stickers).toHaveLength(4);
    expect(inv.decorations).toHaveLength(4);
    expect(inv.decorations.map((d) => d.id)).toEqual(['decoration-0', 'decoration-1', 'decoration-2', 'decoration-3']);
  });

  it('adds bathroom stickers but caps at the pool size', () => {
    const p = computeProgress(day('2026-03-01'), '2026-03-01');
    expect(buildInventory(p, 2).stickers).toHaveLength(4);
    expect(buildInventory(p, 500).stickers).toHaveLength(64);
  });

  it('round-trips decoration ids', () => {
    expect(decorationIndex(decorationId(7))).toBe(7);
    expect(decorationIndex('decoration-')).toBeNull();
    expect(decorationIndex('sticker-1')).toBeNull();
    expect(decorationIndex('decoration-1; x')).toBeNull();
  });
});
