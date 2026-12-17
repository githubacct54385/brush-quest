import { isDateKey } from './core/store';
import { DEFAULT_LENGTH, isSideOption, nearestSideOption, type LengthSettings } from './core/length';

export interface KeyValueStore {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
}

export const LENGTH_KEY = 'brush-quest:length';
/** Older versions saved the total seconds under this key (30, 60, 90 or 120). */
export const LEGACY_KEY = 'brush-quest:session-seconds';

export function loadLength(store: KeyValueStore = localStorage): LengthSettings {
  try {
    const raw = store.getItem(LENGTH_KEY);
    if (raw !== null) {
      const v = JSON.parse(raw) as Record<string, unknown> | null;
      if (v && typeof v === 'object') {
        return {
          sideSeconds: isSideOption(v.sideSeconds) ? v.sideSeconds : DEFAULT_LENGTH.sideSeconds,
          ramp: v.ramp === true,
          rampStart: isDateKey(v.rampStart) ? v.rampStart : null,
        };
      }
    }
    const legacy = Number(store.getItem(LEGACY_KEY));
    if (legacy > 0) return { ...DEFAULT_LENGTH, sideSeconds: nearestSideOption(legacy / 4) };
    return DEFAULT_LENGTH;
  } catch {
    return DEFAULT_LENGTH;
  }
}

export function saveLength(s: LengthSettings, store: KeyValueStore = localStorage): void {
  if (!isSideOption(s.sideSeconds)) throw new RangeError(`Unsupported length: ${s.sideSeconds}`);
  try {
    store.setItem(LENGTH_KEY, JSON.stringify({ sideSeconds: s.sideSeconds, ramp: s.ramp, rampStart: s.rampStart }));
  } catch {
    // Storage can be unavailable (private mode, full). The choice just won't persist.
  }
}

export function formatSide(seconds: number): string {
  return `${seconds}s`;
}

export const SOUND_KEY = 'brush-quest:sound';

export interface SoundSettings {
  music: boolean;
  voice: boolean;
}

export const DEFAULT_SOUND: SoundSettings = { music: true, voice: false };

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
