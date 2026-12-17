import { musicStep, stepSeconds } from './core/music';
import { speak } from './speech';
import { logAudio } from './core/audiolog';
import { QUARTERS, type SessionCue } from './core/session';

/** How long the finish chime is given to play before the audio is released. */
export const FINISH_GRACE_MS = 4000;

export interface SoundOptions {
  music: boolean;
  voice: boolean;
}

/** Cue sounds as [frequency Hz, start offset s, length s]. All generated, nothing downloaded. */
const CUES: Record<SessionCue['type'], Array<[number, number, number]>> = {
  start: [[523.25, 0, 0.12], [659.25, 0.12, 0.12], [783.99, 0.24, 0.25]],
  quarterChange: [[880, 0, 0.1], [1174.66, 0.12, 0.2]],
  halfway: [[659.25, 0, 0.12], [783.99, 0.12, 0.12], [987.77, 0.24, 0.12], [1318.51, 0.36, 0.3]],
  lastFive: [[1046.5, 0, 0.06], [1046.5, 0.25, 0.06]],
  done: [[523.25, 0, 0.15], [659.25, 0.15, 0.15], [783.99, 0.3, 0.15], [1046.5, 0.45, 0.5]],
};

/** What the voice says, when voice cues are on. */
export function voiceText(cue: SessionCue): string | null {
  switch (cue.type) {
    case 'start':
      return QUARTERS[0].label;
    case 'quarterChange':
      return QUARTERS[cue.quarter].label;
    case 'halfway':
      return 'Halfway there!';
    case 'done':
      return 'All done! Great job!';
    default:
      return null;
  }
}

/** Plays all brushing sound. Must be unlocked from a tap, as phones require. */
export class Sound {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private timer: ReturnType<typeof setInterval> | null = null;
  private step = 0;
  private nextTime = 0;
  private quarter = 0;
  muted = false;
  /** True while the brush is paused: then we must not restart sound on our own. */
  private paused = false;
  /** A silent looping <audio> element: on iPhones it moves audio to the media channel, which the silent switch does not mute. */
  private keepAlive: HTMLAudioElement | null = null;

  constructor(private opts: SoundOptions) {}

  setOptions(opts: SoundOptions) {
    this.opts = opts;
    if (!opts.voice) this.cancelSpeech();
  }

  get voiceOn(): boolean {
    return this.opts.voice;
  }

  /** Turn the spoken voice on or off while brushing. Returns the new options so they can be saved. */
  setVoice(on: boolean): SoundOptions {
    this.setOptions({ ...this.opts, voice: on });
    return this.opts;
  }

  /** Stops any speech, but only touches the speech engine if the voice is on (so Voice off never calls it). */
  private cancelSpeech() {
    if (this.opts.voice && 'speechSynthesis' in window) window.speechSynthesis.cancel();
  }

  /**
   * Call from a tap handler: phones only allow sound after a tap. This makes the audio session
   * a "playback" one (so the iPhone silent switch does not mute it), starts the audio context
   * with a silent blip, and speaks an empty phrase so later spoken cues are allowed too.
   */
  unlock() {
    const nav = navigator as Navigator & { audioSession?: { type: string } };
    try {
      if (nav.audioSession) nav.audioSession.type = 'playback';
    } catch {
      // Not supported: sound still works, just not past the silent switch.
    }
    if (!this.keepAlive && typeof Audio !== 'undefined') {
      try {
        const el = new Audio(`${import.meta.env.BASE_URL}silence.wav`);
        el.loop = true;
        el.volume = 0.01;
        this.keepAlive = el;
        void el.play().catch(() => undefined);
      } catch {
        // Best effort.
      }
    }
    if (!this.ctx) {
      const Ctor = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!Ctor) return;
      this.ctx = new Ctor();
      this.master = this.ctx.createGain();
      this.master.gain.value = 0.5;
      this.master.connect(this.ctx.destination);
    }
    this.ctx.onstatechange = () => logAudio(`ctx state -> ${this.ctx?.state}`);
    this.keepAlive?.addEventListener('pause', () => logAudio('keepAlive paused'));
    this.keepAlive?.addEventListener('play', () => logAudio('keepAlive playing'));
    logAudio(`unlock: ${this.snapshot()}`);
    void this.ctx.resume();
    try {
      const blip = this.ctx.createBufferSource();
      blip.buffer = this.ctx.createBuffer(1, 1, 22050);
      blip.connect(this.ctx.destination);
      blip.start(0);
    } catch {
      // Best effort.
    }
    if (this.opts.voice && 'speechSynthesis' in window) {
      const hush = new SpeechSynthesisUtterance('');
      hush.volume = 0;
      window.speechSynthesis.speak(hush);
    }
  }

  /** Is sound actually able to play? 'none' means this browser has no audio, 'blocked' means it is waiting for a tap. */
  state(): 'running' | 'blocked' | 'none' {
    if (!this.ctx) return 'none';
    return this.ctx.state === 'running' ? 'running' : 'blocked';
  }

  setMuted(muted: boolean) {
    this.muted = muted;
    if (this.master) this.master.gain.value = muted ? 0 : 0.5;
    if (muted) this.cancelSpeech();
  }

  private tone(freq: number, at: number, length: number, type: OscillatorType, volume: number) {
    if (!this.ctx || !this.master) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(0.0001, at);
    gain.gain.exponentialRampToValueAtTime(volume, at + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, at + length);
    osc.connect(gain).connect(this.master);
    osc.start(at);
    osc.stop(at + length + 0.05);
  }

  /** One-line picture of the audio right now, for the debug log. */
  private snapshot(): string {
    const speaking = typeof window !== 'undefined' && 'speechSynthesis' in window && this.opts.voice ? window.speechSynthesis.speaking : false;
    return `ctx=${this.ctx?.state ?? 'none'} keepAlive=${this.keepAlive ? (this.keepAlive.paused ? 'paused' : 'playing') : 'none'} speaking=${speaking} music=${this.timer ? 'on' : 'off'} muted=${this.muted}`;
  }

  cue(cue: SessionCue) {
    logAudio(`cue ${cue.type}${'quarter' in cue ? ` q${cue.quarter + 1}` : ''}: ${this.snapshot()}`);
    if (this.ctx && !this.muted) {
      const t = this.ctx.currentTime + 0.01;
      for (const [freq, offset, length] of CUES[cue.type]) this.tone(freq, t + offset, length, 'sine', 0.35);
    }
    const text = voiceText(cue);
    if (text && this.opts.voice && !this.muted && 'speechSynthesis' in window) {
      // iPhones can interrupt the audio while the voice talks, so bring sound back when it ends.
      speak(text, undefined, () => {
        logAudio(`voice ended: ${this.snapshot()}`);
        this.recover();
      });
      setTimeout(() => {
        logAudio(`300ms after voice started: ${this.snapshot()}`);
        this.recover();
      }, 300);
    }
  }

  /**
   * If the phone interrupted or suspended the audio (for example while the voice spoke), start it
   * again: resume the context, restart the silent track, and let the music carry on from now.
   */
  recover() {
    if (this.paused || !this.ctx) return;
    if (this.ctx.state !== 'running' || this.keepAlive?.paused) logAudio(`recovering: ${this.snapshot()}`);
    if (this.ctx.state !== 'running') void this.ctx.resume();
    if (this.keepAlive?.paused) void this.keepAlive.play().catch(() => undefined);
    if (this.timer && this.nextTime < this.ctx.currentTime) this.nextTime = this.ctx.currentTime + 0.1;
  }

  setQuarter(quarter: number) {
    if (quarter !== this.quarter) logAudio(`quarter ${quarter + 1}: ${this.snapshot()}`);
    this.quarter = quarter;
  }

  startMusic() {
    if (!this.ctx || !this.opts.music || this.timer) return;
    this.nextTime = this.ctx.currentTime + 0.1;
    this.timer = setInterval(() => this.schedule(), 100);
  }

  private schedule() {
    if (!this.ctx) return;
    if (this.ctx.state !== 'running') this.recover();
    while (this.nextTime < this.ctx.currentTime + 0.3) {
      const { melody, bass } = musicStep(this.step);
      const len = stepSeconds(this.quarter);
      if (melody !== null) this.tone(melody, this.nextTime, len * 0.9, 'triangle', 0.12);
      if (bass !== null) this.tone(bass, this.nextTime, len * 1.8, 'sine', 0.1);
      this.nextTime += len;
      this.step += 1;
    }
  }

  stopMusic() {
    if (this.timer) clearInterval(this.timer);
    this.timer = null;
  }

  /** Pause everything (timer paused). */
  suspend() {
    this.paused = true;
    this.stopMusic();
    if (this.ctx) void this.ctx.suspend();
    this.cancelSpeech();
  }

  resume() {
    this.paused = false;
    if (this.ctx) void this.ctx.resume();
    this.startMusic();
  }

  /**
   * Called when the brush finishes on its own. Lets the final chime and the spoken
   * "All done!" play out, then releases the audio. (close() would cut them off.)
   */
  finish() {
    this.stopMusic();
    this.releaseKeepAlive(FINISH_GRACE_MS);
    const ctx = this.ctx;
    this.ctx = null;
    this.master = null;
    if (ctx) setTimeout(() => void ctx.close(), FINISH_GRACE_MS);
  }

  private releaseKeepAlive(afterMs: number) {
    const el = this.keepAlive;
    this.keepAlive = null;
    if (!el) return;
    const stop = () => el.pause();
    if (afterMs > 0) setTimeout(stop, afterMs);
    else stop();
  }

  /** Stops everything right now, for example when he leaves with Stop. */
  close() {
    this.stopMusic();
    this.releaseKeepAlive(0);
    this.cancelSpeech();
    if (this.ctx) void this.ctx.close();
    this.ctx = null;
    this.master = null;
  }
}

/**
 * Plays a short list of notes on its own audio context and releases it afterwards (reveal sounds).
 * Best effort: if the browser blocks audio, nothing happens. Returns a function that stops it early.
 */
export function playNotes(notes: Array<[number, number, number]>, volume = 0.3, wave: OscillatorType = 'sine'): () => void {
  const Ctor = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctor || notes.length === 0) return () => undefined;
  try {
    (navigator as unknown as { audioSession?: { type: string } }).audioSession!.type = 'playback';
  } catch {
    // Not supported here; sound still plays on most phones.
  }
  const ctx = new Ctor();
  void ctx.resume();
  const master = ctx.createGain();
  master.gain.value = 0.5;
  master.connect(ctx.destination);
  const now = ctx.currentTime + 0.02;
  let end = 0;
  for (const [freq, offset, length] of notes) {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = wave;
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(0.0001, now + offset);
    gain.gain.exponentialRampToValueAtTime(volume, now + offset + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + offset + length);
    osc.connect(gain).connect(master);
    osc.start(now + offset);
    osc.stop(now + offset + length + 0.05);
    end = Math.max(end, offset + length);
  }
  const timer = setTimeout(() => void ctx.close(), (end + 0.5) * 1000);
  return () => {
    clearTimeout(timer);
    void ctx.close();
  };
}
