import { describe, expect, it } from 'vitest';
import { CREATURES } from '../core/creatures';
import { ART_IDS } from './CreatureArt';

describe('creature art', () => {
  it('has art for every creature and no extras', () => {
    expect([...ART_IDS].sort()).toEqual(CREATURES.map((c) => c.id).sort());
  });
  it('uses original names, none from other franchises', () => {
    const banned = /pikachu|charmander|bulbasaur|squirtle|eevee|creeper|steve|lego|minecraft|pokemon/i;
    for (const c of CREATURES) expect(`${c.name} ${c.description}`).not.toMatch(banned);
  });
});
