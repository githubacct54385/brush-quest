import { DEFAULT_TOTAL_SECONDS } from './core/session';

/** Total brush lengths a parent can pick, for easing up toward 2 minutes. */
export const SESSION_LENGTH_OPTIONS = [30, 60, 90, 120] as const;

const KEY = 'brush-quest:session-seconds';

export interface KeyValueStore {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
}

export function isValidLength(n: number): boolean {
  return (SESSION_LENGTH_OPTIONS as readonly number[]).includes(n);
}

export function loadSessionSeconds(store: KeyValueStore = localStorage): number {
  try {
    const n = Number(store.getItem(KEY));
    return isValidLength(n) ? n : DEFAULT_TOTAL_SECONDS;
  } catch {
    return DEFAULT_TOTAL_SECONDS;
  }
}

export function saveSessionSeconds(seconds: number, store: KeyValueStore = localStorage): void {
  if (!isValidLength(seconds)) throw new RangeError(`Unsupported session length: ${seconds}`);
  try {
    store.setItem(KEY, String(seconds));
  } catch {
    // Storage can be unavailable (private mode, full). The choice just won't persist.
  }
}

export function formatLength(seconds: number): string {
  return seconds < 60 ? `${seconds}s` : seconds % 60 === 0 ? `${seconds / 60} min` : `${Math.floor(seconds / 60)}m ${seconds % 60}s`;
}

const SOUND_KEY = 'brush-quest:sound';

export interface SoundSettings {
  music: boolean;
  voice: boolean;
}

export const DEFAULT_SOUND: SoundSettings = { music: true, voice: true };

export function loadSound(store: KeyValueStore = localStorage): SoundSettings {
  try {
    const raw = store.getItem(SOUND_KEY);
    if (raw === null) return DEFAULT_SOUND;
    const v = JSON.parse(raw) as Record<string, unknown>;
    return {
      music: typeof v.music === 'boolean' ? v.music : DEFAULT_SOUND.music,
      voice: typeof v.voice === 'boolean' ? v.voice : DEFAULT_SOUND.voice,
    };
  } catch {
    return DEFAULT_SOUND;
  }
}

export function saveSound(s: SoundSettings, store: KeyValueStore = localStorage): void {
  try {
    store.setItem(SOUND_KEY, JSON.stringify({ music: s.music, voice: s.voice }));
  } catch {
    // Storage can be unavailable. The choice just won't persist.
  }
}
