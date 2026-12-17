import { describe, expect, it, vi } from 'vitest';
import { FINISH_GRACE_MS, Sound } from './audio';

describe('Sound.finish', () => {
  it('lets the finish chime and speech play out instead of cutting them off', () => {
    vi.useFakeTimers();
    const close = vi.fn(() => Promise.resolve());
    const cancel = vi.fn();
    vi.stubGlobal('window', { speechSynthesis: { cancel, speak: vi.fn() } });
    const sound = new Sound({ music: true, voice: true });
    (sound as unknown as { ctx: unknown }).ctx = { close };
    sound.finish();
    expect(cancel).not.toHaveBeenCalled();
    expect(close).not.toHaveBeenCalled();
    vi.advanceTimersByTime(FINISH_GRACE_MS + 1);
    expect(close).toHaveBeenCalledTimes(1);
    expect(cancel).not.toHaveBeenCalled();
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });
  it('close() still stops speech and audio immediately', () => {
    const close = vi.fn(() => Promise.resolve());
    const cancel = vi.fn();
    vi.stubGlobal('window', { speechSynthesis: { cancel } });
    const sound = new Sound({ music: true, voice: true });
    (sound as unknown as { ctx: unknown }).ctx = { close };
    sound.close();
    expect(cancel).toHaveBeenCalled();
    expect(close).toHaveBeenCalled();
    vi.unstubAllGlobals();
  });
});

describe('Sound.unlock', () => {
  const fakeCtx = (state: string) => ({
    state,
    resume: vi.fn(() => Promise.resolve()),
    createGain: () => ({ gain: { value: 0 }, connect: vi.fn() }),
    createBuffer: () => ({}),
    createBufferSource: () => ({ connect: vi.fn(), start: vi.fn(), buffer: null }),
    destination: {},
    close: vi.fn(),
  });
  it('asks for a playback audio session, resumes audio and primes speech inside the tap', () => {
    const speak = vi.fn();
    const audioSession = { type: 'auto' };
    const ctx = fakeCtx('suspended');
    vi.stubGlobal('navigator', { audioSession });
    vi.stubGlobal('SpeechSynthesisUtterance', class { constructor(public text: string) {} volume = 1; });
    vi.stubGlobal('window', { AudioContext: function () { return ctx; }, speechSynthesis: { speak, cancel: vi.fn() } });
    const sound = new Sound({ music: true, voice: true });
    sound.unlock();
    expect(audioSession.type).toBe('playback');
    expect(ctx.resume).toHaveBeenCalled();
    expect(speak).toHaveBeenCalledTimes(1);
    expect(sound.state()).toBe('blocked');
    ctx.state = 'running';
    expect(sound.state()).toBe('running');
    vi.unstubAllGlobals();
  });
  it('reports none when the browser has no audio', () => {
    vi.stubGlobal('navigator', {});
    vi.stubGlobal('window', {});
    const sound = new Sound({ music: true, voice: true });
    sound.unlock();
    expect(sound.state()).toBe('none');
    vi.unstubAllGlobals();
  });
});

describe('Sound.recover', () => {
  const setup = (state: string) => {
    const resume = vi.fn(() => Promise.resolve());
    const sound = new Sound({ music: true, voice: true });
    const inner = sound as unknown as { ctx: unknown; keepAlive: unknown; timer: unknown; nextTime: number };
    inner.ctx = { state, resume, suspend: vi.fn(() => Promise.resolve()), currentTime: 10 };
    const play = vi.fn(() => Promise.resolve());
    inner.keepAlive = { paused: true, play };
    inner.timer = 1;
    inner.nextTime = 5;
    return { sound, inner, resume, play };
  };

  it('brings sound back after the phone interrupts it while the voice speaks', () => {
    const { sound, inner, resume, play } = setup('interrupted');
    sound.recover();
    expect(resume).toHaveBeenCalled();
    expect(play).toHaveBeenCalled();
    expect(inner.nextTime).toBeGreaterThan(10);
  });

  it('does nothing while the brush is paused', () => {
    vi.stubGlobal('window', { speechSynthesis: { cancel: vi.fn() } });
    const { sound, resume } = setup('suspended');
    sound.suspend();
    resume.mockClear();
    sound.recover();
    expect(resume).not.toHaveBeenCalled();
    vi.unstubAllGlobals();
  });
});

describe('Voice off', () => {
  it('never touches the speech engine', () => {
    vi.useFakeTimers();
    const speechSynthesis = new Proxy({}, { get: () => { throw new Error('speechSynthesis was used'); } });
    vi.stubGlobal('window', { speechSynthesis });
    const sound = new Sound({ music: true, voice: false });
    const inner = sound as unknown as { ctx: unknown };
    inner.ctx = { state: 'running', currentTime: 0, resume: vi.fn(), suspend: vi.fn(() => Promise.resolve()), close: vi.fn(() => Promise.resolve()), createOscillator: vi.fn() };
    expect(() => {
      sound.cue({ type: 'quarterChange', quarter: 1 } as never);
      sound.setMuted(true);
      sound.suspend();
      sound.resume();
      sound.close();
    }).not.toThrow();
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  it('setVoice switches the voice on and off', () => {
    const sound = new Sound({ music: true, voice: true });
    expect(sound.setVoice(false)).toEqual({ music: true, voice: false });
    expect(sound.voiceOn).toBe(false);
  });
});
