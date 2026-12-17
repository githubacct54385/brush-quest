import { useEffect, useRef, useState } from 'preact/hooks';
import type { Sound } from '../audio';
import { Buddy, CountdownRing, MouthDiagram } from '../components';
import { encouragement } from '../core/encouragement';
import {
  DEFAULT_TOTAL_SECONDS,
  QUARTERS,
  createSession,
  currentQuarter,
  pauseSession,
  quarterProgress,
  quarterSecondsLeft,
  resumeSession,
  startSession,
  tickSession,
  type Session,
} from '../core/session';

const TICK_MS = 100;

export function BrushScreen({
  sound,
  buddy,
  onExit,
  onComplete,
  totalSeconds = DEFAULT_TOTAL_SECONDS,
}: {
  sound: Sound;
  buddy?: { id: string; form: 1 | 2 | 3 };
  onExit: () => void;
  onComplete: () => void;
  totalSeconds?: number;
}) {
  const [session, setSession] = useState<Session>(() => startSession(createSession(totalSeconds)));
  const [message, setMessage] = useState('');
  const [muted, setMuted] = useState(sound.muted);
  const live = useRef(session);
  const last = useRef(performance.now());

  const update = (s: Session) => {
    live.current = s;
    setSession(s);
  };

  const running = session.status === 'running';
  useEffect(() => {
    if (!running) return;
    last.current = performance.now();
    const id = setInterval(() => {
      const now = performance.now();
      const delta = now - last.current;
      last.current = now;
      const r = tickSession(live.current, delta);
      update(r.session);
      sound.setQuarter(currentQuarter(r.session));
      for (const cue of r.cues) {
        sound.cue(cue);
        const text = encouragement(cue);
        if (text) setMessage(text);
      }
    }, TICK_MS);
    return () => clearInterval(id);
  }, [running]);

  useEffect(() => {
    sound.startMusic();
    return () => sound.close();
  }, []);

  const done = session.status === 'done';
  useEffect(() => {
    if (done) {
      sound.stopMusic();
      onComplete();
    }
  }, [done]);
  if (done) return null;

  const pause = () => {
    update(pauseSession(live.current));
    sound.suspend();
  };
  const resume = () => {
    update(resumeSession(live.current));
    sound.resume();
  };
  const toggleMute = () => {
    sound.setMuted(!sound.muted);
    setMuted(sound.muted);
  };

  const quarter = currentQuarter(session);
  return (
    <section class="phone brush">
      <div class="bubbles" aria-hidden="true">
        <span class="bubble b1" />
        <span class="bubble b2" />
        <span class="bubble b3" />
      </div>
      <button class="mute" aria-pressed={muted} onClick={toggleMute}>
        {muted ? 'Sound off' : 'Sound on'}
      </button>
      <h2 class="quarter-label">{QUARTERS[quarter].label}</h2>
      <MouthDiagram active={quarter} />
      <CountdownRing progress={quarterProgress(session)} seconds={quarterSecondsLeft(session)} />
      <p class="dots" aria-label={`Part ${quarter + 1} of ${QUARTERS.length}`}>
        {QUARTERS.map((q, i) => (
          <span key={q.id} class={i <= quarter ? 'dot dot-on' : 'dot'} />
        ))}
      </p>
      <Buddy creature={buddy} message={session.status === 'paused' ? 'Take your time!' : message} />
      {session.status === 'paused' ? (
        <div class="pause-panel">
          <p>Paused</p>
          <button class="big" onClick={resume}>
            Resume
          </button>
          <button class="big secondary" onClick={onExit}>
            Stop
          </button>
        </div>
      ) : (
        <button class="big secondary" onClick={pause}>
          Pause
        </button>
      )}
    </section>
  );
}
