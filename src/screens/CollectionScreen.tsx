import { useState } from 'preact/hooks';
import { CreatureArt } from '../art/CreatureArt';
import { CREATURES, FORM_THRESHOLDS, creatureName, type CreatureDef } from '../core/creatures';
import type { Progress } from '../core/rewards';
import { AccessoryIcon, StickerIcon } from '../art/Collectibles';
import { wornIndex, type Worn } from '../core/dressup';
import { ACCESSORY_POOL_SIZE, STICKER_POOL_SIZE, accessoriesOwned, stickersOwned } from '../core/collectibles';

type Accessory = ReturnType<typeof accessoriesOwned>[number];

function Detail({
  def,
  owned,
  accessories,
  worn,
  onWear,
  onBack,
}: {
  def: CreatureDef;
  owned: Progress['creatures'][number];
  accessories: Accessory[];
  worn: Worn;
  onWear: (creatureId: string, index: number | null) => void;
  onBack: () => void;
}) {
  const wearing = wornIndex(worn, def.id, accessories.length);
  const on = wearing === null ? null : (accessories[wearing] ?? null);
  const [second, third] = FORM_THRESHOLDS[def.rarity];
  const nextAt = owned.form === 1 ? second : owned.form === 2 ? third : null;
  const left = nextAt === null ? 0 : nextAt - owned.xp;
  return (
    <section class="phone">
      <h1>{creatureName(def, owned.form)}</h1>
      <div class="forms">
        {([1, 2, 3] as const).map((f) => (
          <figure key={f}>
            <CreatureArt id={def.id} form={f} silhouette={f > owned.form} accessory={on} />
            <figcaption>{f <= owned.form ? (def.formNames ? creatureName(def, f) : `Form ${f}`) : '?'}</figcaption>
          </figure>
        ))}
      </div>
      <p>{def.description}</p>
      {accessories.length > 0 && (
        <>
          <h2>Dress up</h2>
          <ul class="stickers">
            <li>
              <button class={on === null ? 'chip chip-on' : 'chip'} aria-pressed={on === null} onClick={() => onWear(def.id, null)}>
                None
              </button>
            </li>
            {accessories.slice(0, ACCESSORY_POOL_SIZE).map((a) => (
              <li key={a.index}>
                <button class={wearing === a.index ? 'pick pick-on' : 'pick'} aria-pressed={wearing === a.index} aria-label={`Wear ${a.name}`} onClick={() => onWear(def.id, a.index)}>
                  <AccessoryIcon kind={a.kind} hex={a.hex} label={a.name} />
                </button>
              </li>
            ))}
          </ul>
        </>
      )}
      <p class="note-soft">
        {nextAt === null ? 'Fully grown!' : `Brush ${left} more ${left === 1 ? 'time' : 'times'} to grow.`}
      </p>
      <button class="big" onClick={onBack}>
        Back
      </button>
    </section>
  );
}

export function CollectionScreen({
  progress,
  worn,
  onWear,
  bonusStickers = 0,
  onBack,
}: {
  progress: Progress;
  worn: Worn;
  onWear: (creatureId: string, index: number | null) => void;
  /** Stickers earned in bathroom mode, added to the brushing stickers. */
  bonusStickers?: number;
  onBack: () => void;
}) {
  const stickerCount = Math.min(progress.stickers + bonusStickers, STICKER_POOL_SIZE);
  const accessories = accessoriesOwned(Math.min(progress.accessories, ACCESSORY_POOL_SIZE));
  const worn_ = (id: string) => {
    const i = wornIndex(worn, id, accessories.length);
    return i === null ? null : (accessories[i] ?? null);
  };
  const [open, setOpen] = useState<string | null>(null);
  const byId = new Map(progress.creatures.map((c) => [c.id, c]));
  const openDef = CREATURES.find((c) => c.id === open);
  const openOwned = open ? byId.get(open) : undefined;
  if (openDef && openOwned) return <Detail def={openDef} owned={openOwned} accessories={accessories} worn={worn} onWear={onWear} onBack={() => setOpen(null)} />;

  return (
    <section class="phone">
      <h1>My friends</h1>
      <p>
        {progress.creatures.length} of {CREATURES.length}
      </p>
      <ul class="grid">
        {CREATURES.map((def) => {
          const owned = byId.get(def.id);
          return (
            <li key={def.id}>
              {owned ? (
                <button class="slot" onClick={() => setOpen(def.id)}>
                  <CreatureArt id={def.id} form={owned.form} accessory={worn_(def.id)} />
                  <span>{creatureName(def, owned.form)}</span>
                </button>
              ) : (
                <div class="slot slot-locked">
                  <CreatureArt id={def.id} form={1} silhouette />
                  <span>{def.unlockStreak} days</span>
                </div>
              )}
            </li>
          );
        })}
      </ul>
      <h2>My stickers</h2>
      <p>
        {stickerCount} of {STICKER_POOL_SIZE}
      </p>
      <ul class="stickers">
        {stickersOwned(stickerCount).map((s) => (
          <li key={s.index}>
            <StickerIcon shape={s.kind} hex={s.hex} label={s.name} />
          </li>
        ))}
      </ul>
      <h2>My accessories</h2>
      <p>
        {Math.min(progress.accessories, ACCESSORY_POOL_SIZE)} of {ACCESSORY_POOL_SIZE}
      </p>
      <ul class="stickers">
        {accessories.map((a) => (
          <li key={a.index}>
            <AccessoryIcon kind={a.kind} hex={a.hex} label={a.name} />
          </li>
        ))}
      </ul>
      <button class="big" onClick={onBack}>
        Back
      </button>
    </section>
  );
}
