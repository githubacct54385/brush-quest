import {
  ACCESSORY_POOL_SIZE,
  STICKER_POOL_SIZE,
  accessoriesOwned,
  stickersOwned,
  type AccessoryKind,
  type Collectible,
  type StickerShape,
} from './collectibles';
import { CREATURES, creatureName, type CreatureDef } from './creatures';
import type { Progress } from './rewards';

/** A friend he owns: the creature, how grown it is, and the name for that form. */
export interface Friend {
  id: string;
  def: CreatureDef;
  form: 1 | 2 | 3;
  name: string;
  xp: number;
  unlockedOn: string;
}

/** A decoration (accessory) he owns. `id` is stable: it only depends on the order it was earned. */
export interface Decoration extends Collectible<AccessoryKind> {
  id: string;
}

export interface Sticker extends Collectible<StickerShape> {
  id: string;
}

export interface Inventory {
  friends: Friend[];
  stickers: Sticker[];
  decorations: Decoration[];
  /** How many of each exist, so the screen can show "3 of 25". */
  totals: { friends: number; stickers: number; decorations: number };
}

export const decorationId = (index: number) => `decoration-${index}`;
export const stickerId = (index: number) => `sticker-${index}`;

/** Parses a decoration id back to its earned position, or null if it is not a well-formed id. */
export function decorationIndex(id: string): number | null {
  const m = /^decoration-(\d{1,5})$/.exec(id);
  return m ? Number(m[1]) : null;
}

/**
 * Everything he has earned, derived from the brush log's Progress, so nothing is stored
 * and nothing can be lost. `bonusStickers` are the stickers earned in bathroom mode.
 */
export function buildInventory(progress: Progress, bonusStickers = 0): Inventory {
  const friends: Friend[] = [];
  for (const c of progress.creatures) {
    const def = CREATURES.find((d) => d.id === c.id);
    if (!def) continue;
    friends.push({ id: c.id, def, form: c.form, name: creatureName(def, c.form), xp: c.xp, unlockedOn: c.unlockedOn });
  }
  const stickers = stickersOwned(Math.min(progress.stickers + bonusStickers, STICKER_POOL_SIZE)).map((s) => ({ ...s, id: stickerId(s.index) }));
  const decorations = accessoriesOwned(Math.min(progress.accessories, ACCESSORY_POOL_SIZE)).map((a) => ({ ...a, id: decorationId(a.index) }));
  return {
    friends,
    stickers,
    decorations,
    totals: { friends: CREATURES.length, stickers: STICKER_POOL_SIZE, decorations: ACCESSORY_POOL_SIZE },
  };
}
