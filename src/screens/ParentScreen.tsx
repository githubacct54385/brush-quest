import { removeBathroomDays, type BathroomData } from '../core/bathroom';
import { useState } from 'preact/hooks';
import type { MotionSetting } from '../core/motion';
import { AudioDebug } from './AudioDebug';
import { SoundTest } from './SoundTest';
import { VictoryPicker } from './VictoryPicker';
import { VoicePicker } from './VoicePicker';
import { ImportError, addBrush, daySummaries, exportData, importData, localDateKey, removeDays, type BrushData } from '../core/store';
import type { Slot } from '../core/rewards';
import { RAMP_EVERY_DAYS, SIDE_OPTIONS, totalSeconds, type LengthSettings } from '../core/length';
import { formatSide, type SoundSettings } from '../settings';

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
  length,
  side,
  sound,
  bathroom,
  onBathroom,
  motion,
  onMotion,
  onLength,
  onSound,
  onData,
  onWipe,
  onBack,
}: {
  data: BrushData;
  length: LengthSettings;
  side: number;
  sound: SoundSettings;
  bathroom: BathroomData;
  motion: MotionSetting;
  onMotion: (m: MotionSetting) => void;
  onBathroom: (b: BathroomData) => void;
  onLength: (l: LengthSettings) => void;
  onSound: (s: SoundSettings) => void;
  onData: (d: BrushData) => void;
  /** Deletes everything stored on the device (brushes, bathroom, dress-up and all settings). */
  onWipe: () => void;
  onBack: () => void;
}) {
  const [selected, setSelected] = useState<string[]>([]);
  const [confirm, setConfirm] = useState<Confirm>(null);
  const [wipes, setWipes] = useState(0);
  const [message, setMessage] = useState('');
  const [addDate, setAddDate] = useState(localDateKey(new Date()));
  const days = daySummaries(data);
  const today = localDateKey(new Date());

  const toggle = (date: string) =>
    setSelected((s) => (s.includes(date) ? s.filter((d) => d !== date) : [...s, date]));

  const deleteSelected = () => {
    onData(removeDays(data, selected));
    onBathroom(removeBathroomDays(bathroom, selected));
    setMessage(`Deleted ${selected.length} ${selected.length === 1 ? 'day' : 'days'}.`);
    setSelected([]);
    setConfirm(null);
  };

  const deleteAll = () => {
    onWipe();
    setWipes((n) => n + 1);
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
        <legend>Seconds each side</legend>
        {SIDE_OPTIONS.map((s) => (
          <button
            key={s}
            class={s === length.sideSeconds ? 'chip chip-on' : 'chip'}
            aria-pressed={s === length.sideSeconds}
            onClick={() => onLength({ ...length, sideSeconds: s, rampStart: length.ramp ? today : null })}
          >
            {formatSide(s)}
          </button>
        ))}
      </fieldset>
      <p class="hint">
        Four sides. 30 seconds each is the full 2 minutes dentists recommend. Start short and build up.
      </p>
      <div class="row">
        <button
          class={length.ramp ? 'chip chip-on' : 'chip'}
          aria-pressed={length.ramp}
          onClick={() => onLength({ ...length, ramp: !length.ramp, rampStart: length.ramp ? null : today })}
        >
          Grow longer automatically
        </button>
      </div>
      <p class="hint">
        {length.ramp
          ? `Adds a step every ${RAMP_EVERY_DAYS} full days (both brushes). Missing a day only slows it down. Right now: ${side} seconds each side (${totalSeconds(side)} in all).`
          : `Off. Brushing stays at ${length.sideSeconds} seconds each side until you change it.`}
      </p>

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

      <SoundTest />
      <VictoryPicker />
      <AudioDebug />

      <fieldset class="length">
        <legend>Animations</legend>
        <button class={motion === 'auto' ? 'chip chip-on' : 'chip'} aria-pressed={motion === 'auto'} onClick={() => onMotion('auto')}>
          Follow my phone
        </button>
        <button class={motion === 'on' ? 'chip chip-on' : 'chip'} aria-pressed={motion === 'on'} onClick={() => onMotion('on')}>
          Always on
        </button>
      </fieldset>
      <p>
        "Follow my phone" turns animations off if the phone has Reduce Motion (iPhone) or Remove animations (Android)
        switched on in its accessibility settings.
      </p>

      <VoicePicker key={wipes} />

      <h2>Bathroom mode</h2>
      <p>
        Private and stored only on this device. It is left out of backups and never counts toward streaks.
        {bathroom.entries.length > 0 &&
          ` Recent helper levels: ${bathroom.entries.slice(-7).map((e) => e.level).join(', ')}.`}
      </p>
      <button
        class={bathroom.enabled ? 'chip chip-on' : 'chip'}
        aria-pressed={bathroom.enabled}
        onClick={() => onBathroom({ ...bathroom, enabled: !bathroom.enabled })}
      >
        {bathroom.enabled ? 'On' : 'Off'}
      </button>
      <p class="note-soft">
        Brush Quest is a habit helper, not medical advice. If you have any worries about your child's teeth or
        bathroom habits, please talk to your dentist or pediatrician.
      </p>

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
            Delete {selected.length} {selected.length === 1 ? 'day' : 'days'} of brushing, and any bathroom entries on those days? His streak and friends are recalculated from what is left.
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
        <button class="chip" onClick={() => download('brush-quest-backup.json', exportData(data, totalSeconds(side)))}>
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
          <p>
            Delete everything stored on this device: every brush, friend, sticker and accessory, the bathroom log, and your
            settings (length, sound, voice)? This cannot be undone. Save a backup first if you may want the brushing back;
            the backup does not include the bathroom log or settings.
          </p>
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
