export type Rarity = 'common' | 'rare';

export interface CreatureDef {
  id: string;
  name: string;
  description: string;
  /** Streak length that unlocks it. 0 means the very first brush. */
  unlockStreak: number;
  rarity: Rarity;
  /** A different name for each form, when the creature changes enough to earn one. */
  formNames?: readonly [string, string, string];
}

/** The creature's name at this form. */
export function creatureName(def: Pick<CreatureDef, 'name' | 'formNames'>, form: 1 | 2 | 3): string {
  return def.formNames?.[form - 1] ?? def.name;
}

/**
 * Starter set. All creatures are original and generic.
 * Order matches the milestone order in SPEC.md.
 */
export const CREATURES: readonly CreatureDef[] = [
  {
    id: 'chompy',
    name: 'Chompy',
    description: 'A bubbly little fish with a toothbrush tail and a big toothy grin.',
    unlockStreak: 0,
    rarity: 'common',
    formNames: ['Chompy', 'Chompfin', 'Chompadon'],
  },
  {
    id: 'sparkle-snail',
    name: 'Sparkle Snail',
    description: 'A snail whose shell glitters like clean teeth.',
    unlockStreak: 3,
    rarity: 'common',
    formNames: ['Sparkle Snail', 'Shimmershell', 'Glittercrest'],
  },
  {
    id: 'bubblebop',
    name: 'Bubblebop',
    description: 'A bouncy soap-bubble blob that giggles when popped.',
    unlockStreak: 7,
    rarity: 'common',
    formNames: ['Bubblebop', 'Popplebop', 'Bubblaroo'],
  },
  {
    id: 'minty-moth',
    name: 'Minty Moth',
    description: 'A pale green moth with leaf-shaped wings.',
    unlockStreak: 14,
    rarity: 'common',
    formNames: ['Minty Moth', 'Mintwing', 'Frostmint'],
  },
  {
    id: 'gleamfin',
    name: 'Gleamfin',
    description: 'A little fish with a shiny silver fin.',
    unlockStreak: 21,
    rarity: 'common',
    formNames: ['Gleamfin', 'Glintfin', 'Silverglide'],
  },
  {
    id: 'fuzzbeam',
    name: 'Fuzzbeam',
    description: 'A fluffy lamp-creature that lights up at bedtime.',
    unlockStreak: 30,
    rarity: 'rare',
    formNames: ['Fuzzbeam', 'Glowfuzz', 'Moonbeam'],
  },
  {
    id: 'twirlfox',
    name: 'Twirlfox',
    description: 'A fox with a spiral tail.',
    unlockStreak: 50,
    rarity: 'rare',
    formNames: ['Twirlfox', 'Swirltail', 'Tempestail'],
  },
  {
    id: 'pebblepup',
    name: 'Pebblepup',
    description: 'A smooth grey stone with puppy ears.',
    unlockStreak: 75,
    rarity: 'rare',
    formNames: ['Pebblepup', 'Cobblepup', 'Bouldog'],
  },
  {
    id: 'snorkle',
    name: 'Snorkle',
    description: 'A sleepy sea-horse with a snorkel for a nose.',
    unlockStreak: 100,
    rarity: 'rare',
    formNames: ['Snorkle', 'Snoozle', 'Deepsnorkel'],
  },
  {
    id: 'glimmerbug',
    name: 'Glimmerbug',
    description: 'A firefly beetle with a toothy smile.',
    unlockStreak: 150,
    rarity: 'rare',
    formNames: ['Glimmerbug', 'Glintbeetle', 'Lumiscarab'],
  },
  {
    id: 'wobblewhale',
    name: 'Wobblewhale',
    description: 'A tiny wobbly whale that sprays foam.',
    unlockStreak: 200,
    rarity: 'rare',
    formNames: ['Wobblewhale', 'Foamspout', 'Tidalwobble'],
  },
  {
    id: 'starnibble',
    name: 'Starnibble',
    description: 'A star-shaped critter that munches on sparkles.',
    unlockStreak: 365,
    rarity: 'rare',
    formNames: ['Starnibble', 'Starmunch', 'Cosmonibble'],
  },
];

/** Brushes (counted after unlock) needed to reach form 2 and form 3. */
export const FORM_THRESHOLDS: Record<Rarity, readonly [number, number]> = {
  common: [4, 12],
  rare: [8, 24],
};

export function formForXp(rarity: Rarity, xp: number): 1 | 2 | 3 {
  const [second, third] = FORM_THRESHOLDS[rarity];
  if (xp >= third) return 3;
  if (xp >= second) return 2;
  return 1;
}
