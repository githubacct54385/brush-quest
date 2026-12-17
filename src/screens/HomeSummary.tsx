import { CREATURES } from '../core/creatures';
import type { Progress } from '../core/rewards';

export function HomeSummary({ progress }: { progress: Progress }) {
  const next = progress.next;
  return (
    <section class="summary" aria-label="Your progress">
      <p class="streak">
        Streak: <strong>{progress.streak}</strong> {progress.streak === 1 ? 'day' : 'days'}
      </p>
      {progress.creatures.length > 0 && (
        <ul class="friends">
          {progress.creatures.map((c) => (
            <li key={c.id}>
              {CREATURES.find((d) => d.id === c.id)?.name} (form {c.form})
            </li>
          ))}
        </ul>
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
