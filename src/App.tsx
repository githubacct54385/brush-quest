import { useMemo, useRef, useState } from 'preact/hooks';
import { APP_NAME } from './appInfo';
import { Sound } from './audio';
import { computeProgress, type RewardEvent } from './core/rewards';
import {
  ImportError,
  addBrush,
  exportData,
  importData,
  loadData,
  localDateKey,
  nextFreeSlot,
  saveData,
} from './core/store';
import { BrushScreen } from './screens/BrushScreen';
import { CollectionScreen } from './screens/CollectionScreen';
import { HomeSummary } from './screens/HomeSummary';
import { ResultScreen } from './screens/ResultScreen';
import {
  SESSION_LENGTH_OPTIONS,
  formatLength,
  loadSessionSeconds,
  loadSound,
  saveSessionSeconds,
  saveSound,
} from './settings';

type Screen = 'home' | 'brush' | 'result' | 'collection';

interface Result {
  events: RewardEvent[];
  saved: boolean;
  alreadyDone: boolean;
}

function download(filename: string, text: string) {
  const url = URL.createObjectURL(new Blob([text], { type: 'application/json' }));
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

export function App() {
  const [screen, setScreen] = useState<Screen>('home');
  const [seconds, setSeconds] = useState(loadSessionSeconds);
  const [data, setData] = useState(loadData);
  const [result, setResult] = useState<Result | null>(null);
  const [message, setMessage] = useState('');
  const [soundOpts, setSoundOpts] = useState(loadSound);
  const sound = useRef<Sound | null>(null);

  // Created from the Brush tap, because phones only allow audio after a tap.
  const startBrush = () => {
    sound.current = new Sound(soundOpts);
    sound.current.unlock();
    setScreen('brush');
  };

  const today = localDateKey(new Date());
  const progress = useMemo(() => computeProgress(data.log, today), [data, today]);

  const completeBrush = () => {
    const now = new Date();
    const entry = nextFreeSlot(data, now);
    if (!entry) {
      setResult({ events: [], saved: true, alreadyDone: true });
      setScreen('result');
      return;
    }
    const before = computeProgress(data.log, entry.date);
    const next = addBrush(data, entry);
    const after = computeProgress(next.log, entry.date);
    const saved = saveData(next);
    setData(next);
    setResult({ events: after.events.slice(before.events.length), saved, alreadyDone: false });
    setScreen('result');
  };

  const onImport = async (e: Event) => {
    const input = e.target as HTMLInputElement;
    const file = input.files?.[0];
    input.value = '';
    if (!file) return;
    try {
      const imported = importData(await file.text());
      setData(imported);
      saveData(imported);
      setMessage('Backup loaded.');
    } catch (err) {
      setMessage(err instanceof ImportError ? err.message : 'Could not read that file.');
    }
  };

  if (screen === 'brush' && sound.current) {
    const newest = progress.creatures[progress.creatures.length - 1];
    return <BrushScreen sound={sound.current} buddy={newest && { id: newest.id, form: newest.form }} totalSeconds={seconds} onExit={() => setScreen('home')} onComplete={completeBrush} />;
  }
  if (screen === 'collection') return <CollectionScreen progress={progress} onBack={() => setScreen('home')} />;
  if (screen === 'result' && result) {
    return <ResultScreen {...result} onDone={() => setScreen('home')} />;
  }

  return (
    <main class="phone">
      <h1>{APP_NAME}</h1>
      <p>Brush your teeth. Grow your creatures.</p>
      <button class="big" onClick={startBrush}>
        Brush
      </button>
      <HomeSummary progress={progress} onCollection={() => setScreen('collection')} />
      <details class="grownups">
        <summary>Grown-ups</summary>
        <fieldset class="length">
          <legend>Brush length</legend>
          {SESSION_LENGTH_OPTIONS.map((s) => (
            <button
              key={s}
              class={s === seconds ? 'chip chip-on' : 'chip'}
              aria-pressed={s === seconds}
              onClick={() => {
                setSeconds(s);
                saveSessionSeconds(s);
              }}
            >
              {formatLength(s)}
            </button>
          ))}
        </fieldset>
        <fieldset class="length">
          <legend>Sound</legend>
          {(['music', 'voice'] as const).map((k) => (
            <button
              key={k}
              class={soundOpts[k] ? 'chip chip-on' : 'chip'}
              aria-pressed={soundOpts[k]}
              onClick={() => {
                const next = { ...soundOpts, [k]: !soundOpts[k] };
                setSoundOpts(next);
                saveSound(next);
              }}
            >
              {k === 'music' ? 'Music' : 'Voice'}
            </button>
          ))}
        </fieldset>
        <div class="backup">
          <p>Backup stays on this device unless you save the file somewhere.</p>
          <button class="chip" onClick={() => download('brush-quest-backup.json', exportData(data, seconds))}>
            Save backup
          </button>
          <label class="chip">
            Load backup
            <input type="file" accept="application/json,.json" hidden onChange={onImport} />
          </label>
          {message && <p role="status">{message}</p>}
        </div>
      </details>
    </main>
  );
}
