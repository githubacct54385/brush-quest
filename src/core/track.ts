import { CREATURES } from './creatures';
import type { BrushEntry } from './rewards';

/**
 * The rewards track: one long path with no resets. He moves one step for every day he brushes at
 * least once. Missing a day never moves him back. Everything is worked out from the brush log.
 */

/** Days in each chapter, in order. Early chapters are short for a quick hook, then they stretch out. */
export const CHAPTER_LENGTHS = [3, 7, 10, 12, 14, 15] as const;
/** Every chapter after the table above is this long, forever. */
export const LONG_CHAPTER_DAYS = 15;

/** Chapter themes, in order. After these, chapters are called "Deep Dive 1", "Deep Dive 2" and so on. */
export const CHAPTER_THEMES = [
  'Tide Pool',
  'Sunken Ship',
  'Kelp Forest',
  'Coral Castle',
  'Glow Cave',
  'Moonlit Bay',
  'Pearl Reef',
  'Whale Song',
  'Treasure Trench',
  'Starlight Deep',
  'Cosmic Current',
] as const;

export type StopKind = 'sticker' | 'accessory' | 'friend' | 'pack';

export interface Stop {
  /** The step (day number on the track) that earns it. */
  step: number;
  kind: StopKind;
  /** Big stops end a chapter. */
  big: boolean;
  /** For a friend stop, which friend. */
  creatureId?: string;
}

export interface Chapter {
  /** 0-based. */
  index: number;
  name: string;
  /** First and last step in the chapter. */
  startStep: number;
  endStep: number;
  length: number;
  stops: Stop[];
}

export const chapterLength = (index: number): number => CHAPTER_LENGTHS[index] ?? LONG_CHAPTER_DAYS;

/** Days between small stops in a chapter: every day, then every day or two, then every 2 to 3 days. */
function gaps(index: number): number[] {
  if (index === 0) return [1];
  if (index === 1) return [1, 2];
  if (index === 2) return [2];
  return [2, 3];
}

/** The friends that chapters end with, in order (Chompy joins on the first brush, so he is not one). */
const CHAPTER_FRIENDS = CREATURES.slice(1);

/** Number of chapters that end with a hand-made friend. After these, chapters end with a generic pack. */
export const FRIEND_CHAPTER_COUNT = CHAPTER_FRIENDS.length;

/** The last step of the final friend chapter: the end of the designed content. */
export function lastDesignedStep(): number {
  return chapterAt(FRIEND_CHAPTER_COUNT - 1).endStep;
}

/** Chapter `index` (0-based) with every stop in it. Pure and cheap, so it can be asked for any chapter. */
export function chapterAt(index: number): Chapter {
  let startStep = 1;
  for (let i = 0; i < index; i++) startStep += chapterLength(i);
  const length = chapterLength(index);
  const endStep = startStep + length - 1;
  const name = CHAPTER_THEMES[index] ?? `Deep Dive ${index - CHAPTER_THEMES.length + 1}`;
  const stops: Stop[] = [];
  // Small stops alternate sticker and accessory, counted across chapters so the mix stays even.
  let smallBefore = 0;
  for (let i = 0; i < index; i++) smallBefore += smallStopOffsets(i).length;
  smallStopOffsets(index).forEach((offset, n) => {
    stops.push({ step: startStep + offset - 1, kind: (smallBefore + n) % 2 === 0 ? 'sticker' : 'accessory', big: false });
  });
  const friend = CHAPTER_FRIENDS[index];
  stops.push(friend ? { step: endStep, kind: 'friend', big: true, creatureId: friend.id } : { step: endStep, kind: 'pack', big: true });
  return { index, name, startStep, endStep, length, stops };
}

/** Which days (1-based, within the chapter) have a small stop. The last day is always the big stop. */
function smallStopOffsets(index: number): number[] {
  const length = chapterLength(index);
  const g = gaps(index);
  const out: number[] = [];
  let day = 0;
  for (let n = 0; ; n++) {
    day += g[n % g.length] as number;
    if (day >= length) break;
    out.push(day);
  }
  return out;
}

/** The chapter that step `step` (1 or more) belongs to. */
export function chapterOfStep(step: number): Chapter {
  let index = 0;
  let end = chapterLength(0);
  while (step > end) {
    index++;
    end += chapterLength(index);
  }
  return chapterAt(index);
}

export interface Rank {
  id: string;
  name: string;
  /** Counted brushes needed. */
  brushes: number;
}

/** Ranks come from total counted brushes, so a second brush in a day helps here. They never go down. */
export const RANKS: readonly Rank[] = [
  { id: 'plaque-rookie', name: 'Plaque Rookie', brushes: 0 },
  { id: 'bubble-scrubber', name: 'Bubble Scrubber', brushes: 10 },
  { id: 'sparkle-scout', name: 'Sparkle Scout', brushes: 30 },
  { id: 'gum-guardian', name: 'Gum Guardian', brushes: 60 },
  { id: 'enamel-knight', name: 'Enamel Knight', brushes: 100 },
  { id: 'tooth-champion', name: 'Tooth Champion', brushes: 160 },
  { id: 'plaque-slayer', name: 'Plaque Slayer', brushes: 240 },
  { id: 'cavity-crusher', name: 'Cavity Crusher', brushes: 365 },
];

export function rankFor(totalBrushes: number): { rank: Rank; index: number; next: Rank | null; brushesToNext: number } {
  let index = 0;
  RANKS.forEach((r, i) => {
    if (totalBrushes >= r.brushes) index = i;
  });
  const rank = RANKS[index] as Rank;
  const next = RANKS[index + 1] ?? null;
  return { rank, index, next, brushesToNext: next ? next.brushes - totalBrushes : 0 };
}

export interface TrackState {
  /** Days with at least one brush: where his token is. 0 means he has not started. */
  steps: number;
  totalBrushes: number;
  chapter: Chapter;
  /** Day within the current chapter that he has reached (0 if he has just finished the chapter before). */
  dayInChapter: number;
  /** The next stop after his token, and how many days away it is. */
  nextStop: Stop;
  daysToNextStop: number;
  /** The end of the current chapter, and how many days away. */
  nextBig: Stop;
  daysToNextBig: number;
  rank: ReturnType<typeof rankFor>;
}

/** Where he is on the track, worked out from the brush log alone. Pure. */
export function trackState(log: readonly BrushEntry[]): TrackState {
  const days = new Set<string>();
  for (const e of log) days.add(e.date);
  const steps = days.size;
  const totalBrushes = new Set(log.map((e) => `${e.date}|${e.slot}`)).size;
  const chapter = chapterOfStep(steps + 1);
  const dayInChapter = steps - chapter.startStep + 1;
  const nextStop = chapter.stops.find((s) => s.step > steps) as Stop;
  const nextBig = chapter.stops.find((s) => s.big) as Stop;
  return {
    steps,
    totalBrushes,
    chapter,
    dayInChapter,
    nextStop,
    daysToNextStop: nextStop.step - steps,
    nextBig,
    daysToNextBig: nextBig.step - steps,
    rank: rankFor(totalBrushes),
  };
}

/** The step at which a friend arrives on the track (the end of their chapter), or null for the starter and unknown ids. */
export function friendStep(creatureId: string): number | null {
  const i = CHAPTER_FRIENDS.findIndex((c) => c.id === creatureId);
  return i < 0 ? null : chapterAt(i).endStep;
}
