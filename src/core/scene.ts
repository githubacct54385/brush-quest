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
