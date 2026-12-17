import { useRef, useState } from 'preact/hooks';
import { Sound } from '../audio';
import { loadSound } from '../settings';
import { speak } from '../speech';

/** Grown-ups: play a chime and a spoken phrase so you can tell whether sound works on this phone. */
export function SoundTest() {
  const [result, setResult] = useState('');
  const sound = useRef<Sound | null>(null);

  const test = () => {
    sound.current?.close();
    const s = new Sound(loadSound());
    sound.current = s;
    s.unlock(); // inside the tap, so the phone allows sound
    s.cue({ type: 'done' });
    if (loadSound().voice) speak('Sound is working!');
    // Give the browser a moment to start the audio, then report what it says.
    setTimeout(() => {
      const state = s.state();
      setResult(
        state === 'running'
          ? 'You should hear a chime and a voice. If you hear nothing: turn the volume up, switch off the silent switch on the side of the phone, and try again.'
          : state === 'blocked'
            ? 'The phone is still blocking sound. Tap Test sound again, and check the volume and the silent switch.'
            : 'This browser cannot play sound.',
      );
    }, 600);
  };

  return (
    <>
      <h2>Test sound</h2>
      <button class="chip" onClick={test}>
        Test sound
      </button>
      {result && (
        <p role="status" class="note-soft">
          {result}
        </p>
      )}
    </>
  );
}
