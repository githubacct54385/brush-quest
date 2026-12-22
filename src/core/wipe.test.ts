import { describe, expect, it } from 'vitest';
import { loadWash, saveWash } from './wash';
import { ALL_KEYS, wipeEverything } from './wipe';
import { BATHROOM_KEY, EMPTY_BATHROOM, loadBathroom, saveBathroom } from './bathroom';
import { loadVoiceSettings, saveVoiceSettings, DEFAULT_VOICE } from './voice';
import { loadBuddy, saveBuddy } from './buddy';
import { loadWorn, saveWorn } from './dressup';
import { loadData, saveData, addBrush, emptyData } from './store';
import { loadMotion, saveMotion } from './motion';
import { loadLength, loadSound, saveLength, saveSound } from '../settings';

// Every source file, so a new storage key cannot be added without wiping it.
const sources = import.meta.glob('../**/*.{ts,tsx}', { query: '?raw', import: 'default', eager: true }) as Record<string, string>;

const mem = () => {
  const m = new Map<string, string>();
  return {
    m,
    getItem: (k: string) => m.get(k) ?? null,
    setItem: (k: string, v: string) => void m.set(k, v),
    removeItem: (k: string) => void m.delete(k),
  };
};

describe('wipeEverything', () => {
  it('removes every stored thing: brushes, bathroom, dress-up, voice, length and sound', () => {
    const s = mem();
    saveData(addBrush(emptyData(), { date: '2026-01-05', slot: 'morning' }), s);
    saveBathroom({ enabled: false, entries: [{ date: '2026-01-05', level: 4 }] }, s);
    saveWash([{ date: '2026-01-05', slot: 'night', kind: 'bath' }], s);
    saveWorn({ chompy: 2 }, s);
    saveBuddy('chompy', s);
    saveVoiceSettings({ voiceURI: 'Samantha', rate: 0.7 }, s);
    saveLength({ sideSeconds: 25, ramp: true, rampStart: '2026-01-01' }, s);
    saveSound({ music: false, voice: false }, s);
    saveMotion('on', s);
    s.setItem('brush-quest:session-seconds', '60');
    expect(s.m.size).toBeGreaterThanOrEqual(8);

    wipeEverything(s);

    expect(s.m.size).toBe(0);
    expect(loadData(s)).toEqual(emptyData());
    expect(loadBathroom(s)).toEqual(EMPTY_BATHROOM);
    expect(loadWash(s)).toEqual([]);
    expect(loadWorn(s)).toEqual({});
    expect(loadBuddy(s)).toBeNull();
    expect(loadVoiceSettings(s)).toEqual(DEFAULT_VOICE);
    expect(loadLength(s).sideSeconds).toBe(15);
    expect(loadSound(s)).toEqual({ music: true, voice: false });
    expect(loadMotion(s)).toBe('auto');
  });

  it('knows every storage key used in the code', () => {
    const used = new Set<string>();
    for (const [file, text] of Object.entries(sources)) {
      if (file.endsWith('.test.ts') || file.endsWith('.test.tsx')) continue;
      for (const m of text.matchAll(/['"`](brush-quest:[a-z-]+)['"`]/g)) used.add(m[1] as string);
    }
    expect(used.size).toBeGreaterThanOrEqual(8);
    for (const key of used) expect(ALL_KEYS as readonly string[]).toContain(key);
    expect(ALL_KEYS).toContain(BATHROOM_KEY);
  });
});
