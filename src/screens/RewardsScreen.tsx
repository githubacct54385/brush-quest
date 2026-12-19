import { CreatureArt } from '../art/CreatureArt';
import { nextRewards } from '../core/nextRewards';
import type { Progress } from '../core/rewards';

/** "What am I about to get?" One bar per thing he is working towards. */
export function RewardsScreen({ progress, brushesToday, onBack }: { progress: Progress; brushesToday: number; onBack: () => void }) {
  const goals = nextRewards(progress, brushesToday);
  return (
    <section class="phone">
      <h1>My rewards</h1>
      <p>Here is what you are working towards.</p>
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
