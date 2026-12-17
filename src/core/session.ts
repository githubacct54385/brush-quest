export const QUARTERS = [
  { id: 'top-left', label: 'Top left' },
  { id: 'top-right', label: 'Top right' },
  { id: 'bottom-left', label: 'Bottom left' },
  { id: 'bottom-right', label: 'Bottom right' },
] as const;

export type QuarterId = (typeof QUARTERS)[number]['id'];

/** Dentist guidance: 30 seconds per quarter, about 2 minutes total. */
export const DEFAULT_TOTAL_SECONDS = 120;

/** A single tick never advances more than this, so a sleeping phone does not skip ahead. */
export const MAX_TICK_MS = 1000;

/** The "last five seconds" cue fires this long before a quarter ends. */
export const LAST_FIVE_MS = 5000;

export type SessionStatus = 'idle' | 'running' | 'paused' | 'done';

export interface Session {
  status: SessionStatus;
  totalMs: number;
  elapsedMs: number;
}

export type SessionCue =
  | { type: 'start' }
  | { type: 'quarterChange'; quarter: number }
  | { type: 'halfway' }
  | { type: 'lastFive'; quarter: number }
  | { type: 'done' };

export function createSession(totalSeconds: number = DEFAULT_TOTAL_SECONDS): Session {
  // Each quarter must be longer than the last-five cue window.
  const minSeconds = (QUARTERS.length * LAST_FIVE_MS) / 1000;
  if (!Number.isFinite(totalSeconds) || totalSeconds <= minSeconds) {
    throw new RangeError(`totalSeconds must be a number greater than ${minSeconds}`);
  }
  return { status: 'idle', totalMs: totalSeconds * 1000, elapsedMs: 0 };
}

export function startSession(s: Session): Session {
  return s.status === 'idle' ? { ...s, status: 'running' } : s;
}

export function pauseSession(s: Session): Session {
  return s.status === 'running' ? { ...s, status: 'paused' } : s;
}

export function resumeSession(s: Session): Session {
  return s.status === 'paused' ? { ...s, status: 'running' } : s;
}

export function restartSession(s: Session): Session {
  return { status: 'idle', totalMs: s.totalMs, elapsedMs: 0 };
}

function quarterMs(s: Session): number {
  return s.totalMs / QUARTERS.length;
}

/** Index (0-3) of the quarter being brushed. Stays on the last quarter when done. */
export function currentQuarter(s: Session): number {
  return Math.min(QUARTERS.length - 1, Math.floor(s.elapsedMs / quarterMs(s)));
}

export function quarterRemainingMs(s: Session): number {
  if (s.status === 'done') return 0;
  return Math.max(0, quarterMs(s) * (currentQuarter(s) + 1) - s.elapsedMs);
}

/** Whole seconds left in the current quarter, rounded up (so it shows 30 first and 1 last). */
export function quarterSecondsLeft(s: Session): number {
  return Math.ceil(quarterRemainingMs(s) / 1000);
}

/** 0 to 1 across the whole brush. */
export function overallProgress(s: Session): number {
  return Math.min(1, s.elapsedMs / s.totalMs);
}

/** 0 to 1 within the current quarter. */
export function quarterProgress(s: Session): number {
  if (s.status === 'done') return 1;
  return 1 - quarterRemainingMs(s) / quarterMs(s);
}

/**
 * Advances a running session by `deltaMs`. Does nothing unless running,
 * so paused time never counts. Returns the new state and any cues crossed.
 */
export function tickSession(s: Session, deltaMs: number): { session: Session; cues: SessionCue[] } {
  if (s.status !== 'running' || !(deltaMs > 0)) return { session: s, cues: [] };

  const before = s.elapsedMs;
  const after = Math.min(s.totalMs, before + Math.min(deltaMs, MAX_TICK_MS));
  const q = quarterMs(s);
  const crossed = (at: number) => before < at && after >= at;
  const cues: SessionCue[] = [];

  if (before === 0) cues.push({ type: 'start' });

  for (let i = 0; i < QUARTERS.length; i++) {
    const end = q * (i + 1);
    if (crossed(end - LAST_FIVE_MS)) cues.push({ type: 'lastFive', quarter: i });
    if (i < QUARTERS.length - 1 && crossed(end)) cues.push({ type: 'quarterChange', quarter: i + 1 });
  }
  if (crossed(s.totalMs / 2)) cues.push({ type: 'halfway' });

  const done = after >= s.totalMs;
  if (done) cues.push({ type: 'done' });

  return { session: { ...s, elapsedMs: after, status: done ? 'done' : 'running' }, cues };
}
