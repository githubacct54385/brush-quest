import { useMemo, useRef, useState } from 'preact/hooks';
import { APP_NAME } from './appInfo';
import { Sound } from './audio';
import { computeProgress, type RewardEvent } from './core/rewards';
import {
  addBrush,
  loadData,
  localDateKey,
  nextFreeSlot,
  saveData,
  type BrushData,
} from './core/store';
import { BrushScreen } from './screens/BrushScreen';
import { CollectionScreen } from './screens/CollectionScreen';
import { GateScreen } from './screens/GateScreen';
import { ParentScreen } from './screens/ParentScreen';
import { HomeSummary } from './screens/HomeSummary';
import { ResultScreen } from './screens/ResultScreen';
import {
  loadSessionSeconds,
  loadSound,
  saveSessionSeconds,
  saveSound,
} from './settings';

type Screen = 'home' | 'brush' | 'result' | 'collection' | 'gate' | 'parent';

interface Result {
  events: RewardEvent[];
  saved: boolean;
  alreadyDone: boolean;
}

export function App() {
  const [screen, setScreen] = useState<Screen>('home');
  const [seconds, setSeconds] = useState(loadSessionSeconds);
  const [data, setData] = useState(loadData);
  const [result, setResult] = useState<Result | null>(null);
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

  const changeData = (next: BrushData) => {
    setData(next);
    saveData(next);
  };

  if (screen === 'brush' && sound.current) {
    const newest = progress.creatures[progress.creatures.length - 1];
    return <BrushScreen sound={sound.current} buddy={newest && { id: newest.id, form: newest.form }} totalSeconds={seconds} onExit={() => setScreen('home')} onComplete={completeBrush} />;
  }
  if (screen === 'gate') return <GateScreen onPass={() => setScreen('parent')} onBack={() => setScreen('home')} />;
  if (screen === 'parent') {
    return (
      <ParentScreen
        data={data}
        seconds={seconds}
        sound={soundOpts}
        onSeconds={(s) => {
          setSeconds(s);
          saveSessionSeconds(s);
        }}
        onSound={(s) => {
          setSoundOpts(s);
          saveSound(s);
        }}
        onData={changeData}
        onBack={() => setScreen('home')}
      />
    );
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
      <button class="link" onClick={() => setScreen('gate')}>
        Grown-ups
      </button>
    </main>
  );
}
