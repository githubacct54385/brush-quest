import { useEffect, useState } from 'preact/hooks';
import { CreatureArt } from '../art/CreatureArt';
import { playNotes } from '../audio';
import type { Reveal } from '../core/reveal';
import { CONFETTI_COLORS, confettiPieces, drumrollNotes } from '../core/revealfx';
import { loadVictory, victoryStyle } from '../core/victory';

/** One creature reveal: silhouette and drumroll, a flash, then the creature pops in. Skippable after a second. */
export function RevealScreen({ reveals, sound, onDone }: { reveals: Reveal[]; sound: boolean; onDone: () => void }) {
  const [index, setIndex] = useState(0);
  const [shown, setShown] = useState(false);
  const [canSkip, setCanSkip] = useState(false);
  const current = reveals[index];

  useEffect(() => {
    if (!current) return;
    setShown(false);
    setCanSkip(false);
    const stopDrumroll = sound ? playNotes(drumrollNotes(current.suspenseMs), 0.25) : () => undefined;
    const skip = setTimeout(() => setCanSkip(true), current.skipAfterMs);
    const pop = setTimeout(() => setShown(true), current.suspenseMs);
    return () => {
      clearTimeout(skip);
      clearTimeout(pop);
      stopDrumroll();
    };
  }, [index, current, sound]);

  useEffect(() => {
    if (!shown || !current || !sound) return;
    const style = victoryStyle(loadVictory());
    return playNotes(style.notes(current.rare), style.wave === 'sine' ? 0.35 : 0.2, style.wave);
  }, [shown, current, sound]);

  useEffect(() => {
    if (!current) onDone();
  }, [current, onDone]);

  if (!current) return null;
  const next = () => (index + 1 < reveals.length ? setIndex(index + 1) : onDone());

  return (
    <section class={current.rare ? 'phone reveal reveal-rare' : 'phone reveal'} aria-live="polite">
      <h1>{shown ? current.cheer : 'Something is happening...'}</h1>
      <div class={shown ? 'reveal-stage reveal-pop' : 'reveal-stage reveal-wait'}>
        {shown && <div class="reveal-flash" aria-hidden="true" />}
        {shown && (
          <div class="confetti" aria-hidden="true">
            {confettiPieces(current.rare).map((p, i) => (
              <span
                key={i}
                style={{
                  left: `${p.left}%`,
                  background: CONFETTI_COLORS[p.color] ?? '#fff',
                  animationDelay: `${p.delay}s`,
                  animationDuration: `${p.duration}s`,
                  rotate: `${p.rotate}deg`,
                }}
              />
            ))}
          </div>
        )}
        <CreatureArt id={current.creatureId} form={current.form} silhouette={!shown} />
      </div>
      {shown && <p class="reveal-name">{current.name}</p>}
      {shown ? (
        <button class="big" onClick={next}>
          {index + 1 < reveals.length ? 'Next' : 'Yay!'}
        </button>
      ) : (
        <button class="link" disabled={!canSkip} onClick={() => setShown(true)}>
          Skip
        </button>
      )}
    </section>
  );
}
