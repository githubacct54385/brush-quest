import { BUDDY_KEY } from './buddy';
import { BATHROOM_KEY } from './bathroom';
import { DRESSUP_KEY, STICKER_WORN_KEY } from './dressup';
import { MOTION_KEY } from './motion';
import { STORAGE_KEY } from './store';
import { TRACK_SINCE_KEY } from './trackSince';
import { VICTORY_KEY } from './victory';
import { VOICE_KEY } from './voice';
import { WASH_KEY } from './wash';
import { LEGACY_KEY, LENGTH_KEY, SOUND_KEY } from '../settings';

/** Every key Brush Quest stores on the device. A test checks that no key used in the code is missing here. */
export const ALL_KEYS = [STORAGE_KEY, BATHROOM_KEY, DRESSUP_KEY, STICKER_WORN_KEY, BUDDY_KEY, VOICE_KEY, MOTION_KEY, VICTORY_KEY, TRACK_SINCE_KEY, WASH_KEY, LENGTH_KEY, LEGACY_KEY, SOUND_KEY] as const;

export interface RemovableStore {
  removeItem(key: string): void;
}

/** Deletes everything Brush Quest has stored on this device: brushes, bathroom log, dress-up, brushing buddy, voice, length and sound settings. */
export function wipeEverything(store: RemovableStore = localStorage): void {
  for (const key of ALL_KEYS) {
    try {
      store.removeItem(key);
    } catch {
      // Keep going so one blocked key does not leave the rest behind.
    }
  }
}
