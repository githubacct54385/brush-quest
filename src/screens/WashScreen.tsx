import { useMemo, useState } from 'preact/hooks';
import { addDays } from '../core/dates';
import { clearWash, isWashed, setWash, washDaysThisWeek, washHistory, washOn, washStatus, type RealWash, type WashEntry, type WashKind, type WashSlot } from '../core/wash';

function dayLabel(date: string): string {
  const [y, m, d] = date.split('-').map(Number);
  return new Date(y, m - 1, d).toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' });
}

const kindLabel = (k: WashKind | null, slot: WashSlot): string =>
  k === 'bath' ? 'Bath' : k === 'shower' ? 'Shower' : k === 'later' ? (slot === 'night' ? 'Will do in the morning' : 'Put off to tomorrow') : '–';

export const STATUS_TEXT = {
  new: 'Nothing logged yet.',
  ok: 'All up to date. No bath or shower needed right now.',
  later: 'Planned for later. A bath or shower is still to do.',
  needed: 'A bath or shower is needed.',
} as const;

type View = 'menu' | 'kind-done' | 'when' | 'kind-now';

/** Tap-through bath and shower log for a grown-up. A night bath or shower covers the next morning. No rewards. */
export function WashScreen({
  entries,
  today,
  now,
  onChange,
  onBack,
}: {
  entries: readonly WashEntry[];
  today: string;
  now: Date;
  onChange: (next: WashEntry[]) => void;
  onBack: () => void;
}) {
  const [view, setView] = useState<View>('menu');
  const [kind, setKind] = useState<RealWash>('bath');
  const days = useMemo(() => washHistory(entries, today, 14), [entries, today]);
  const status = washStatus(entries, today);
  const slotNow: WashSlot = now.getHours() < 12 ? 'morning' : 'night';

  const save = (date: string, slot: WashSlot, k: WashKind) => {
    onChange(setWash(entries, date, slot, k));
    onBack();
  };

  const kindButtons = (onPick: (k: RealWash) => void) => (
    <div class="row">
      <button class="big" onClick={() => onPick('bath')}>Bath</button>
      <button class="big" onClick={() => onPick('shower')}>Shower</button>
    </div>
  );

  if (view === 'kind-done' || view === 'kind-now') {
    return (
      <section class="phone wash">
        <h1>{view === 'kind-now' ? 'Doing one now' : 'Which one was it?'}</h1>
        {kindButtons((k) => {
          if (view === 'kind-now') return save(today, slotNow, k);
          setKind(k);
          setView('when');
        })}
        <button class="big secondary" onClick={() => setView('menu')}>Back</button>
      </section>
    );
  }
  if (view === 'when') {
    return (
      <section class="phone wash">
        <h1>When was the {kind}?</h1>
        <button class="big" onClick={() => save(addDays(today, -1), 'night', kind)}>Last night</button>
        <button class="big" onClick={() => save(today, 'morning', kind)}>This morning</button>
        <button class="big" onClick={() => save(today, 'night', kind)}>Tonight</button>
        <button class="big secondary" onClick={() => setView('menu')}>Back</button>
      </section>
    );
  }

  return (
    <section class="phone wash">
      <h1>Bath or shower</h1>
      <p role="status" class={status === 'needed' ? 'notice' : undefined}>
        {STATUS_TEXT[status]}
        {entries.length > 0 && ` Washed on ${washDaysThisWeek(entries, today)} of the last 7 days.`}
      </p>
      <button class="big" onClick={() => setView('kind-done')}>Yes, one was done</button>
      <button class="big" onClick={() => setView('kind-now')}>He is doing one now</button>
      <button class="big secondary" onClick={() => save(today, 'night', 'later')}>I'll do it in the morning</button>
      <button class="big secondary" onClick={() => save(today, slotNow, 'later')}>No, I'll do it tomorrow</button>
      <p>A night bath or shower covers the next morning. No rewards, it is just a record.</p>
      <h2>Last 14 days</h2>
      {days.map((d) => (
        <div key={d.date} class="wash-day">
          <strong>{d.date === today ? 'Today' : dayLabel(d.date)}</strong>
          {(['night', 'morning'] as const).map((slot) => {
            const k = washOn(entries, d.date, slot);
            return (
              <div key={slot} class="row">
                <span>{slot === 'night' ? 'Night' : 'Morning'}: {kindLabel(k, slot)}</span>
                {slot === 'morning' && !isWashed(k) && d.morningStatus === 'covered' && <small>covered by the night before</small>}
                {k !== null && (
                  <button class="chip" aria-label={`Remove ${slot} entry for ${dayLabel(d.date)}`} onClick={() => onChange(clearWash(entries, d.date, slot))}>
                    Remove
                  </button>
                )}
              </div>
            );
          })}
        </div>
      ))}
      <button class="big secondary" onClick={onBack}>Back</button>
    </section>
  );
}
