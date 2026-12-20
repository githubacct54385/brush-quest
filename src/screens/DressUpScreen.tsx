import { useState } from 'preact/hooks';
import { CreatureArt } from '../art/CreatureArt';
import { AccessoryIcon, StickerIcon } from '../art/Collectibles';
import { creatureName } from '../core/creatures';
import { wearerOf, wornIndex, type Worn } from '../core/dressup';
import type { Inventory } from '../core/inventory';

/** Pick a friend, then pick which decoration it wears. A decoration is on one friend at a time. */
export function DressUpScreen({
  inventory,
  worn,
  wornStickers,
  onWear,
  onWearSticker,
  onBack,
}: {
  inventory: Inventory;
  worn: Worn;
  wornStickers: Worn;
  onWear: (creatureId: string, index: number | null) => void;
  onWearSticker: (creatureId: string, index: number | null) => void;
  onBack: () => void;
}) {
  const [pickedId, setPickedId] = useState(inventory.friends[0]?.id ?? '');
  const friend = inventory.friends.find((f) => f.id === pickedId) ?? inventory.friends[0];
  const owned = inventory.decorations.length;
  if (!friend) {
    return (
      <section class="phone">
        <h1>Dress up</h1>
        <p class="note-soft">Meet a friend first. Brush to find one!</p>
        <button class="big" onClick={onBack}>Back</button>
      </section>
    );
  }
  const wearing = wornIndex(worn, friend.id, owned);
  const on = wearing === null ? null : (inventory.decorations[wearing] ?? null);
  const stickerCount = inventory.stickers.length;
  const stuck = wornIndex(wornStickers, friend.id, stickerCount);
  const stickerOn = stuck === null ? null : (inventory.stickers[stuck] ?? null);
  const stickerArt = (id: string) => {
    const i = wornIndex(wornStickers, id, stickerCount);
    const st = i === null ? undefined : inventory.stickers[i];
    return st ? { shape: st.kind, hex: st.hex } : null;
  };
  const nameOf = (id: string) => inventory.friends.find((f) => f.id === id)?.name ?? id;
  return (
    <section class="phone">
      <h1>Dress up</h1>
      <ul class="stickers" aria-label="Choose a friend">
        {inventory.friends.map((f) => (
          <li key={f.id}>
            <button class={f.id === friend.id ? 'pick pick-on' : 'pick'} aria-pressed={f.id === friend.id} aria-label={f.name} onClick={() => setPickedId(f.id)}>
              <CreatureArt id={f.id} form={f.form} accessory={(() => { const i = wornIndex(worn, f.id, owned); return i === null ? null : (inventory.decorations[i] ?? null); })()} sticker={stickerArt(f.id)} />
            </button>
          </li>
        ))}
      </ul>
      <div class="dress-stage">
        <CreatureArt id={friend.id} form={friend.form} accessory={on} sticker={stickerOn ? { shape: stickerOn.kind, hex: stickerOn.hex } : null} label={creatureName(friend.def, friend.form)} />
        <p class="reveal-name">{friend.name}</p>
      </div>
      {owned === 0 ? (
        <p class="note-soft">No decorations yet. Finish both brushes in a day to earn one!</p>
      ) : (
        <ul class="stickers" aria-label="Choose a decoration">
          <li>
            <button class={on === null ? 'chip chip-on' : 'chip'} aria-pressed={on === null} onClick={() => onWear(friend.id, null)}>
              None
            </button>
          </li>
          {inventory.decorations.map((d) => {
            const who = wearerOf(worn, d.index, owned);
            const elsewhere = who !== null && who !== friend.id;
            return (
              <li key={d.id}>
                <button
                  class={wearing === d.index ? 'pick pick-on' : 'pick'}
                  aria-pressed={wearing === d.index}
                  aria-label={elsewhere ? `Wear ${d.name} (now on ${nameOf(who)})` : `Wear ${d.name}`}
                  onClick={() => onWear(friend.id, d.index)}
                >
                  <AccessoryIcon kind={d.kind} hex={d.hex} label={d.name} />
                  {elsewhere && <small class="worn-by">on {nameOf(who)}</small>}
                </button>
              </li>
            );
          })}
        </ul>
      )}
      <h2>Stickers</h2>
      {stickerCount === 0 ? (
        <p class="note-soft">No stickers yet. Brush to earn one!</p>
      ) : (
        <ul class="stickers" aria-label="Choose a sticker">
          <li>
            <button class={stickerOn === null ? 'chip chip-on' : 'chip'} aria-pressed={stickerOn === null} onClick={() => onWearSticker(friend.id, null)}>
              None
            </button>
          </li>
          {inventory.stickers.map((st) => {
            const who = wearerOf(wornStickers, st.index, stickerCount);
            const elsewhere = who !== null && who !== friend.id;
            return (
              <li key={st.id}>
                <button
                  class={stuck === st.index ? 'pick pick-on' : 'pick'}
                  aria-pressed={stuck === st.index}
                  aria-label={elsewhere ? `Stick ${st.name} (now on ${nameOf(who)})` : `Stick ${st.name}`}
                  onClick={() => onWearSticker(friend.id, st.index)}
                >
                  <StickerIcon shape={st.kind} hex={st.hex} label={st.name} />
                  {elsewhere && <small class="worn-by">on {nameOf(who)}</small>}
                </button>
              </li>
            );
          })}
        </ul>
      )}
      <button class="big" onClick={onBack}>Back</button>
    </section>
  );
}
