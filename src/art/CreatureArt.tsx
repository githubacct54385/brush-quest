import type { ComponentChildren } from 'preact';
import { CREATURES, creatureName } from '../core/creatures';
import { ChompyArt } from './ChompyArt';
import { DETAILED_ART } from './DetailedArt';
import type { AccessoryKind, StickerShape } from '../core/collectibles';
import { AccessoryIcon, StickerIcon } from './Collectibles';

/**
 * Original creature art, drawn as SVG so it works offline and stays sharp at any size.
 * Every friend has its own drawing for each form (1 to 3), so growing up changes the look.
 */

type Form = 1 | 2 | 3;

type Spot = { x: number; y: number; width: number; height: number; viewBox: string };
const spot = (x: number, y: number, size: number): Spot => ({ x, y, width: size, height: size, viewBox: '0 0 60 60' });

/** Where each accessory sits on a creature (in its 120 x 120 box): hats on top, glasses at the eyes, scarf at the neck. */
const ACCESSORY_SPOT: Record<AccessoryKind, Spot> = {
  hat: spot(34, 8, 52),
  bow: spot(72, 12, 30),
  glasses: spot(28, 28, 64),
  scarf: spot(30, 78, 60),
  crown: spot(38, 4, 44),
};

/** Friends whose head is not in the middle (side-on fish, the whale, the snail, the sea horse) wear things elsewhere. */
const SPOT_OVERRIDES: Record<string, Partial<Record<AccessoryKind, Spot>>> = {
  chompy: { hat: spot(31, 0, 52), bow: spot(70, 14, 30), glasses: spot(25, 22, 64), scarf: spot(27, 80, 60), crown: spot(35, -2, 44) },
  'sparkle-snail': { hat: spot(76, 16, 46), bow: spot(104, 30, 26), glasses: spot(70, 27, 60), scarf: spot(70, 76, 52), crown: spot(80, 14, 40) },
  gleamfin: { hat: spot(52, 17, 52), bow: spot(88, 33, 28), glasses: spot(48, 27, 60), scarf: spot(50, 70, 56), crown: spot(56, 15, 44) },
  wobblewhale: { hat: spot(56, 16, 52), bow: spot(92, 32, 28), glasses: spot(50, 34, 64), scarf: spot(52, 80, 60), crown: spot(60, 14, 44) },
  snorkle: { hat: spot(34, 9, 50), bow: spot(66, 24, 28), glasses: spot(28, 15, 60), scarf: spot(36, 62, 56), crown: spot(38, 7, 42) },
  glimmerbug: { hat: spot(34, 1, 52), bow: spot(72, 17, 30), glasses: spot(28, 13, 64), scarf: spot(30, 56, 60), crown: spot(38, -1, 44) },
};

/** Where a worn sticker sits: a small badge low on the body. Placeholder position shared by every friend. */
const STICKER_SPOT: Spot = spot(70, 74, 24);

/** Every friend's drawing, by id. */
const ART: Record<string, (form: Form) => ComponentChildren> = {
  chompy: (form) => <ChompyArt form={form} />,
  ...DETAILED_ART,
};

/** Ids that have art. Tested against the creature list so none is missed. */
export const ART_IDS = Object.keys(ART);

export function CreatureArt({
  id,
  form,
  silhouette = false,
  label,
  accessory,
  sticker,
}: {
  id: string;
  form: Form;
  silhouette?: boolean;
  label?: string;
  /** An accessory the creature is wearing. */
  accessory?: { kind: AccessoryKind; hex: string } | null;
  /** A sticker stuck on the creature. */
  sticker?: { shape: StickerShape; hex: string } | null;
}) {
  const def = CREATURES.find((c) => c.id === id);
  const name = def ? creatureName(def, form) : 'Creature';
  return (
    <svg
      class={silhouette ? 'creature creature-silhouette' : 'creature'}
      viewBox="0 0 120 120"
      role="img"
      aria-label={label ?? (silhouette ? 'A friend you have not met yet' : `${name}, form ${form}`)}
    >
      {ART[id]?.(form)}
      {!silhouette && sticker && (
        <svg {...STICKER_SPOT} aria-hidden="true">
          <StickerIcon shape={sticker.shape} hex={sticker.hex} label="" bare />
        </svg>
      )}
      {!silhouette && accessory && (
        <svg {...(SPOT_OVERRIDES[id]?.[accessory.kind] ?? ACCESSORY_SPOT[accessory.kind])} aria-hidden="true">
          <AccessoryIcon kind={accessory.kind} hex={accessory.hex} label="" bare />
        </svg>
      )}
    </svg>
  );
}
