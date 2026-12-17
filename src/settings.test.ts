import { describe, expect, it } from 'vitest';
import { formatLength, isValidLength, loadSessionSeconds, loadSound, saveSessionSeconds, saveSound, type KeyValueStore } from './settings';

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

describe('session length setting', () => {
  it('defaults to 2 minutes', () => {
    expect(loadSessionSeconds(fakeStore())).toBe(120);
  });
  it('round-trips each option', () => {
    for (const s of [30, 60, 90, 120]) {
      const store = fakeStore();
      saveSessionSeconds(s, store);
      expect(loadSessionSeconds(store)).toBe(s);
    }
  });
  it('falls back to the default for corrupt values', () => {
    expect(loadSessionSeconds(fakeStore({ 'brush-quest:session-seconds': 'abc' }))).toBe(120);
    expect(loadSessionSeconds(fakeStore({ 'brush-quest:session-seconds': '7' }))).toBe(120);
  });
  it('rejects unsupported lengths', () => {
    expect(isValidLength(45)).toBe(false);
    expect(() => saveSessionSeconds(45, fakeStore())).toThrow(RangeError);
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
    expect(loadSessionSeconds(broken)).toBe(120);
    expect(() => saveSessionSeconds(60, broken)).not.toThrow();
  });
  it('formats lengths', () => {
    expect(formatLength(30)).toBe('30s');
    expect(formatLength(90)).toBe('1m 30s');
    expect(formatLength(120)).toBe('2 min');
  });
});

describe('sound settings', () => {
  it('defaults to music and voice on', () => {
    expect(loadSound(fakeStore())).toEqual({ music: true, voice: true });
  });
  it('round-trips', () => {
    const store = fakeStore();
    saveSound({ music: false, voice: true }, store);
    expect(loadSound(store)).toEqual({ music: false, voice: true });
  });
  it('ignores corrupt or wrong-typed values', () => {
    expect(loadSound(fakeStore({ 'brush-quest:sound': '{oops' }))).toEqual({ music: true, voice: true });
    expect(loadSound(fakeStore({ 'brush-quest:sound': '{"music":"no","voice":false}' }))).toEqual({ music: true, voice: false });
    expect(loadSound(fakeStore({ 'brush-quest:sound': 'null' }))).toEqual({ music: true, voice: true });
  });
});
