import { CreatureArt } from '../art/CreatureArt';
import { nextRewards } from '../core/nextRewards';
import type { Progress } from '../core/rewards';
import type { TrackState } from '../core/track';
import { RankBadge } from '../art/RankBadge';
import { TrackStrip } from './TrackStrip';

/** "What am I about to get?" One bar per thing he is working towards. */
export function RewardsScreen({ progress, track, brushesToday, onBack }: { progress: Progress; track: TrackState; brushesToday: number; onBack: () => void }) {
  const goals = nextRewards(progress, brushesToday);
  return (
    <section class="phone">
      <h1>My rewards</h1>
      <p class="track-rank">
        <RankBadge index={track.rank.index} />
        {track.rank.rank.name}
        {track.rank.next && <small> · {track.rank.brushesToNext} more {track.rank.brushesToNext === 1 ? 'brush' : 'brushes'} to {track.rank.next.name}</small>}
      </p>
      <TrackStrip track={track} />
      <h2>Today</h2>
      <ul class="goals">
        {goals.map((g) => (
          <li key={g.id} class="goal">
            {g.creatureId && <CreatureArt id={g.creatureId} form={g.form ?? 1} silhouette={g.id === 'friend'} />}
            <div class="goal-body">
              <h2>{g.title}</h2>
              <div class="meter" role="progressbar" aria-label={g.title} aria-valuemin={0} aria-valuemax={g.total} aria-valuenow={g.done}>
                <span style={{ width: `${Math.round((g.done / g.total) * 100)}%` }} />
              </div>
              <p class="note-soft">{g.hint}</p>
            </div>
          </li>
        ))}
      </ul>
      <button class="big" onClick={onBack}>
        Back
      </button>
    </section>
  );
}
