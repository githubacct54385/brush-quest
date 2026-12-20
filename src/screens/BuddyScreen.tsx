import { CreatureArt } from '../art/CreatureArt';
import { wornIndex, type Worn } from '../core/dressup';
import type { Inventory } from '../core/inventory';

/** Choose which friend appears while he brushes, or leave it on his newest friend. */
export function BuddyScreen({
  inventory,
  worn,
  chosen,
  onChoose,
  onBack,
}: {
  inventory: Inventory;
  worn: Worn;
  /** The saved choice, or null for "my newest friend". */
  chosen: string | null;
  onChoose: (id: string | null) => void;
  onBack: () => void;
}) {
  const newest = inventory.friends[inventory.friends.length - 1];
  const effective = inventory.friends.find((f) => f.id === chosen)?.id ?? null;
  return (
    <section class="phone">
      <h1>Who brushes with me?</h1>
      <p>Pick the friend who cheers you on.</p>
      <div class="row">
        <button class={effective === null ? 'chip chip-on' : 'chip'} aria-pressed={effective === null} onClick={() => onChoose(null)}>
          My newest friend{newest ? ` (${newest.name})` : ''}
        </button>
      </div>
      <ul class="grid">
        {inventory.friends.map((f) => {
          const i = wornIndex(worn, f.id, inventory.decorations.length);
          return (
            <li key={f.id}>
              <button class={f.id === effective ? 'slot pick-on' : 'slot'} aria-pressed={f.id === effective} onClick={() => onChoose(f.id)}>
                <CreatureArt id={f.id} form={f.form} accessory={i === null ? null : (inventory.decorations[i] ?? null)} />
                <span>{f.name}</span>
              </button>
            </li>
          );
        })}
      </ul>
      {inventory.friends.length === 0 && <p class="note-soft">Brush once to meet your first friend!</p>}
      <button class="big" onClick={onBack}>
        Back
      </button>
    </section>
  );
}
