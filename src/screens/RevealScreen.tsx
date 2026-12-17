import { useEffect, useState } from 'preact/hooks';
import { CreatureArt } from '../art/CreatureArt';
import type { Reveal } from '../core/reveal';

/** One creature reveal: silhouette and drumroll, a flash, then the creature pops in. Skippable after a second. */
export function RevealScreen({ reveals, onDone }: { reveals: Reveal[]; onDone: () => void }) {
  const [index, setIndex] = useState(0);
  const [shown, setShown] = useState(false);
  const [canSkip, setCanSkip] = useState(false);
  const current = reveals[index];

  useEffect(() => {
    if (!current) return;
    setShown(false);
    setCanSkip(false);
    const skip = setTimeout(() => setCanSkip(true), current.skipAfterMs);
    const pop = setTimeout(() => setShown(true), current.suspenseMs);
    return () => {
      clearTimeout(skip);
      clearTimeout(pop);
    };
  }, [index, current]);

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
