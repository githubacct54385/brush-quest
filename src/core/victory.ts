import { fanfareNotes, type Note } from './revealfx';
import type { KeyValueStore } from '../settings';

export type VictoryId = 'classic' | 'sparkle' | 'brass' | 'shimmer' | 'pop';

export interface VictoryStyle {
  id: VictoryId;
  name: string;
  /** Plain-words description for the grown-up. */
  about: string;
  wave: OscillatorType;
  notes: (rare: boolean) => Note[];
}

const N = { C5: 523.25, E5: 659.25, G5: 783.99, A5: 880, C6: 1046.5, E6: 1318.51, G6: 1567.98, C7: 2093 };

/** Rare creatures repeat the idea once, higher and longer. */
function rareTail(base: Note[], rare: boolean, shift: number, extra: Note[]): Note[] {
  if (!rare) return base;
  return [...base, ...extra.map(([f, o, l]): Note => [f, o + shift, l])];
}

export const VICTORY_STYLES: VictoryStyle[] = [
  {
    id: 'classic',
    name: 'Classic',
    about: 'Four bright notes climbing up. What plays today.',
    wave: 'sine',
    notes: fanfareNotes,
  },
  {
    id: 'sparkle',
    name: 'Sparkle run',
    about: 'A fast, twinkly run of notes rising to the top, like a magic wand.',
    wave: 'triangle',
    notes: (rare) => {
      const run = [N.C5, N.E5, N.G5, N.C6, N.E6, N.G6, N.C7];
      const base: Note[] = run.map((f, i) => [f, i * 0.07, 0.12]);
      base.push([N.C7, 0.55, 0.6]);
      return rareTail(base, rare, 0.8, base.slice(2).map(([f, o, l]): Note => [f * 1.125, o - 0.14, l]));
    },
  },
  {
    id: 'brass',
    name: 'Hero fanfare',
    about: 'Bold, buzzy horn-like notes: da da da DAAA. Feels like winning a trophy.',
    wave: 'sawtooth',
    notes: (rare) => {
      const base: Note[] = [
        [N.G5 / 2, 0, 0.12],
        [N.G5 / 2, 0.16, 0.12],
        [N.G5 / 2, 0.32, 0.12],
        [N.C5, 0.48, 0.5],
        [N.E5, 0.48, 0.5],
        [N.G5, 0.48, 0.5],
      ];
      return rareTail(base, rare, 0.7, [
        [N.A5 / 2, 0.0, 0.2],
        [N.C6, 0.25, 0.8],
        [N.E6, 0.25, 0.8],
        [N.G5, 0.25, 0.8],
      ]);
    },
  },
  {
    id: 'shimmer',
    name: 'Chime shimmer',
    about: 'Soft bell-like chimes that ring together and fade, calm and magical.',
    wave: 'sine',
    notes: (rare) => {
      const base: Note[] = [
        [N.C6, 0, 0.9],
        [N.G6, 0.1, 0.9],
        [N.E6, 0.2, 0.9],
        [N.C7, 0.3, 1.1],
        [N.C5, 0, 0.9],
      ];
      return rareTail(base, rare, 0.6, [
        [N.A5 * 2, 0, 1.0],
        [N.E6, 0.12, 1.0],
        [N.C7, 0.24, 1.2],
        [N.G6, 0.36, 1.2],
      ]);
    },
  },
  {
    id: 'pop',
    name: 'Pop and whoosh',
    about: 'A quick whoosh upward, then a cheerful pop-pop at the top.',
    wave: 'square',
    notes: (rare) => {
      const whoosh: Note[] = Array.from({ length: 10 }, (_, i): Note => [300 + i * 120, i * 0.03, 0.05]);
      const base: Note[] = [...whoosh, [N.C6, 0.34, 0.09], [N.G6, 0.46, 0.2]];
      return rareTail(base, rare, 0.5, [
        [N.E6, 0, 0.09],
        [N.G6, 0.12, 0.09],
        [N.C7, 0.24, 0.35],
      ]);
    },
  },
];

export const VICTORY_KEY = 'brush-quest:victory';
export const DEFAULT_VICTORY: VictoryId = 'classic';

export function victoryStyle(id: VictoryId): VictoryStyle {
  return VICTORY_STYLES.find((s) => s.id === id) ?? VICTORY_STYLES[0]!;
}

export function loadVictory(store: KeyValueStore = localStorage): VictoryId {
  try {
    const v = store.getItem(VICTORY_KEY);
    return VICTORY_STYLES.some((s) => s.id === v) ? (v as VictoryId) : DEFAULT_VICTORY;
  } catch {
    return DEFAULT_VICTORY;
  }
}

export function saveVictory(id: VictoryId, store: KeyValueStore = localStorage): void {
  try {
    store.setItem(VICTORY_KEY, id);
  } catch {
    // The choice just is not remembered.
  }
}
