import { useState } from 'preact/hooks';
import { APP_NAME } from './appInfo';
import { BrushScreen } from './screens/BrushScreen';
import { SESSION_LENGTH_OPTIONS, formatLength, loadSessionSeconds, saveSessionSeconds } from './settings';

export function App() {
  const [screen, setScreen] = useState<'home' | 'brush'>('home');
  const [seconds, setSeconds] = useState(loadSessionSeconds);

  if (screen === 'brush') return <BrushScreen totalSeconds={seconds} onExit={() => setScreen('home')} />;

  return (
    <main class="phone">
      <h1>{APP_NAME}</h1>
      <p>Brush your teeth. Grow your creatures.</p>
      <button class="big" onClick={() => setScreen('brush')}>
        Brush
      </button>
      <fieldset class="length">
        <legend>Brush length (grown-ups)</legend>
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
    </main>
  );
}
