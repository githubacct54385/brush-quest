import { useMemo, useState } from 'preact/hooks';
import { addDays } from '../core/dates';
import { clearWash, isWashed, setWash, washHistory, washOn, washStatus, type RealWash, type WashEntry, type WashKind, type WashSlot } from '../core/wash';

const parseDay = (date: string): Date => {
  const [y, m, d] = date.split('-').map(Number);
  return new Date(y, m - 1, d);
};
const dayLabel = (date: string): string => parseDay(date).toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' });
const weekday = (date: string): string => parseDay(date).toLocaleDateString(undefined, { weekday: 'short' });

const SLOTS: readonly WashSlot[] = ['morning', 'night'];
const slotName = (slot: WashSlot): string => (slot === 'morning' ? 'Morning' : 'Evening');
const kindName = (k: WashKind): string => (k === 'bath' ? 'Bath' : k === 'shower' ? 'Shower' : 'Put off');

export const STATUS_TEXT = {
  new: 'Nothing logged yet.',
  ok: 'All up to date. No bath or shower needed right now.',
  later: 'Planned for later. A bath or shower is still to do.',
  needed: 'A bath or shower is needed.',
} as const;

/** A tub for a bath, a showerhead for a shower, a dashed ring for none. */
function WashIcon({ kind }: { kind: WashKind | null }) {
  return (
    <svg class="wash-icon" viewBox="0 0 32 32" aria-hidden="true">
      {kind === 'bath' ? (
        <>
          <path d="M3 16h26v3a8 8 0 0 1-8 8H11a8 8 0 0 1-8-8z" fill="#2b6a86" />
          <path d="M8 16V8a3.5 3.5 0 0 1 7 0" fill="none" stroke="#2b6a86" stroke-width="2.5" stroke-linecap="round" />
          <path d="M9 27l-2 3M23 27l2 3" stroke="#2b6a86" stroke-width="2.5" stroke-linecap="round" />
        </>
      ) : kind === 'shower' ? (
        <>
          <path d="M7 30V7a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v3" fill="none" stroke="#0b7f8f" stroke-width="2.5" stroke-linecap="round" />
          <path d="M13 17a8 8 0 0 1 16 0z" fill="#0b7f8f" />
          <path d="M15 21l-1 3M21 21v4M27 21l1 3M18 27l-.5 3M24 27l.5 3" stroke="#0b7f8f" stroke-width="2.5" stroke-linecap="round" />
        </>
      ) : (
        <circle cx="16" cy="16" r="6" fill="none" stroke="#9ab4c0" stroke-width="1.5" stroke-dasharray="3 3" />
      )}
    </svg>
  );
}

/** Bath and shower log for a grown-up: log one, put it off when one is due, and see the last week. No rewards. */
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
  const [picking, setPicking] = useState(false);
  const [earlier, setEarlier] = useState(false);
  const [openDay, setOpenDay] = useState<string | null>(null);
  // Oldest first, so today sits on the right like a calendar row.
  const days = useMemo(() => washHistory(entries, today, 7).reverse(), [entries, today]);
  const status = washStatus(entries, today);
  const slotNow: WashSlot = now.getHours() < 12 ? 'morning' : 'night';
  // The one half-day before this one: last night, or this morning.
  const before = slotNow === 'morning' ? { date: addDays(today, -1), slot: 'night' as const, name: 'last night' } : { date: today, slot: 'morning' as const, name: 'this morning' };
  const when = earlier ? before : { date: today, slot: slotNow };

  const save = (date: string, slot: WashSlot, k: WashKind) => {
    onChange(setWash(entries, date, slot, k));
    onBack();
  };

  if (picking) {
    const there = washOn(entries, when.date, when.slot);
    const pick = (k: RealWash) => save(when.date, when.slot, k);
    return (
      <section class="phone wash">
        <h1>{earlier ? `Which one ${before.name}?` : 'Which one was it?'}</h1>
        <div class="row">
          <button class="big" onClick={() => pick('bath')}>Bath</button>
          <button class="big" onClick={() => pick('shower')}>Shower</button>
        </div>
        {isWashed(there) && <p>This replaces the {there} already logged for that time.</p>}
        <button class="link" onClick={() => setEarlier(!earlier)}>
          {earlier ? 'No, it was just now' : `It was ${before.name}`}
        </button>
        <button
          class="big secondary"
          onClick={() => {
            setPicking(false);
            setEarlier(false);
          }}
        >
          Back
        </button>
      </section>
    );
  }

  const open = days.find((d) => d.date === openDay);

  return (
    <section class="phone wash">
      <h1>Bath or shower</h1>
      <p role="status" class={status === 'needed' ? 'notice' : undefined}>
        {STATUS_TEXT[status]}
      </p>
      <button class="big" onClick={() => setPicking(true)}>Just had one</button>
      {status === 'needed' && (
        <button class="big secondary" onClick={() => save(today, slotNow, 'later')}>He'll do it tomorrow</button>
      )}
      <h2>Last 7 days</h2>
      <div class="wash-week">
        {days.map((d) => (
          <button
            key={d.date}
            class={d.date === today ? 'wash-cell wash-cell-today' : 'wash-cell'}
            aria-expanded={openDay === d.date}
            aria-label={`${dayLabel(d.date)}: ${SLOTS.map((s) => `${slotName(s).toLowerCase()} ${isWashed(d[s]) ? d[s] : 'none'}`).join(', ')}`}
            onClick={() => setOpenDay(openDay === d.date ? null : d.date)}
          >
            <span>{d.date === today ? 'Today' : weekday(d.date)}</span>
            {SLOTS.map((s) => (
              <WashIcon key={s} kind={isWashed(d[s]) ? d[s] : null} />
            ))}
          </button>
        ))}
      </div>
      <p class="wash-key">
        <WashIcon kind="bath" /> Bath <WashIcon kind="shower" /> Shower. Morning on top, evening below. Tap a day for details.
      </p>
      {open && (
        <div class="wash-detail">
          <strong>{dayLabel(open.date)}</strong>
          {open.morning === null && open.night === null && <p>Nothing logged.</p>}
          {SLOTS.map((s) => {
            const k = open[s];
            return (
              k !== null && (
                <div key={s} class="wash-entry">
                  <span>
                    {slotName(s)}: {kindName(k)}
                  </span>
                  <button class="chip" aria-label={`Remove ${slotName(s).toLowerCase()} entry for ${dayLabel(open.date)}`} onClick={() => onChange(clearWash(entries, open.date, s))}>
                    Remove
                  </button>
                </div>
              )
            );
          })}
        </div>
      )}
      <button class="big secondary" onClick={onBack}>Back</button>
    </section>
  );
}
