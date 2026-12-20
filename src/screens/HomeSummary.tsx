import { CreatureArt } from '../art/CreatureArt';
import { CREATURES, creatureName } from '../core/creatures';
import type { Progress } from '../core/rewards';
import type { TrackState } from '../core/track';
import { MiniTrack } from './TrackStrip';

const labelFor = (id: string, form: 1 | 2 | 3) => {
  const def = CREATURES.find((d) => d.id === id);
  return def ? creatureName(def, form) : undefined;
};

export function HomeSummary({ progress, track, onCollection, onRewards, onInventory, onBuddy }: { progress: Progress; track: TrackState; onCollection: () => void; onRewards: () => void; onInventory: () => void; onBuddy: () => void }) {
  const next = progress.next;
  return (
    <section class="summary" aria-label="Your progress">
      {progress.creatures.length > 0 && (
        <button class="friends" onClick={onCollection} aria-label="See my friends">
          {progress.creatures.map((c) => (
            <CreatureArt key={c.id} id={c.id} form={c.form} label={labelFor(c.id, c.form)} />
          ))}
          <span>My friends</span>
        </button>
      )}
      <MiniTrack track={track} onOpen={onRewards} />
      {next && (
        <p class="next">
          {next.creature.unlockStreak === 0
            ? 'Brush to meet your first friend!'
            : `Next friend in ${next.streakNeeded} ${next.streakNeeded === 1 ? 'day' : 'days'} of full brushing.`}
        </p>
      )}
      <button class="chip" onClick={onRewards}>
        My rewards
      </button>{' '}
      <button class="chip" onClick={onInventory}>
        My stuff
      </button>
      {progress.creatures.length > 0 && (
        <>
          {' '}
          <button class="chip" onClick={onBuddy}>
            Who brushes with me?
          </button>
        </>
      )}
    </section>
  );
}
