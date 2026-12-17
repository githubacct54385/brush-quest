import type { KeyValueStore } from '../settings';

/** The parts of a browser SpeechSynthesisVoice that we use. */
export interface VoiceInfo {
  voiceURI: string;
  name: string;
  lang: string;
  localService: boolean;
}

export interface VoiceSettings {
  /** voiceURI of the chosen voice, or null for automatic (best guess). */
  voiceURI: string | null;
  /** Speaking speed, 1 is normal. Slower suits a young listener. */
  rate: number;
}

export const VOICE_KEY = 'brush-quest:voice';
export const MIN_RATE = 0.6;
export const MAX_RATE = 1.2;
export const DEFAULT_RATE = 0.9;
export const DEFAULT_VOICE: VoiceSettings = { voiceURI: null, rate: DEFAULT_RATE };

export const clampRate = (n: unknown): number =>
  typeof n === 'number' && Number.isFinite(n) ? Math.min(MAX_RATE, Math.max(MIN_RATE, Math.round(n * 20) / 20)) : DEFAULT_RATE;

const isEnglish = (v: VoiceInfo) => /^en([-_]|$)/i.test(v.lang);

/** Names that are usually the nicer voices on phones and computers. Higher is better. */
function quality(v: VoiceInfo): number {
  let score = 0;
  if (v.localService) score += 100; // works offline and keeps the text on the device
  if (/premium|enhanced|neural|natural/i.test(v.name)) score += 30;
  if (/compact|espeak|robot/i.test(v.name)) score -= 30;
  if (/^en[-_]US/i.test(v.lang)) score += 6;
  else if (/^en[-_](GB|AU|IE|NZ|CA)/i.test(v.lang)) score += 3;
  if (/samantha|karen|moira|serena|daniel|aria|jenny|zira|allison|ava|google us english|female/i.test(v.name)) score += 10;
  return score;
}

/** English voices, best first (on-device voices before online ones). */
export function rankVoices(voices: readonly VoiceInfo[]): VoiceInfo[] {
  return voices
    .filter(isEnglish)
    .map((v, i) => ({ v, i }))
    .sort((a, b) => quality(b.v) - quality(a.v) || a.i - b.i)
    .map((x) => x.v);
}

/** The voice to speak with: the saved one if it is still there, else the best guess, else null (browser default). */
export function pickVoice(voices: readonly VoiceInfo[], saved: string | null): VoiceInfo | null {
  const ranked = rankVoices(voices);
  if (saved) {
    const found = ranked.find((v) => v.voiceURI === saved);
    if (found) return found;
  }
  return ranked[0] ?? null;
}

export function loadVoiceSettings(store: KeyValueStore = localStorage): VoiceSettings {
  try {
    const raw = store.getItem(VOICE_KEY);
    if (raw === null) return DEFAULT_VOICE;
    const v = JSON.parse(raw) as { voiceURI?: unknown; rate?: unknown };
    return {
      voiceURI: typeof v.voiceURI === 'string' && v.voiceURI.length < 300 ? v.voiceURI : null,
      rate: clampRate(v.rate),
    };
  } catch {
    return DEFAULT_VOICE;
  }
}

export function saveVoiceSettings(s: VoiceSettings, store: KeyValueStore = localStorage): void {
  try {
    store.setItem(VOICE_KEY, JSON.stringify({ voiceURI: s.voiceURI, rate: clampRate(s.rate) }));
  } catch {
    // A full or blocked store only means the choice is not remembered.
  }
}
