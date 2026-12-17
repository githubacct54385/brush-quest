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
