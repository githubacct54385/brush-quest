import { useState } from 'preact/hooks';
import { LEVELS, STEPS, rewardFor, type BathroomData, type BathroomReward, type Level } from '../core/bathroom';

/** Quiet checklist, no timer, no sound, no animation. Ends with a short, skippable reward note. */
export function BathroomScreen({
  data,
  onSave,
  onBack,
}: {
  data: BathroomData;
  onSave: (level: Level) => void;
  onBack: () => void;
}) {
  const [done, setDone] = useState<boolean[]>(STEPS.map(() => false));
  const [level, setLevel] = useState<Level | null>(null);
  const [reward, setReward] = useState<BathroomReward | null>(null);

  if (reward) {
    return (
      <section class="phone bathroom">
        <h1>Nice work!</h1>
        <p>
          You got {reward.stickers} {reward.stickers === 1 ? 'sticker' : 'stickers'}
          {reward.sparkle ? ' and a sparkle' : ''}.
          {reward.movedUp ? ' You moved up a level!' : ''}
        </p>
        <button class="big" onClick={onBack}>
          Done
        </button>
      </section>
    );
  }

  const save = () => {
    if (level === null) return;
    setReward(rewardFor(level, data.entries));
    onSave(level);
  };

  return (
    <section class="phone bathroom">
      <h1>Bathroom</h1>
      <ul class="checklist">
        {STEPS.map((label, i) => (
          <li key={label}>
            <label>
              <input
                type="checkbox"
                checked={done[i]}
                onChange={() => setDone(done.map((v, j) => (j === i ? !v : v)))}
              />{' '}
              {label}
            </label>
          </li>
        ))}
      </ul>
      <fieldset class="length">
        <legend>Grown-up: how much help today?</legend>
        {LEVELS.map((l) => (
          <button
            key={l.level}
            class={level === l.level ? 'chip chip-on' : 'chip'}
            aria-pressed={level === l.level}
            onClick={() => setLevel(l.level)}
          >
            {l.level}. {l.label}
          </button>
        ))}
      </fieldset>
      <button class="big" disabled={level === null} onClick={save}>
        All done
      </button>
      <button class="link" onClick={onBack}>
        Back
      </button>
    </section>
  );
}
