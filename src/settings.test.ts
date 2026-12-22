import { describe, expect, it } from 'vitest';
import { DEFAULT_LENGTH } from './core/length';
import { formatSide, loadLength, loadSound, saveLength, saveSound, type KeyValueStore } from './settings';

function fakeStore(initial: Record<string, string> = {}): KeyValueStore & { data: Record<string, string> } {
  const data = { ...initial };
  return {
    data,
    getItem: (k) => (k in data ? data[k] : null),
    setItem: (k, v) => {
      data[k] = v;
    },
  };
}

describe('length setting', () => {
  it('defaults to 15 seconds per side with ramp-up off', () => {
    expect(loadLength(fakeStore())).toEqual({ sideSeconds: 15, ramp: false, rampStart: null });
  });
  it('round-trips', () => {
    const store = fakeStore();
    saveLength({ sideSeconds: 10, ramp: true, rampStart: '2026-02-01' }, store);
    expect(loadLength(store)).toEqual({ sideSeconds: 10, ramp: true, rampStart: '2026-02-01' });
  });
  it('falls back for corrupt or wrong-typed values', () => {
    const key = 'brush-quest:length';
    expect(loadLength(fakeStore({ [key]: '{oops' }))).toEqual(DEFAULT_LENGTH);
    expect(loadLength(fakeStore({ [key]: 'null' }))).toEqual(DEFAULT_LENGTH);
    expect(loadLength(fakeStore({ [key]: '{"sideSeconds":7,"ramp":"yes","rampStart":"nope"}' }))).toEqual(DEFAULT_LENGTH);
  });
  it('converts the old total-length setting', () => {
    expect(loadLength(fakeStore({ 'brush-quest:session-seconds': '120' })).sideSeconds).toBe(30);
    expect(loadLength(fakeStore({ 'brush-quest:session-seconds': '60' })).sideSeconds).toBe(15);
    expect(loadLength(fakeStore({ 'brush-quest:session-seconds': '30' })).sideSeconds).toBe(8);
  });
  it('rejects unsupported lengths', () => {
    expect(() => saveLength({ sideSeconds: 13, ramp: false, rampStart: null }, fakeStore())).toThrow(RangeError);
  });
  it('survives a store that throws', () => {
    const broken: KeyValueStore = {
      getItem: () => {
        throw new Error('no storage');
      },
      setItem: () => {
        throw new Error('no storage');
      },
    };
    expect(loadLength(broken)).toEqual(DEFAULT_LENGTH);
    expect(() => saveLength(DEFAULT_LENGTH, broken)).not.toThrow();
  });
  it('formats lengths', () => {
    expect(formatSide(30)).toBe('30s');
  });
});

describe('sound settings', () => {
  it('defaults to music and voice on', () => {
    expect(loadSound(fakeStore())).toEqual({ music: true, voice: false });
  });
  it('round-trips', () => {
    const store = fakeStore();
    saveSound({ music: false, voice: true }, store);
    expect(loadSound(store)).toEqual({ music: false, voice: true });
  });
  it('ignores corrupt or wrong-typed values', () => {
    expect(loadSound(fakeStore({ 'brush-quest:sound': '{oops' }))).toEqual({ music: true, voice: false });
    expect(loadSound(fakeStore({ 'brush-quest:sound': '{"music":"no","voice":false}' }))).toEqual({ music: true, voice: false });
    expect(loadSound(fakeStore({ 'brush-quest:sound': 'null' }))).toEqual({ music: true, voice: false });
  });
});
