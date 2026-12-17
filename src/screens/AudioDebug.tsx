import { useState } from 'preact/hooks';
import { audioLog, clearAudioLog } from '../core/audiolog';

/** Grown-ups: what the audio did during the last brush. Stays on this phone and is lost when the app closes. */
export function AudioDebug() {
  const [lines, setLines] = useState<string[]>(audioLog());
  return (
    <details>
      <summary>Sound log (for troubleshooting)</summary>
      <p class="note-soft">Brush once, then open this and tap Refresh. Nothing is saved or sent anywhere.</p>
      <button class="chip" onClick={() => setLines(audioLog())}>
        Refresh
      </button>
      <button
        class="chip"
        onClick={() => {
          clearAudioLog();
          setLines([]);
        }}
      >
        Clear
      </button>
      <pre class="audio-log">{lines.length ? lines.join('\n') : 'Nothing logged yet.'}</pre>
    </details>
  );
}
