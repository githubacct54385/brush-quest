import { useEffect, useRef } from 'preact/hooks';
import { CreatureArt } from '../art/CreatureArt';
import { AccessoryIcon, StickerIcon } from '../art/Collectibles';
import { ACCESSORY_KINDS, COLORS, STICKER_SHAPES } from '../core/collectibles';
import { FRIEND_CHAPTER_COUNT, chapterAt, chapterOfStep, lastDesignedStep, type Chapter, type Stop, type TrackState } from '../core/track';

/** Placeholder look for each kind of stop. Themed art comes later. */
function StopIcon({ stop, reached }: { stop: Stop; reached: boolean }) {
  // Each stop gets its own shape and colour so the track looks varied until themed art arrives.
  const colour = COLORS[stop.step % COLORS.length]?.hex ?? '#ffc83d';
  if (stop.kind === 'friend' && stop.creatureId) return <CreatureArt id={stop.creatureId} form={1} silhouette={!reached} />;
  if (stop.kind === 'sticker') return <StickerIcon shape={STICKER_SHAPES[stop.step % STICKER_SHAPES.length] ?? 'star'} hex={colour} label="" />;
  if (stop.kind === 'accessory') return <AccessoryIcon kind={ACCESSORY_KINDS[stop.step % ACCESSORY_KINDS.length] ?? 'bow'} hex={colour} label="" />;
  return <AccessoryIcon kind="crown" hex="#ffc83d" label="" />;
}

const stopLabel = (s: Stop): string =>
  s.kind === 'friend' ? 'a new friend' : s.kind === 'pack' ? 'a sticker and an accessory' : s.kind === 'sticker' ? 'a sticker' : 'an accessory';

function ChapterBlock({ chapter, steps }: { chapter: Chapter; steps: number }) {
  const days = Array.from({ length: chapter.length }, (_, i) => chapter.startStep + i);
  return (
    <li class="track-chapter" style={{ '--hue': String((chapter.index * 47 + 190) % 360) }}>
      <h3>
        {chapter.index + 1}. {chapter.name}
      </h3>
      <ol class="track-stops">
        {days.map((day) => {
          const stop = chapter.stops.find((s) => s.step === day);
          const reached = day <= steps;
          const here = day === steps;
          const cls = ['track-node', stop ? 'has-stop' : '', stop?.big ? 'big-stop' : '', reached ? 'reached' : '', here ? 'here' : ''].filter(Boolean).join(' ');
          return (
            <li key={day} class={cls} data-here={here ? 'true' : undefined} data-last-friend={chapter.index === FRIEND_CHAPTER_COUNT - 1 && stop?.big ? 'true' : undefined} aria-label={`Day ${day}${stop ? `: ${stopLabel(stop)}` : ''}${reached ? ', done' : ''}${here ? ', you are here' : ''}`}>
              <span class="track-day">{day}</span>
              {stop && (
                <span class="track-prize" aria-hidden="true">
                  <StopIcon stop={stop} reached={reached} />
                </span>
              )}
              {here && <span class="track-token" aria-hidden="true">🦷</span>}
            </li>
          );
        })}
      </ol>
    </li>
  );
}

/** How many chapters the strip draws: every designed one, one pack chapter after them, and always a couple ahead of him. */
export function chaptersToShow(currentChapterIndex: number): number {
  return Math.max(FRIEND_CHAPTER_COUNT + 1, currentChapterIndex + 3);
}

/** The scrolling rewards track. It shows the whole designed track, and opens scrolled to where he is. */
export function TrackStrip({ track }: { track: TrackState }) {
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const here = box.current?.querySelector('[data-here="true"]') ?? box.current?.querySelector('.track-node:not(.reached)');
    here?.scrollIntoView({ inline: 'center', block: 'nearest' });
  }, []);
  const jump = (selector: string) => box.current?.querySelector(selector)?.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' });
  const chapters = Array.from({ length: chaptersToShow(track.chapter.index) }, (_, i) => chapterAt(i));
  return (
    <div>
      <div class="row track-jump">
        <button class="chip" onClick={() => jump('[data-here="true"], .track-node:not(.reached)')}>
          Where I am
        </button>
        <button class="chip" onClick={() => jump('[data-last-friend="true"]')}>
          Last friend (day {lastDesignedStep()})
        </button>
      </div>
      <div class="track" ref={box} tabIndex={0} role="region" aria-label="Rewards track, scroll sideways">
        <ol class="track-chapters">
          {chapters.map((c) => (
            <ChapterBlock key={c.index} chapter={c} steps={track.steps} />
          ))}
          <li class="track-chapter track-more">
            <h3>And it keeps going</h3>
            <p>A new pack of a sticker and an accessory every 15 days, forever.</p>
          </li>
        </ol>
      </div>
    </div>
  );
}

/** One line for the home screen: rank and the next prize. */
export function MiniTrack({ track, onOpen }: { track: TrackState; onOpen: () => void }) {
  const days = track.daysToNextStop;
  return (
    <button class="mini-track" onClick={onOpen}>
      <strong>{track.rank.rank.name}</strong>
      <span>
        {days === 1 ? 'Next prize tomorrow if you brush!' : `Next prize in ${days} brushing days`} · {track.chapter.name}
      </span>
    </button>
  );
}

/** A few stops around where he is. The token slides from where it was to where it is now. */
export function TrackPeek({ track, movedFrom }: { track: TrackState; movedFrom: number }) {
  const first = Math.max(1, track.steps - 1);
  const nodes = Array.from({ length: 5 }, (_, i) => first + i);
  const chapterFor = (step: number) => chapterOfStep(step);
  const slide = track.steps > movedFrom && movedFrom >= first;
  return (
    <div class="track-peek" role="group" aria-label={`Track: day ${track.steps} of your journey. ${track.chapter.name}.`}>
      <ol>
        {nodes.map((step) => {
          const c = chapterFor(step);
          const stop = c.stops.find((s) => s.step === step);
          const here = step === track.steps;
          return (
            <li key={step} class={['track-node', stop ? 'has-stop' : '', stop?.big ? 'big-stop' : '', step <= track.steps ? 'reached' : '', here ? 'here' : ''].filter(Boolean).join(' ')}>
              <span class="track-day">{step}</span>
              {stop && (
                <span class="track-prize" aria-hidden="true">
                  <StopIcon stop={stop} reached={step <= track.steps} />
                </span>
              )}
              {here && (
                <span class={slide ? 'track-token track-slide' : 'track-token'} aria-hidden="true">
                  🦷
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </div>
  );
}
