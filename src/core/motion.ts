import type { KeyValueStore } from '../settings';

/** 'auto' follows the phone's Reduce Motion setting; 'on' always shows the animations. */
export type MotionSetting = 'auto' | 'on';

export const MOTION_KEY = 'brush-quest:motion';

export function loadMotion(store: KeyValueStore = localStorage): MotionSetting {
  try {
    return store.getItem(MOTION_KEY) === 'on' ? 'on' : 'auto';
  } catch {
    return 'auto';
  }
}

export function saveMotion(setting: MotionSetting, store: KeyValueStore = localStorage): void {
  try {
    store.setItem(MOTION_KEY, setting);
  } catch {
    // The choice just is not remembered.
  }
}

/** Should animations be reduced? Only when the phone asks for it and the grown-up has not turned them on. */
export function reduceMotion(setting: MotionSetting, phoneReduces: boolean): boolean {
  return setting === 'auto' && phoneReduces;
}
