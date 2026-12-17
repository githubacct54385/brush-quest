/** Plaque bugs on the tooth at the start of each quarter. */
export const PLAQUE_BUGS = 8;

/**
 * How many plaque bugs are still on the tooth. All of them at the start of a
 * quarter, none at the end, vanishing one at a time as the countdown runs.
 * `progress` is 0 to 1 within the quarter.
 */
export function bugsLeft(progress: number, total: number = PLAQUE_BUGS): number {
  const p = Math.min(1, Math.max(0, Number.isFinite(progress) ? progress : 0));
  return Math.max(0, Math.min(total, Math.ceil(total * (1 - p))));
}

export type CreatureMove = 'spin' | 'wiggle' | 'victory' | null;

/**
 * A little move for the creature at key moments of a quarter: a spin as the quarter
 * starts, a wiggle at halfway, and a victory jump as it finishes. `progress` is 0 to 1.
 */
export function creatureMove(progress: number): CreatureMove {
  const p = Number.isFinite(progress) ? progress : 0;
  if (p < 0.12) return 'spin';
  if (p >= 0.46 && p < 0.58) return 'wiggle';
  if (p >= 0.88) return 'victory';
  return null;
}

/** Quarters 0 and 1 are the top of the mouth; 1 and 3 are the right side. */
export function quarterSide(quarter: number): { bottom: boolean; right: boolean } {
  const q = Math.min(3, Math.max(0, Math.floor(Number.isFinite(quarter) ? quarter : 0)));
  return { bottom: q >= 2, right: q === 1 || q === 3 };
}
