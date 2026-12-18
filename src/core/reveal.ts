import { creatureName, CREATURES } from './creatures';
import type { RewardEvent } from './rewards';

export interface Reveal {
  kind: 'unlock' | 'formUp';
  creatureId: string;
  name: string;
  form: 1 | 2 | 3;
  rare: boolean;
  /** How long the silhouette suspense lasts before the creature pops in. */
  suspenseMs: number;
  /** Skip is allowed once this much time has passed. */
  skipAfterMs: number;
  /** What the creature says. */
  cheer: string;
}

/** Longer, fancier suspense for new and rare friends; a short one for level-ups. */
export const SUSPENSE_MS = { unlock: 2000, rareUnlock: 3000, formUp: 900 } as const;
export const SKIP_AFTER_MS = 1000;

/** Turns reward events into the reveals to show, in order. New friends come before level-ups. */
export function revealsFor(events: RewardEvent[]): Reveal[] {
  const out: Reveal[] = [];
  for (const e of events) {
    if (e.type !== 'unlock' && e.type !== 'formUp') continue;
    const def = CREATURES.find((c) => c.id === e.creatureId);
    if (!def) continue;
    const rare = def.rarity !== 'common';
    const unlock = e.type === 'unlock';
    const form = unlock ? 1 : e.form;
    const name = creatureName(def, form);
    const before = creatureName(def, Math.max(1, form - 1) as 1 | 2 | 3);
    out.push({
      kind: e.type,
      creatureId: def.id,
      name,
      form,
      rare,
      suspenseMs: unlock ? (rare ? SUSPENSE_MS.rareUnlock : SUSPENSE_MS.unlock) : SUSPENSE_MS.formUp,
      skipAfterMs: SKIP_AFTER_MS,
      cheer: unlock ? `${name} joined your team!` : before !== name ? `${before} grew into ${name}!` : `${name} grew bigger!`,
    });
  }
  return out.sort((a, b) => (a.kind === b.kind ? 0 : a.kind === 'unlock' ? -1 : 1));
}
