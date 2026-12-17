import { useRef, useState } from 'preact/hooks';
import { playNotes } from '../audio';
import { loadVictory, saveVictory, VICTORY_STYLES, type VictoryId } from '../core/victory';

/** Grown-ups: listen to the victory sounds for a creature reveal and pick one. */
export function VictoryPicker() {
  const [chosen, setChosen] = useState<VictoryId>(loadVictory());
  const stop = useRef<() => void>(() => undefined);

  const play = (id: VictoryId, rare: boolean) => {
    stop.current();
    const style = VICTORY_STYLES.find((s) => s.id === id);
    if (style) stop.current = playNotes(style.notes(rare), style.wave === 'sine' ? 0.35 : 0.2, style.wave);
  };

  return (
    <fieldset>
      <legend>Victory sound</legend>
      <p class="note-soft">Plays when a new creature is revealed. Tap Play to listen, then pick one.</p>
      {VICTORY_STYLES.map((s) => (
        <div key={s.id} class="victory-row">
          <strong>{s.name}</strong>
          <p class="note-soft">{s.about}</p>
          <button class="chip" onClick={() => play(s.id, false)}>
            Play
          </button>
          <button class="chip" onClick={() => play(s.id, true)}>
            Play rare
          </button>
          <button
            class={chosen === s.id ? 'chip chip-on' : 'chip'}
            aria-pressed={chosen === s.id}
            onClick={() => {
              setChosen(s.id);
              saveVictory(s.id);
              play(s.id, false);
            }}
          >
            {chosen === s.id ? 'Chosen' : 'Use this one'}
          </button>
        </div>
      ))}
    </fieldset>
  );
}
