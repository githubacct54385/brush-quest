import { useState } from 'preact/hooks';
import { LEVELS, rewardFor, type BathroomData, type BathroomReward, type Level } from '../core/bathroom';

/** Quiet single choice, no timer, no sound, no animation. Ends with a short, skippable reward note. */
export function BathroomScreen({
  data,
  onSave,
  onBack,
}: {
  data: BathroomData;
  onSave: (level: Level) => void;
  onBack: () => void;
}) {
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
      <fieldset class="length">
        <legend>How much help today?</legend>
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
