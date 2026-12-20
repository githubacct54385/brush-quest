import { describe, expect, it } from 'vitest';
import { BUDDY_KEY, loadBuddy, pickBuddy, saveBuddy } from './buddy';

const mem = () => {
  const m = new Map<string, string>();
  return { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => void m.set(k, v), removeItem: (k: string) => void m.delete(k) };
};
const owned = [{ id: 'chompy' }, { id: 'sparkle-snail' }, { id: 'bubblebop' }];

describe('brushing buddy', () => {
  it('uses the newest friend unless one is chosen', () => {
    expect(pickBuddy(owned, null)?.id).toBe('bubblebop');
    expect(pickBuddy(owned, 'chompy')?.id).toBe('chompy');
  });
  it('falls back to the newest if the chosen friend is not owned', () => {
    expect(pickBuddy(owned, 'twirlfox')?.id).toBe('bubblebop');
    expect(pickBuddy([], 'chompy')).toBeUndefined();
  });
  it('round-trips, clears, and rejects bad data', () => {
    const s = mem();
    saveBuddy('chompy', s);
    expect(loadBuddy(s)).toBe('chompy');
    saveBuddy(null, s);
    expect(loadBuddy(s)).toBeNull();
    s.setItem(BUDDY_KEY, '<script>');
    expect(loadBuddy(s)).toBeNull();
  });
});
