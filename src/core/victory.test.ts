import { describe, expect, it } from 'vitest';
import { DEFAULT_VICTORY, loadVictory, saveVictory, VICTORY_STYLES, victoryStyle } from './victory';

const mem = () => {
  const m = new Map<string, string>();
  return { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => void m.set(k, v) };
};

describe('victory sounds', () => {
  it('has distinct, valid notes for every style, longer when rare', () => {
    for (const s of VICTORY_STYLES) {
      const a = s.notes(false);
      const b = s.notes(true);
      expect(a.length).toBeGreaterThan(2);
      expect(b.length).toBeGreaterThan(a.length);
      for (const [f, o, l] of [...a, ...b]) {
        expect(f).toBeGreaterThan(50);
        expect(o).toBeGreaterThanOrEqual(0);
        expect(l).toBeGreaterThan(0);
      }
    }
    expect(new Set(VICTORY_STYLES.map((s) => s.id)).size).toBe(VICTORY_STYLES.length);
  });
  it('saves and loads the choice, falling back to the default', () => {
    const store = mem();
    expect(loadVictory(store)).toBe(DEFAULT_VICTORY);
    saveVictory('brass', store);
    expect(loadVictory(store)).toBe('brass');
    store.setItem('brush-quest:victory', 'nonsense');
    expect(loadVictory(store)).toBe(DEFAULT_VICTORY);
    expect(victoryStyle('shimmer').id).toBe('shimmer');
  });
});
