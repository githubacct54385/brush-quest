import { describe, expect, it } from 'vitest';
import { ACCESSORY_POOL_SIZE, STICKER_POOL_SIZE, accessoriesOwned, stickersOwned } from './collectibles';

describe('collectibles', () => {
  it('has at least 40 stickers and 25 accessories, all distinct', () => {
    expect(STICKER_POOL_SIZE).toBeGreaterThanOrEqual(40);
    expect(ACCESSORY_POOL_SIZE).toBeGreaterThanOrEqual(25);
    expect(new Set(stickersOwned(STICKER_POOL_SIZE).map((s) => s.name)).size).toBe(STICKER_POOL_SIZE);
    expect(new Set(accessoriesOwned(ACCESSORY_POOL_SIZE).map((s) => s.name)).size).toBe(ACCESSORY_POOL_SIZE);
  });
  it('is stable: more earned only adds to the end', () => {
    expect(stickersOwned(12).slice(0, 5)).toEqual(stickersOwned(5));
    expect(stickersOwned(-3)).toEqual([]);
  });
});
