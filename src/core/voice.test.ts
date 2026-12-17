import { describe, expect, it } from 'vitest';
import { DEFAULT_RATE, DEFAULT_VOICE, MAX_RATE, MIN_RATE, VOICE_KEY, clampRate, loadVoiceSettings, pickVoice, rankVoices, saveVoiceSettings, type VoiceInfo } from './voice';

const v = (name: string, lang: string, localService: boolean): VoiceInfo => ({ voiceURI: name, name, lang, localService });
const voices = [
  v('Fred', 'en-US', true),
  v('Google US English', 'en-US', false),
  v('Amelie', 'fr-FR', true),
  v('Samantha', 'en-US', true),
  v('Daniel (Enhanced)', 'en-GB', true),
];

describe('voice choice', () => {
  it('keeps English voices only and puts on-device, nicer ones first', () => {
    const names = rankVoices(voices).map((x) => x.name);
    expect(names).not.toContain('Amelie');
    expect(names[0]).toBe('Daniel (Enhanced)');
    expect(names.indexOf('Samantha')).toBeLessThan(names.indexOf('Fred'));
    expect(names.indexOf('Fred')).toBeLessThan(names.indexOf('Google US English'));
  });
  it('uses the saved voice if present, else the best guess, else nothing', () => {
    expect(pickVoice(voices, 'Fred')?.name).toBe('Fred');
    expect(pickVoice(voices, 'Gone')?.name).toBe('Daniel (Enhanced)');
    expect(pickVoice(voices, null)?.name).toBe('Daniel (Enhanced)');
    expect(pickVoice([], null)).toBeNull();
  });
});

describe('voice settings', () => {
  const mem = () => {
    const m = new Map<string, string>();
    return { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, x: string) => void m.set(k, x), removeItem: (k: string) => void m.delete(k) };
  };
  it('clamps the rate and defaults slower than normal', () => {
    expect(DEFAULT_RATE).toBeLessThan(1);
    expect(clampRate(5)).toBe(MAX_RATE);
    expect(clampRate(0)).toBe(MIN_RATE);
    expect(clampRate('fast')).toBe(DEFAULT_RATE);
    expect(clampRate(0.93)).toBe(0.95);
  });
  it('round-trips and survives bad data', () => {
    const s = mem();
    expect(loadVoiceSettings(s)).toEqual(DEFAULT_VOICE);
    saveVoiceSettings({ voiceURI: 'Samantha', rate: 0.8 }, s);
    expect(loadVoiceSettings(s)).toEqual({ voiceURI: 'Samantha', rate: 0.8 });
    s.setItem(VOICE_KEY, '{"voiceURI":42,"rate":99}');
    expect(loadVoiceSettings(s)).toEqual({ voiceURI: null, rate: MAX_RATE });
    s.setItem(VOICE_KEY, 'nope');
    expect(loadVoiceSettings(s)).toEqual(DEFAULT_VOICE);
  });
});
