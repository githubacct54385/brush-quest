import { useState } from 'preact/hooks';
import { CreatureArt } from '../art/CreatureArt';
import { AccessoryIcon, StickerIcon } from '../art/Collectibles';
import type { Inventory } from '../core/inventory';

type Tab = 'friends' | 'stickers' | 'decorations';
const TABS: { id: Tab; label: string }[] = [
  { id: 'friends', label: 'Friends' },
  { id: 'stickers', label: 'Stickers' },
  { id: 'decorations', label: 'Decorations' },
];

/** Everything he has earned, one tab per kind, with "owned of total" so he can see what is left to find. */
export function InventoryScreen({ inventory, onDressUp, onBack }: { inventory: Inventory; onDressUp?: () => void; onBack: () => void }) {
  const [tab, setTab] = useState<Tab>('friends');
  const count = (t: Tab) => inventory[t].length;
  return (
    <section class="phone">
      <h1>My stuff</h1>
      <div class="row" role="tablist">
        {TABS.map((t) => (
          <button key={t.id} role="tab" aria-selected={tab === t.id} class={tab === t.id ? 'chip chip-on' : 'chip'} onClick={() => setTab(t.id)}>
            {t.label}
          </button>
        ))}
      </div>
      <p>
        {count(tab)} of {inventory.totals[tab]}
      </p>
      {count(tab) === 0 && <p class="note-soft">Nothing here yet. Keep brushing to find some!</p>}
      {tab === 'friends' && (
        <ul class="grid">
          {inventory.friends.map((f) => (
            <li key={f.id} class="slot">
              <CreatureArt id={f.id} form={f.form} />
              <span>{f.name}</span>
            </li>
          ))}
        </ul>
      )}
      {tab === 'stickers' && (
        <ul class="stickers">
          {inventory.stickers.map((s) => (
            <li key={s.id}>
              <StickerIcon shape={s.kind} hex={s.hex} label={s.name} />
            </li>
          ))}
        </ul>
      )}
      {tab === 'decorations' && (
        <>
          <ul class="stickers">
            {inventory.decorations.map((d) => (
              <li key={d.id}>
                <AccessoryIcon kind={d.kind} hex={d.hex} label={d.name} />
              </li>
            ))}
          </ul>
          {onDressUp && inventory.decorations.length > 0 && inventory.friends.length > 0 && (
            <button class="big" onClick={onDressUp}>
              Dress up my friends
            </button>
          )}
        </>
      )}
      <button class="big" onClick={onBack}>
        Back
      </button>
    </section>
  );
}
