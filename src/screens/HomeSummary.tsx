import { CreatureArt } from '../art/CreatureArt';
import { CREATURES } from '../core/creatures';
import type { Progress } from '../core/rewards';

export function HomeSummary({ progress, onCollection }: { progress: Progress; onCollection: () => void }) {
  const next = progress.next;
  return (
    <section class="summary" aria-label="Your progress">
      <p class="streak">
        Streak: <strong>{progress.streak}</strong> {progress.streak === 1 ? 'day' : 'days'}
      </p>
      {progress.creatures.length > 0 && (
        <button class="friends" onClick={onCollection} aria-label="See my friends">
          {progress.creatures.map((c) => (
            <CreatureArt key={c.id} id={c.id} form={c.form} label={CREATURES.find((d) => d.id === c.id)?.name} />
          ))}
          <span>My friends</span>
        </button>
      )}
      {next && (
        <p class="next">
          {next.creature.unlockStreak === 0
            ? 'Brush to meet your first friend!'
            : `Next friend in ${next.streakNeeded} ${next.streakNeeded === 1 ? 'day' : 'days'} of full brushing.`}
        </p>
      )}
    </section>
  );
}
