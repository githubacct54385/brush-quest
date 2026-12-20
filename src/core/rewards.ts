import { CREATURES, formForXp, type CreatureDef } from './creatures';
import { addDays, daysBetween, type DateKey } from './dates';
import { chapterOfStep, friendStep, rankFor } from './track';

export type Slot = 'morning' | 'evening';

/** One completed brush. Duplicate (date, slot) entries count once. */
export interface BrushEntry {
  date: DateKey;
  slot: Slot;
}

/** How far a miss drops the streak once the weekly grace day is used. */
export const MISS_PENALTY_DAYS = 3;
/** One grace day is available every this many days. */
export const GRACE_WINDOW_DAYS = 7;
/** Stickers in the bonus chest at each 7-day streak step. */
export const WEEK_CHEST_STICKERS = 3;

export type RewardEvent =
  | { type: 'unlock'; date: DateKey; creatureId: string }
  | { type: 'formUp'; date: DateKey; creatureId: string; form: 2 | 3 }
  | { type: 'weekChest'; date: DateKey; streak: number }
  | { type: 'graceUsed'; date: DateKey }
  | { type: 'streakDrop'; date: DateKey; from: number; to: number }
  /** He reached a stop on the track. Friend stops also come with an 'unlock' event. */
  | { type: 'trackStop'; date: DateKey; step: number; kind: 'sticker' | 'accessory' | 'friend' | 'pack'; chapter: string; big: boolean }
  | { type: 'rankUp'; date: DateKey; rankId: string; rankName: string };

export interface CreatureProgress {
  id: string;
  /** Brushes counted since unlock. */
  xp: number;
  form: 1 | 2 | 3;
  unlockedOn: DateKey;
}

export interface Progress {
  totalBrushes: number;
  streak: number;
  bestStreak: number;
  creatures: CreatureProgress[];
  /** One per day with at least one brush, plus week-chest stickers. */
  stickers: number;
  /** One per full day (both brushes). */
  accessories: number;
  weekChests: number;
  events: RewardEvent[];
  /** Next creature to unlock and the streak it needs, if any remain. */
  next: { creature: CreatureDef; daysNeeded: number; chapterDays: number } | null;
}

const SLOT_ORDER: Record<Slot, number> = { morning: 0, evening: 1 };

/**
 * Derives all reward progress from the brush log. The log is the only
 * source of truth, so rewards are never lost and can always be recomputed.
 *
 * `today` is the current day. Today is not treated as a miss until it ends:
 * only days before `today` can use the grace day or drop the streak.
 */
export interface ProgressOptions {
  /**
   * Friends used to unlock at streak milestones. Friends now arrive at the end of each track chapter.
   * To keep what he already earned, streak unlocks still count on days up to and including this date
   * (or 'always', for the old behaviour). Null or missing: track only.
   */
  streakUnlocksUntil?: DateKey | 'always' | null;
}

export function computeProgress(log: readonly BrushEntry[], today: DateKey, options: ProgressOptions = {}): Progress {
  const streakUntil = options.streakUnlocksUntil ?? null;
  const byDay = new Map<DateKey, Set<Slot>>();
  for (const e of log) {
    if (e.date > today) continue;
    if (!byDay.has(e.date)) byDay.set(e.date, new Set());
    byDay.get(e.date)!.add(e.slot);
  }

  const progress: Progress = {
    totalBrushes: 0,
    streak: 0,
    bestStreak: 0,
    creatures: [],
    stickers: 0,
    accessories: 0,
    weekChests: 0,
    events: [],
    next: null,
  };
  if (byDay.size === 0) {
    progress.next = nextUnlock(progress, 0);
    return progress;
  }

  const defs = new Map(CREATURES.map((c) => [c.id, c]));
  const owned = new Map<string, CreatureProgress>();
  let lastGrace: DateKey | null = null;
  let steps = 0;
  let rankIndex = 0;

  const unlock = (def: CreatureDef, date: DateKey) => {
    if (owned.has(def.id)) return;
    const cp: CreatureProgress = { id: def.id, xp: 0, form: 1, unlockedOn: date };
    owned.set(def.id, cp);
    progress.creatures.push(cp);
    progress.events.push({ type: 'unlock', date, creatureId: def.id });
  };

  const firstDay = [...byDay.keys()].sort()[0];
  for (let day = firstDay; day <= today; day = addDays(day, 1)) {
    const slots = byDay.get(day);
    const brushes = slots ? [...slots].sort((a, b) => SLOT_ORDER[a] - SLOT_ORDER[b]) : [];

    if (brushes.length > 0) progress.stickers += 1;
    if (brushes.length > 0) steps += 1;

    for (let i = 0; i < brushes.length; i++) {
      progress.totalBrushes += 1;
      if (progress.totalBrushes === 1) unlock(CREATURES[0], day);
      const rank = rankFor(progress.totalBrushes);
      if (rank.index > rankIndex) {
        rankIndex = rank.index;
        progress.events.push({ type: 'rankUp', date: day, rankId: rank.rank.id, rankName: rank.rank.name });
      }
      for (const cp of owned.values()) {
        cp.xp += 1;
        const form = formForXp(defs.get(cp.id)!.rarity, cp.xp);
        if (form > cp.form) {
          cp.form = form;
          progress.events.push({ type: 'formUp', date: day, creatureId: cp.id, form: form as 2 | 3 });
        }
      }
    }

    if (brushes.length > 0) {
      // Reaching a stop on the track: small stops add a sticker or accessory, chapter ends bring a friend or a pack.
      const chapter = chapterOfStep(steps);
      const stop = chapter.stops.find((st) => st.step === steps);
      if (stop) {
        progress.events.push({ type: 'trackStop', date: day, step: steps, kind: stop.kind, chapter: chapter.name, big: stop.big });
        if (stop.kind === 'sticker' || stop.kind === 'pack') progress.stickers += 1;
        if (stop.kind === 'accessory' || stop.kind === 'pack') progress.accessories += 1;
        if (stop.kind === 'friend' && stop.creatureId) {
          const def = defs.get(stop.creatureId);
          if (def) unlock(def, day);
        }
      }
    }

    const isFull = brushes.length === 2;
    if (isFull) {
      progress.accessories += 1;
      progress.streak += 1;
      if (progress.streak % 7 === 0) {
        progress.weekChests += 1;
        progress.stickers += WEEK_CHEST_STICKERS;
        progress.events.push({ type: 'weekChest', date: day, streak: progress.streak });
      }
      progress.bestStreak = Math.max(progress.bestStreak, progress.streak);
      if (streakUntil === 'always' || (streakUntil !== null && day <= streakUntil)) {
        for (const def of CREATURES) {
          if (def.unlockStreak > 0 && def.unlockStreak <= progress.streak) unlock(def, day);
        }
      }
    } else if (day < today && progress.streak > 0) {
      // A missed (or partial) day that is over: grace day first, then a gentle drop.
      const graceFree = lastGrace === null || daysBetween(lastGrace, day) >= GRACE_WINDOW_DAYS;
      if (graceFree) {
        lastGrace = day;
        progress.events.push({ type: 'graceUsed', date: day });
      } else {
        const from = progress.streak;
        progress.streak = Math.max(0, from - MISS_PENALTY_DAYS);
        progress.events.push({ type: 'streakDrop', date: day, from, to: progress.streak });
      }
    }
  }

  progress.next = nextUnlock(progress, steps);
  return progress;
}

function nextUnlock(p: Progress, steps: number): Progress['next'] {
  const have = new Set(p.creatures.map((c) => c.id));
  const creature = CREATURES.find((c) => !have.has(c.id));
  if (!creature) return null;
  const at = friendStep(creature.id);
  if (at === null) return { creature, daysNeeded: 1, chapterDays: 1 };
  const chapter = chapterOfStep(at);
  return { creature, daysNeeded: Math.max(1, at - steps), chapterDays: chapter.length };
}
