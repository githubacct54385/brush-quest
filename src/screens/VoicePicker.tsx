import { useEffect, useState } from 'preact/hooks';
import { DEFAULT_RATE, MAX_RATE, MIN_RATE, clampRate, loadVoiceSettings, pickVoice, rankVoices, saveVoiceSettings, type VoiceInfo, type VoiceSettings } from '../core/voice';
import { speak } from '../speech';

const SAMPLE = "Great job! Let's brush those teeth!";

function readVoices(): VoiceInfo[] {
  if (!('speechSynthesis' in window)) return [];
  return window.speechSynthesis.getVoices().map((v) => ({ voiceURI: v.voiceURI, name: v.name, lang: v.lang, localService: v.localService }));
}

/** Grown-ups: pick the voice that reads the brushing cues, hear a sample of each, and set the speed. */
export function VoicePicker() {
  const [voices, setVoices] = useState<VoiceInfo[]>(readVoices);
  const [settings, setSettings] = useState<VoiceSettings>(loadVoiceSettings);

  useEffect(() => {
    if (!('speechSynthesis' in window)) return;
    const synth = window.speechSynthesis;
    const update = () => setVoices(readVoices());
    synth.addEventListener('voiceschanged', update);
    update();
    return () => synth.removeEventListener('voiceschanged', update);
  }, []);

  const change = (next: VoiceSettings) => {
    setSettings(next);
    saveVoiceSettings(next);
  };

  if (!('speechSynthesis' in window)) {
    return (
      <>
        <h2>Voice</h2>
        <p>This browser cannot speak, so the voice cues are off.</p>
      </>
    );
  }

  const ranked = rankVoices(voices);
  const best = pickVoice(voices, null);
  const chosen = pickVoice(voices, settings.voiceURI);

  return (
    <>
      <h2>Voice</h2>
      <p>
        Pick the voice for the spoken cues. Voices marked "online" may need the internet and may send the words to the
        browser maker, so pick an on-device one to stay offline. Which voices you see depends on your phone.
      </p>
      <label class="rate">
        Speed: {settings.rate.toFixed(2)}
        <input
          type="range"
          min={MIN_RATE}
          max={MAX_RATE}
          step={0.05}
          value={settings.rate}
          onInput={(e) => change({ ...settings, rate: clampRate(Number((e.target as HTMLInputElement).value)) })}
        />
      </label>
      <button class="chip" onClick={() => change({ ...settings, rate: DEFAULT_RATE })}>
        Reset speed
      </button>
      {ranked.length === 0 && <p>No English voices found on this device yet. The browser default will be used.</p>}
      <ul class="voices">
        <li>
          <button
            class={settings.voiceURI === null ? 'chip chip-on' : 'chip'}
            aria-pressed={settings.voiceURI === null}
            onClick={() => change({ ...settings, voiceURI: null })}
          >
            Automatic{best ? ` (${best.name})` : ''}
          </button>
        </li>
        {ranked.map((v) => (
          <li key={v.voiceURI}>
            <button
              class={chosen && settings.voiceURI === v.voiceURI ? 'chip chip-on' : 'chip'}
              aria-pressed={settings.voiceURI === v.voiceURI}
              onClick={() => change({ ...settings, voiceURI: v.voiceURI })}
            >
              {v.name} ({v.lang}){v.localService ? '' : ' - online'}
            </button>
            <button class="chip" onClick={() => speak(SAMPLE, { voiceURI: v.voiceURI, rate: settings.rate })}>
              Play sample
            </button>
          </li>
        ))}
      </ul>
      <button class="chip" onClick={() => speak(SAMPLE, settings)}>
        Play with my settings
      </button>
    </>
  );
}
