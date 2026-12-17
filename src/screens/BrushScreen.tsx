import { useEffect, useRef, useState } from 'preact/hooks';
import { CountdownRing, MouthDiagram } from '../components';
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

export function BrushScreen({ onExit, totalSeconds = DEFAULT_TOTAL_SECONDS }: { onExit: () => void; totalSeconds?: number }) {
  const [session, setSession] = useState<Session>(() => startSession(createSession(totalSeconds)));
  const last = useRef(performance.now());

  const running = session.status === 'running';
  useEffect(() => {
    if (!running) return;
    last.current = performance.now();
    const id = setInterval(() => {
      const now = performance.now();
      const delta = now - last.current;
      last.current = now;
      setSession((s) => tickSession(s, delta).session);
    }, TICK_MS);
    return () => clearInterval(id);
  }, [running]);

  const quarter = currentQuarter(session);

  if (session.status === 'done') {
    return (
      <section class="phone brush">
        <h1>All done!</h1>
        <p>Great brushing. Your teeth are sparkling.</p>
        <button class="big" onClick={onExit}>
          Finish
        </button>
      </section>
    );
  }

  return (
    <section class="phone brush">
      <h2 class="quarter-label">{QUARTERS[quarter].label}</h2>
      <MouthDiagram active={quarter} />
      <CountdownRing progress={quarterProgress(session)} seconds={quarterSecondsLeft(session)} />
      <p class="dots" aria-label={`Part ${quarter + 1} of ${QUARTERS.length}`}>
        {QUARTERS.map((q, i) => (
          <span key={q.id} class={i <= quarter ? 'dot dot-on' : 'dot'} />
        ))}
      </p>
      {session.status === 'paused' ? (
        <div class="pause-panel">
          <p>Paused</p>
          <button class="big" onClick={() => setSession(resumeSession)}>
            Resume
          </button>
          <button class="big secondary" onClick={onExit}>
            Stop
          </button>
        </div>
      ) : (
        <button class="big secondary" onClick={() => setSession(pauseSession)}>
          Pause
        </button>
      )}
    </section>
  );
}
