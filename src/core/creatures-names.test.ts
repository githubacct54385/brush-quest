import { describe, expect, it } from 'vitest';
import { CREATURES, creatureName } from './creatures';
import { revealsFor } from './reveal';

describe('creature names per form', () => {
  const chompy = CREATURES.find((c) => c.id === 'chompy')!;

  it('gives Chompy a new name at each form', () => {
    expect([1, 2, 3].map((f) => creatureName(chompy, f as 1 | 2 | 3))).toEqual(['Chompy', 'Chompfin', 'Chompadon']);
  });

  it('gives every friend three different names, starting with its own', () => {
    for (const c of CREATURES) {
      expect(c.formNames?.[0]).toBe(c.name);
      expect(new Set(c.formNames).size).toBe(3);
    }
    const all = CREATURES.flatMap((c) => c.formNames ?? []);
    expect(new Set(all).size).toBe(all.length);
  });

  it('falls back to the plain name without form names', () => {
    expect(creatureName({ name: 'Plain' }, 3)).toBe('Plain');
  });

  it('announces the new name when Chompy grows', () => {
    const [r] = revealsFor([{ type: 'formUp', creatureId: 'chompy', form: 2 } as never]);
    expect(r).toMatchObject({ name: 'Chompfin', cheer: 'Chompy grew into Chompfin!' });
  });
});
