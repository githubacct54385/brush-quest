import { describe, expect, it } from 'vitest';
import {
  createSession,
  currentQuarter,
  overallProgress,
  pauseSession,
  quarterProgress,
  quarterSecondsLeft,
  restartSession,
  resumeSession,
  startSession,
  tickSession,
  MAX_TICK_MS,
  type Session,
  type SessionCue,
} from './session';

/** Runs the session for `ms` in 100 ms ticks and collects every cue. */
function run(s: Session, ms: number): { session: Session; cues: SessionCue[] } {
  const cues: SessionCue[] = [];
  let session = s;
  for (let t = 0; t < ms; t += 100) {
    const r = tickSession(session, 100);
    session = r.session;
    cues.push(...r.cues);
  }
  return { session, cues };
}

describe('createSession', () => {
  it('defaults to 2 minutes, idle', () => {
    const s = createSession();
    expect(s).toEqual({ status: 'idle', totalMs: 120000, elapsedMs: 0 });
  });
  it('rejects nonsense lengths', () => {
    expect(() => createSession(0)).toThrow(RangeError);
    expect(() => createSession(-5)).toThrow(RangeError);
    expect(() => createSession(NaN)).toThrow(RangeError);
    expect(() => createSession(20)).toThrow(RangeError);
  });
});

describe('state transitions', () => {
  it('only moves idle -> running -> paused -> running', () => {
    const idle = createSession();
    expect(pauseSession(idle).status).toBe('idle');
    expect(resumeSession(idle).status).toBe('idle');
    const running = startSession(idle);
    expect(running.status).toBe('running');
    expect(startSession(running)).toBe(running);
    const paused = pauseSession(running);
    expect(paused.status).toBe('paused');
    expect(resumeSession(paused).status).toBe('running');
  });
  it('does not tick unless running', () => {
    const idle = createSession();
    expect(tickSession(idle, 100).session).toBe(idle);
    const paused = pauseSession(startSession(idle));
    expect(tickSession(paused, 100).session).toBe(paused);
  });
  it('restart goes back to idle at zero, keeping the length', () => {
    const { session } = run(startSession(createSession(60)), 3000);
    expect(restartSession(session)).toEqual({ status: 'idle', totalMs: 60000, elapsedMs: 0 });
  });
});

describe('quarters and countdown', () => {
  it('shows 30 first and moves quarter every 30 seconds', () => {
    let s = startSession(createSession());
    expect(currentQuarter(s)).toBe(0);
    expect(quarterSecondsLeft(s)).toBe(30);
    s = run(s, 29900).session;
    expect(currentQuarter(s)).toBe(0);
    expect(quarterSecondsLeft(s)).toBe(1);
    s = run(s, 100).session;
    expect(currentQuarter(s)).toBe(1);
    expect(quarterSecondsLeft(s)).toBe(30);
    s = run(s, 60000).session;
    expect(currentQuarter(s)).toBe(3);
  });
  it('finishes after the total time, on the last quarter', () => {
    const { session } = run(startSession(createSession()), 125000);
    expect(session.status).toBe('done');
    expect(session.elapsedMs).toBe(120000);
    expect(currentQuarter(session)).toBe(3);
    expect(quarterSecondsLeft(session)).toBe(0);
    expect(overallProgress(session)).toBe(1);
    expect(quarterProgress(session)).toBe(1);
  });
  it('a shorter session scales each quarter', () => {
    let s = startSession(createSession(60));
    s = run(s, 15000).session;
    expect(currentQuarter(s)).toBe(1);
    expect(quarterSecondsLeft(s)).toBe(15);
  });
  it('reports progress', () => {
    const s = run(startSession(createSession()), 15000).session;
    expect(overallProgress(s)).toBeCloseTo(0.125);
    expect(quarterProgress(s)).toBeCloseTo(0.5);
  });
});

describe('pause', () => {
  it('paused time never counts, and resume continues from the same second', () => {
    let s = run(startSession(createSession()), 10000).session;
    const before = s.elapsedMs;
    s = pauseSession(s);
    s = tickSession(s, 1000).session;
    s = tickSession(s, 1000).session;
    expect(s.elapsedMs).toBe(before);
    s = resumeSession(s);
    expect(quarterSecondsLeft(s)).toBe(20);
    s = run(s, 1000).session;
    expect(quarterSecondsLeft(s)).toBe(19);
  });
});

describe('cues', () => {
  it('fires each cue exactly once in a full brush', () => {
    const { cues } = run(startSession(createSession()), 120000);
    const count = (type: SessionCue['type']) => cues.filter((c) => c.type === type).length;
    expect(count('start')).toBe(1);
    expect(count('halfway')).toBe(1);
    expect(count('done')).toBe(1);
    expect(cues.filter((c) => c.type === 'quarterChange').map((c) => (c as { quarter: number }).quarter)).toEqual([1, 2, 3]);
    expect(cues.filter((c) => c.type === 'lastFive').map((c) => (c as { quarter: number }).quarter)).toEqual([0, 1, 2, 3]);
  });
  it('fires lastFive five seconds before the quarter ends', () => {
    const early = run(startSession(createSession()), 24800);
    expect(early.cues.some((c) => c.type === 'lastFive')).toBe(false);
    const later = run(early.session, 300);
    expect(later.cues).toContainEqual({ type: 'lastFive', quarter: 0 });
  });
  it('does not repeat cues after a pause and resume', () => {
    let r = run(startSession(createSession()), 30000);
    const paused = pauseSession(r.session);
    r = { session: resumeSession(paused), cues: [] };
    r = run(r.session, 500);
    expect(r.cues.filter((c) => c.type === 'quarterChange')).toHaveLength(0);
  });
});

describe('long ticks', () => {
  it('caps a single tick so a sleeping phone does not skip ahead', () => {
    const s = startSession(createSession());
    const { session } = tickSession(s, 60 * 60 * 1000);
    expect(session.elapsedMs).toBe(MAX_TICK_MS);
    expect(session.status).toBe('running');
  });
});
