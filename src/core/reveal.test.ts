import { describe, expect, it } from 'vitest';
import { revealsFor, SUSPENSE_MS } from './reveal';

describe('revealsFor', () => {
  it('ignores events that are not creature reveals', () => {
    expect(revealsFor([{ type: 'weekChest', date: '2026-01-07', streak: 7 }, { type: 'graceUsed', date: '2026-01-08' }])).toEqual([]);
  });
  it('shows a longer reveal for a new friend than for a level-up', () => {
    const [a, b] = revealsFor([
      { type: 'formUp', date: '2026-01-04', creatureId: 'chompy', form: 2 },
      { type: 'unlock', date: '2026-01-04', creatureId: 'sparkle-snail' },
    ]);
    expect(a?.kind).toBe('unlock');
    expect(a?.suspenseMs).toBe(SUSPENSE_MS.unlock);
    expect(b?.kind).toBe('formUp');
    expect(b?.suspenseMs).toBe(SUSPENSE_MS.formUp);
    expect(b?.form).toBe(2);
  });
  it('makes rare unlocks fancier', () => {
    const rare = revealsFor([{ type: 'unlock', date: '2026-01-30', creatureId: 'glimmerbug' }]);
    const def = rare[0];
    expect(def?.rare ? def.suspenseMs : 0).toBeGreaterThanOrEqual(SUSPENSE_MS.unlock);
  });
});
