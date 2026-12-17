/** Sounds and confetti for the creature reveal. Pure data, so it is easy to test; audio.ts plays it. */

export type Note = [freq: number, offset: number, length: number];

/** A drumroll of soft low taps that gets faster and rises a little, filling `ms` of suspense. */
export function drumrollNotes(ms: number): Note[] {
  const total = ms / 1000;
  const notes: Note[] = [];
  let t = 0;
  let gap = 0.16;
  while (t < total - 0.05) {
    notes.push([110 + (t / total) * 60, t, 0.07]);
    t += gap;
    gap = Math.max(0.05, gap * 0.93);
  }
  return notes;
}

/** The pop-in fanfare. Rare creatures get a longer, higher one. */
export function fanfareNotes(rare: boolean): Note[] {
  const base: Note[] = [[523.25, 0, 0.14], [659.25, 0.14, 0.14], [783.99, 0.28, 0.14], [1046.5, 0.42, 0.4]];
  if (!rare) return base;
  return [...base, [783.99, 0.85, 0.14], [1046.5, 0.99, 0.14], [1318.51, 1.13, 0.14], [1567.98, 1.27, 0.7]];
}

export interface ConfettiPiece {
  /** Horizontal start position, 0 to 100 (percent). */
  left: number;
  /** Seconds before it starts falling. */
  delay: number;
  /** Seconds to fall. */
  duration: number;
  /** Index into CONFETTI_COLORS. */
  color: number;
  /** Starting rotation in degrees. */
  rotate: number;
}

export const CONFETTI_COLORS = ['#ff7a6b', '#ffc83d', '#3ccf9a', '#4aa8ff', '#9b6bff'] as const;

/** A fixed, repeatable scatter of confetti: more for rare creatures. */
export function confettiPieces(rare: boolean): ConfettiPiece[] {
  const count = rare ? 48 : 24;
  return Array.from({ length: count }, (_, i) => ({
    left: (i * 37) % 100,
    delay: ((i * 13) % 10) / 20,
    duration: 1.6 + ((i * 7) % 8) / 8,
    color: i % CONFETTI_COLORS.length,
    rotate: (i * 53) % 360,
  }));
}
