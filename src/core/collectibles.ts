/** Original sticker and accessory pools. Which ones he owns is a pure function of the counts from computeProgress. */

export const STICKER_SHAPES = ['star', 'heart', 'circle', 'diamond', 'moon', 'drop', 'bolt', 'flower'] as const;
export const ACCESSORY_KINDS = ['hat', 'bow', 'glasses', 'scarf', 'crown'] as const;
export const COLORS = [
  { id: 'coral', name: 'Coral', hex: '#ff7a6b' },
  { id: 'sunny', name: 'Sunny', hex: '#ffc83d' },
  { id: 'mint', name: 'Mint', hex: '#3ccf9a' },
  { id: 'sky', name: 'Sky', hex: '#4aa8ff' },
  { id: 'grape', name: 'Grape', hex: '#9b6bff' },
  // Added for the rewards track so the pools last longer. Earlier items keep their colours.
  { id: 'rose', name: 'Rose', hex: '#ff6fb1' },
  { id: 'lime', name: 'Lime', hex: '#a6d93a' },
  { id: 'ocean', name: 'Ocean', hex: '#2f6fd6' },
] as const;

export type StickerShape = (typeof STICKER_SHAPES)[number];
export type AccessoryKind = (typeof ACCESSORY_KINDS)[number];

export interface Collectible<K extends string> {
  index: number;
  kind: K;
  colorId: string;
  hex: string;
  name: string;
}

function build<K extends string>(kinds: readonly K[], index: number): Collectible<K> {
  const kind = kinds[index % kinds.length] as K;
  const color = COLORS[Math.floor(index / kinds.length) % COLORS.length] ?? COLORS[0];
  return { index, kind, colorId: color.id, hex: color.hex, name: `${color.name} ${kind}` };
}

/** 8 shapes x 8 colours = 64 distinct stickers. */
export const STICKER_POOL_SIZE = STICKER_SHAPES.length * COLORS.length;
/** 5 kinds x 8 colours = 40 distinct accessories. */
export const ACCESSORY_POOL_SIZE = ACCESSORY_KINDS.length * COLORS.length;

/** The stickers earned so far, in order. After the pool runs out, new ones repeat the pool (shiny duplicates are fine). */
export function stickersOwned(count: number): Collectible<StickerShape>[] {
  return Array.from({ length: Math.max(0, count) }, (_, i) => build(STICKER_SHAPES, i));
}

export function accessoriesOwned(count: number): Collectible<AccessoryKind>[] {
  return Array.from({ length: Math.max(0, count) }, (_, i) => build(ACCESSORY_KINDS, i));
}
