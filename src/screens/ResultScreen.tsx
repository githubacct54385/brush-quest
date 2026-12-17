import { CREATURES } from '../core/creatures';
import type { RewardEvent, Slot } from '../core/rewards';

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
  alreadyDone: Slot | null;
  onDone: () => void;
}) {
  const lines = events.map(describeEvent).filter((l): l is string => l !== null);
  return (
    <section class="phone">
      <h1>All done!</h1>
      <p>Great brushing. Your teeth are sparkling.</p>
      {alreadyDone && (
        <p>
          You already brushed this {alreadyDone} and got your rewards. Extra brushes are great for your teeth, but
          rewards come once each morning and evening.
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
