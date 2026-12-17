/**
 * Original procedural music: a simple pentatonic tune over a bass line.
 * Pure functions so the tune is deterministic and testable; audio.ts plays it.
 */

// C major pentatonic across two octaves (Hz).
const SCALE = [261.63, 293.66, 329.63, 392.0, 440.0, 523.25, 587.33, 659.25, 783.99, 880.0];

// Scale indexes for a 16-step melody. -1 is a rest.
const MELODY = [0, 2, 4, 2, 5, 4, 2, -1, 3, 4, 5, 7, 5, 4, 2, 0];
// Bass roots (Hz) for each group of 4 steps.
const BASS = [130.81, 196.0, 220.0, 174.61];

export interface MusicStep {
  melody: number | null;
  bass: number | null;
}

export function musicStep(step: number): MusicStep {
  const i = ((step % 16) + 16) % 16;
  const idx = MELODY[i];
  return {
    melody: idx < 0 ? null : SCALE[idx],
    bass: i % 2 === 0 ? BASS[Math.floor(i / 4)] : null,
  };
}

/** Beats per minute for a quarter (0-3). It picks up speed as the brush goes on. */
export function tempoFor(quarter: number): number {
  const q = Math.min(3, Math.max(0, Math.floor(quarter)));
  return 104 + q * 8;
}

/** Seconds per eighth-note step at that tempo. */
export function stepSeconds(quarter: number): number {
  return 60 / tempoFor(quarter) / 2;
}
