import { useMemo } from 'preact/hooks';
import { needsWashToday, washDaysThisWeek, washHistory, washOn, type WashEntry, type WashKind, type WashSlot, toggleWash } from '../core/wash';

function dayLabel(date: string): string {
  const [y, m, d] = date.split('-').map(Number);
  return new Date(y, m - 1, d).toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' });
}

const KINDS: { kind: WashKind; label: string }[] = [
  { kind: 'bath', label: 'Bath' },
  { kind: 'shower', label: 'Shower' },
];

/** Grown-ups only: log baths and showers, night and morning, and see the last two weeks. No rewards. */
export function WashScreen({
  entries,
  today,
  onChange,
  onBack,
}: {
  entries: readonly WashEntry[];
  today: string;
  onChange: (next: WashEntry[]) => void;
  onBack: () => void;
}) {
  const days = useMemo(() => washHistory(entries, today, 14), [entries, today]);
  const flagged = needsWashToday(entries, today);
  const set = (date: string, slot: WashSlot, kind: WashKind) => onChange(toggleWash(entries, date, slot, kind));

  const row = (date: string, slot: WashSlot, note: string | null) => (
    <div class="row" role="group" aria-label={`${dayLabel(date)} ${slot}`}>
      <span>{slot === 'night' ? 'Night' : 'Morning'}</span>
      {KINDS.map(({ kind, label }) => {
        const on = washOn(entries, date, slot) === kind;
        return (
          <button key={kind} class={on ? 'chip chip-on' : 'chip'} aria-pressed={on} onClick={() => set(date, slot, kind)}>
            {label}
          </button>
        );
      })}
      {note && <small>{note}</small>}
    </div>
  );

  return (
    <section class="phone">
      <h1>Bath and shower log</h1>
      <p>For grown-ups. A bath or shower at night covers the next morning. No rewards, it is just a record.</p>
      <p role="status" class={flagged ? 'notice' : undefined}>
        {flagged
          ? 'Nothing logged for last night or this morning, so he needs a bath or shower today.'
          : entries.length === 0
            ? 'Nothing logged yet. Tap Bath or Shower below.'
            : `Washed on ${washDaysThisWeek(entries, today)} of the last 7 days.`}
      </p>
      {days.map((d) => (
        <div key={d.date}>
          <h2>{d.date === today ? 'Today' : dayLabel(d.date)}</h2>
          {row(d.date, 'night', null)}
          {row(d.date, 'morning', !d.morning && d.morningStatus === 'covered' ? 'Covered by the night before' : !d.morning && d.morningStatus === 'needed' && d.date !== today && entries.length > 0 ? 'Nothing logged' : null)}
        </div>
      ))}
      <button class="big secondary" onClick={onBack}>
        Back
      </button>
    </section>
  );
}
