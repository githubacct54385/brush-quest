import { CREATURES } from '../core/creatures';
import type { RewardEvent } from '../core/rewards';

const nameOf = (id: string) => CREATURES.find((c) => c.id === id)?.name ?? 'A creature';

export function describeEvent(e: RewardEvent): string | null {
  switch (e.type) {
    case 'unlock':
      return `New friend: ${nameOf(e.creatureId)}!`;
    case 'formUp':
      return `${nameOf(e.creatureId)} grew to form ${e.form}!`;
    case 'weekChest':
      return 'A week in a row! Bonus stickers!';
    default:
      return null;
  }
}

export function ResultScreen({
  events,
  saved,
  alreadyDone,
  onDone,
}: {
  events: RewardEvent[];
  saved: boolean;
  alreadyDone: boolean;
  onDone: () => void;
}) {
  const lines = events.map(describeEvent).filter((l): l is string => l !== null);
  return (
    <section class="phone">
      {!alreadyDone && (
        <div class="burst" aria-hidden="true">
          {Array.from({ length: 12 }, (_, i) => (
            <span key={i} style={{ rotate: `${i * 30}deg` }}>
              <i />
            </span>
          ))}
        </div>
      )}
      <h1>All done!</h1>
      <p>Great brushing. Your teeth are sparkling.</p>
      {alreadyDone && (
        <p>
          You already brushed twice today, so no new rewards this time. Extra brushes are great for your teeth,
          and rewards come back tomorrow.
        </p>
      )}
      {!saved && <p class="note">This device could not save your brushing. Ask a grown-up.</p>}
      <ul class="rewards">
        {lines.map((l) => (
          <li key={l}>{l}</li>
        ))}
      </ul>
      <button class="big" onClick={onDone}>
        Finish
      </button>
    </section>
  );
}
