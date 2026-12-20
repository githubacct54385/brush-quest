import { CREATURES, FORM_THRESHOLDS, creatureName } from './creatures';
import type { Progress } from './rewards';

/** One thing he is working towards, with how far along he is. */
export interface Goal {
  id: 'friend' | 'sticker' | 'accessory' | 'grow' | 'chest';
  title: string;
  /** Steps done and steps needed, for the progress bar. */
  done: number;
  total: number;
  /** A friendly sentence about what is left. */
  hint: string;
  /** Friend the goal is about, for showing a picture. */
  creatureId?: string;
  form?: 1 | 2 | 3;
}

const plural = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;

/**
 * What he is closest to earning, as plain goals. `brushesToday` is how many brushes
 * count today (0, 1 or 2). Pure, so it can be tested without any screen.
 */
export function nextRewards(progress: Progress, brushesToday: number): Goal[] {
  const today = Math.min(2, Math.max(0, brushesToday));
  const goals: Goal[] = [];

  const next = progress.next;
  if (next) {
    const need = next.creature.unlockStreak;
    goals.push({
      id: 'friend',
      title: need === 0 ? 'Meet your first friend' : 'Next friend',
      done: need === 0 ? 0 : Math.min(progress.streak, need),
      total: Math.max(need, 1),
      hint:
        need === 0
          ? 'Brush once to meet your first friend!'
          : `${plural(next.streakNeeded, 'more day', 'more days')} of full brushing.`,
      creatureId: next.creature.id,
      form: 1,
    });
  }

  goals.push(
    today >= 1
      ? { id: 'sticker', title: 'Sticker', done: 1, total: 1, hint: "You earned today's sticker!" }
      : { id: 'sticker', title: 'Sticker', done: 0, total: 1, hint: 'Brush once today to earn a sticker.' },
  );

  goals.push({
    id: 'accessory',
    title: 'Accessory',
    done: today,
    total: 2,
    hint:
      today >= 2
        ? "You earned today's accessory!"
        : `Brush ${today === 1 ? 'once more' : 'twice'} today to earn an accessory.`,
  });

  // The friend that is closest to growing up.
  let grow: Goal | null = null;
  let closest = Infinity;
  for (const c of progress.creatures) {
    if (c.form === 3) continue;
    const def = CREATURES.find((d) => d.id === c.id);
    if (!def) continue;
    const [second, third] = FORM_THRESHOLDS[def.rarity];
    const target = c.form === 1 ? second : third;
    const start = c.form === 1 ? 0 : second;
    const left = target - c.xp;
    if (left < closest) {
      closest = left;
      grow = {
        id: 'grow',
        title: `${creatureName(def, c.form)} is growing`,
        done: c.xp - start,
        total: target - start,
        hint: `${plural(left, 'more brush', 'more brushes')} to grow up.`,
        creatureId: c.id,
        form: c.form,
      };
    }
  }
  if (grow) goals.push(grow);

  if (progress.streak > 0 || progress.totalBrushes > 0) {
    const inWeek = progress.streak % 7;
    goals.push({
      id: 'chest',
      title: 'Week chest',
      done: inWeek,
      total: 7,
      hint: `${plural(7 - inWeek, 'more full day', 'more full days')} for a chest of stickers.`,
    });
  }
  return goals;
}
