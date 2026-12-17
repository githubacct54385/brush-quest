import { loadVoiceSettings, pickVoice, type VoiceSettings } from './core/voice';

/** Speaks `text` with the chosen on-device voice at the chosen speed. Does nothing if speech is unavailable. */
export function speak(text: string, settings: VoiceSettings = loadVoiceSettings(), onEnd?: () => void): void {
  if (!('speechSynthesis' in window)) return;
  const synth = window.speechSynthesis;
  const utterance = new SpeechSynthesisUtterance(text);
  const voice = pickVoice(synth.getVoices(), settings.voiceURI);
  if (voice) {
    const real = synth.getVoices().find((x) => x.voiceURI === voice.voiceURI);
    if (real) {
      utterance.voice = real;
      utterance.lang = real.lang;
    }
  }
  if (onEnd) {
    utterance.onend = onEnd;
    utterance.onerror = onEnd;
  }
  utterance.rate = settings.rate;
  utterance.pitch = 1.1;
  synth.cancel();
  synth.speak(utterance);
}
