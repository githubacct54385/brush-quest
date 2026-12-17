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
