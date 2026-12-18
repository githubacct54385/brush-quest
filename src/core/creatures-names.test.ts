import { describe, expect, it } from 'vitest';
import { CREATURES, creatureName } from './creatures';
import { revealsFor } from './reveal';

describe('creature names per form', () => {
  const chompy = CREATURES.find((c) => c.id === 'chompy')!;

  it('gives Chompy a new name at each form', () => {
    expect([1, 2, 3].map((f) => creatureName(chompy, f as 1 | 2 | 3))).toEqual(['Chompy', 'Chompfin', 'Chompadon']);
  });

  it('keeps one name for creatures without form names', () => {
    const snail = CREATURES.find((c) => c.id === 'sparkle-snail')!;
    expect(creatureName(snail, 3)).toBe(snail.name);
  });

  it('announces the new name when Chompy grows', () => {
    const [r] = revealsFor([{ type: 'formUp', creatureId: 'chompy', form: 2 } as never]);
    expect(r).toMatchObject({ name: 'Chompfin', cheer: 'Chompy grew into Chompfin!' });
  });
});
