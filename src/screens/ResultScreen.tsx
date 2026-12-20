import { CREATURES, creatureName } from '../core/creatures';
import type { RewardEvent } from '../core/rewards';
import type { TrackState } from '../core/track';
import { RankBadge } from '../art/RankBadge';
import { TrackPeek } from './TrackStrip';

const nameOf = (id: string, form: 1 | 2 | 3 = 1) => {
  const def = CREATURES.find((c) => c.id === id);
  return def ? creatureName(def, form) : 'A creature';
};

export function describeEvent(e: RewardEvent): string | null {
  switch (e.type) {
    case 'unlock':
      return `New friend: ${nameOf(e.creatureId)}!`;
    case 'formUp':
      {
      const before = nameOf(e.creatureId, Math.max(1, e.form - 1) as 1 | 2 | 3);
      const after = nameOf(e.creatureId, e.form);
      return before !== after ? `${before} grew into ${after}!` : `${after} grew to form ${e.form}!`;
    }
    case 'weekChest':
      return 'A week in a row! Bonus stickers!';
    case 'trackStop':
      if (e.kind === 'sticker') return `Track prize: a sticker!`;
      if (e.kind === 'accessory') return `Track prize: an accessory!`;
      if (e.kind === 'pack') return `${e.chapter} done! A sticker and an accessory!`;
      return `${e.chapter} done!`;
    case 'rankUp':
      return `New rank: ${e.rankName}!`;
    default:
      return null;
  }
}

export function ResultScreen({
  events,
  saved,
  alreadyDone,
  track,
  movedFrom,
  onDone,
}: {
  events: RewardEvent[];
  saved: boolean;
  alreadyDone: boolean;
  track: TrackState;
  movedFrom: number;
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
      {events.some((e) => e.type === 'rankUp') && <RankBadge index={track.rank.index} />}
      <TrackPeek track={track} movedFrom={movedFrom} />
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
