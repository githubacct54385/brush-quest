import { useState } from 'preact/hooks';
import { ImportError, addBrush, clearAll, daySummaries, exportData, importData, localDateKey, removeDays, type BrushData } from '../core/store';
import type { Slot } from '../core/rewards';
import { SESSION_LENGTH_OPTIONS, formatLength, type SoundSettings } from '../settings';

function download(filename: string, text: string) {
  const url = URL.createObjectURL(new Blob([text], { type: 'application/json' }));
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

function dayLabel(date: string): string {
  const [y, m, d] = date.split('-').map(Number);
  return new Date(y, m - 1, d).toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' });
}

type Confirm = null | 'selected' | 'all';

export function ParentScreen({
  data,
  seconds,
  sound,
  onSeconds,
  onSound,
  onData,
  onBack,
}: {
  data: BrushData;
  seconds: number;
  sound: SoundSettings;
  onSeconds: (s: number) => void;
  onSound: (s: SoundSettings) => void;
  onData: (d: BrushData) => void;
  onBack: () => void;
}) {
  const [selected, setSelected] = useState<string[]>([]);
  const [confirm, setConfirm] = useState<Confirm>(null);
  const [message, setMessage] = useState('');
  const [addDate, setAddDate] = useState(localDateKey(new Date()));
  const days = daySummaries(data);
  const today = localDateKey(new Date());

  const toggle = (date: string) =>
    setSelected((s) => (s.includes(date) ? s.filter((d) => d !== date) : [...s, date]));

  const deleteSelected = () => {
    onData(removeDays(data, selected));
    setMessage(`Deleted ${selected.length} ${selected.length === 1 ? 'day' : 'days'}.`);
    setSelected([]);
    setConfirm(null);
  };

  const deleteAll = () => {
    onData(clearAll());
    setMessage('All data deleted.');
    setSelected([]);
    setConfirm(null);
  };

  const add = (slot: Slot) => {
    if (!addDate || addDate > today) {
      setMessage('Pick today or an earlier day.');
      return;
    }
    onData(addBrush(data, { date: addDate, slot }));
    setMessage('Brush added.');
  };

  const onImport = async (e: Event) => {
    const input = e.target as HTMLInputElement;
    const file = input.files?.[0];
    input.value = '';
    if (!file) return;
    try {
      onData(importData(await file.text()));
      setMessage('Backup loaded.');
    } catch (err) {
      setMessage(err instanceof ImportError ? err.message : 'Could not read that file.');
    }
  };

  return (
    <section class="phone parent">
      <h1>Grown-ups</h1>
      {message && <p role="status" class="status">{message}</p>}

      <fieldset class="length">
        <legend>Brush length</legend>
        {SESSION_LENGTH_OPTIONS.map((s) => (
          <button key={s} class={s === seconds ? 'chip chip-on' : 'chip'} aria-pressed={s === seconds} onClick={() => onSeconds(s)}>
            {formatLength(s)}
          </button>
        ))}
      </fieldset>

      <fieldset class="length">
        <legend>Sound</legend>
        {(['music', 'voice'] as const).map((k) => (
          <button
            key={k}
            class={sound[k] ? 'chip chip-on' : 'chip'}
            aria-pressed={sound[k]}
            onClick={() => onSound({ ...sound, [k]: !sound[k] })}
          >
            {k === 'music' ? 'Music' : 'Voice'}
          </button>
        ))}
      </fieldset>

      <h2>Brush days</h2>
      {days.length === 0 ? (
        <p>No brushes saved yet.</p>
      ) : (
        <ul class="days">
          {days.map((d) => (
            <li key={d.date}>
              <label>
                <input type="checkbox" checked={selected.includes(d.date)} onChange={() => toggle(d.date)} />
                <span class="day-name">{dayLabel(d.date)}</span>
                <span class="day-slots">
                  {d.morning ? 'Morning' : '—'} · {d.evening ? 'Evening' : '—'}
                </span>
              </label>
            </li>
          ))}
        </ul>
      )}
      {days.length > 0 && (
        <div class="row">
          <button class="chip" onClick={() => setSelected(days.map((d) => d.date))}>
            Select all
          </button>
          <button class="chip" onClick={() => setSelected([])} disabled={selected.length === 0}>
            Clear
          </button>
          <button class="chip danger" onClick={() => setConfirm('selected')} disabled={selected.length === 0}>
            Delete selected ({selected.length})
          </button>
        </div>
      )}
      {confirm === 'selected' && (
        <div class="confirm" role="alertdialog" aria-label="Confirm delete">
          <p>
            Delete {selected.length} {selected.length === 1 ? 'day' : 'days'} of brushing? His streak and friends are recalculated from what is left.
            This cannot be undone.
          </p>
          <button class="chip danger" onClick={deleteSelected}>
            Yes, delete
          </button>
          <button class="chip" onClick={() => setConfirm(null)}>
            Cancel
          </button>
        </div>
      )}

      <h2>Add a brush</h2>
      <p class="hint">For a brush done without the timer.</p>
      <div class="row">
        <input type="date" value={addDate} max={today} onInput={(e) => setAddDate((e.target as HTMLInputElement).value)} />
        <button class="chip" onClick={() => add('morning')}>
          Morning
        </button>
        <button class="chip" onClick={() => add('evening')}>
          Evening
        </button>
      </div>

      <h2>Backup</h2>
      <p class="hint">Backups stay on this device unless you save the file somewhere.</p>
      <div class="row">
        <button class="chip" onClick={() => download('brush-quest-backup.json', exportData(data, seconds))}>
          Save backup
        </button>
        <label class="chip">
          Load backup
          <input type="file" accept="application/json,.json" hidden onChange={onImport} />
        </label>
      </div>

      <h2>Delete everything</h2>
      <button class="chip danger" onClick={() => setConfirm('all')} disabled={days.length === 0}>
        Delete all data
      </button>
      {confirm === 'all' && (
        <div class="confirm" role="alertdialog" aria-label="Confirm delete all">
          <p>Delete every brush, friend and reward? This cannot be undone. Save a backup first if you may want it back.</p>
          <button class="chip danger" onClick={deleteAll}>
            Yes, delete everything
          </button>
          <button class="chip" onClick={() => setConfirm(null)}>
            Cancel
          </button>
        </div>
      )}

      <button class="big" onClick={onBack}>
        Back
      </button>
    </section>
  );
}
