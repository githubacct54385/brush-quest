import { useState } from 'preact/hooks';
import { CreatureArt } from '../art/CreatureArt';
import { CREATURES, FORM_THRESHOLDS, type CreatureDef } from '../core/creatures';
import type { Progress } from '../core/rewards';
import { AccessoryIcon, StickerIcon } from '../art/Collectibles';
import { ACCESSORY_POOL_SIZE, STICKER_POOL_SIZE, accessoriesOwned, stickersOwned } from '../core/collectibles';

function Detail({ def, owned, onBack }: { def: CreatureDef; owned: Progress['creatures'][number]; onBack: () => void }) {
  const [second, third] = FORM_THRESHOLDS[def.rarity];
  const nextAt = owned.form === 1 ? second : owned.form === 2 ? third : null;
  const left = nextAt === null ? 0 : nextAt - owned.xp;
  return (
    <section class="phone">
      <h1>{def.name}</h1>
      <div class="forms">
        {([1, 2, 3] as const).map((f) => (
          <figure key={f}>
            <CreatureArt id={def.id} form={f} silhouette={f > owned.form} />
            <figcaption>{f <= owned.form ? `Form ${f}` : '?'}</figcaption>
          </figure>
        ))}
      </div>
      <p>{def.description}</p>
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
  bonusStickers = 0,
  onBack,
}: {
  progress: Progress;
  /** Stickers earned in bathroom mode, added to the brushing stickers. */
  bonusStickers?: number;
  onBack: () => void;
}) {
  const stickerCount = Math.min(progress.stickers + bonusStickers, STICKER_POOL_SIZE);
  const [open, setOpen] = useState<string | null>(null);
  const byId = new Map(progress.creatures.map((c) => [c.id, c]));
  const openDef = CREATURES.find((c) => c.id === open);
  const openOwned = open ? byId.get(open) : undefined;
  if (openDef && openOwned) return <Detail def={openDef} owned={openOwned} onBack={() => setOpen(null)} />;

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
                  <CreatureArt id={def.id} form={owned.form} />
                  <span>{def.name}</span>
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
        {accessoriesOwned(Math.min(progress.accessories, ACCESSORY_POOL_SIZE)).map((a) => (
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
