import { useState } from 'preact/hooks';
import { APP_NAME } from './appInfo';
import { BrushScreen } from './screens/BrushScreen';

export function App() {
  const [screen, setScreen] = useState<'home' | 'brush'>('home');

  if (screen === 'brush') return <BrushScreen onExit={() => setScreen('home')} />;

  return (
    <main class="phone">
      <h1>{APP_NAME}</h1>
      <p>Brush your teeth. Grow your creatures.</p>
      <button class="big" onClick={() => setScreen('brush')}>
        Brush
      </button>
    </main>
  );
}
