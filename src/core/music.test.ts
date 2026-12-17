import { describe, expect, it } from 'vitest';
import { musicStep, stepSeconds, tempoFor } from './music';

describe('music', () => {
  it('loops every 16 steps', () => {
    for (let i = 0; i < 16; i++) expect(musicStep(i)).toEqual(musicStep(i + 16));
  });
  it('stays in a pleasant, audible range', () => {
    for (let i = 0; i < 16; i++) {
      const { melody, bass } = musicStep(i);
      if (melody !== null) expect(melody).toBeGreaterThan(250);
      if (melody !== null) expect(melody).toBeLessThan(900);
      if (bass !== null) expect(bass).toBeGreaterThan(100);
      if (bass !== null) expect(bass).toBeLessThan(250);
    }
  });
  it('has some rests and some notes', () => {
    const steps = Array.from({ length: 16 }, (_, i) => musicStep(i));
    expect(steps.some((s) => s.melody === null)).toBe(true);
    expect(steps.some((s) => s.melody !== null)).toBe(true);
    expect(steps.some((s) => s.bass !== null)).toBe(true);
  });
  it('handles negative steps without crashing', () => {
    expect(musicStep(-1)).toEqual(musicStep(15));
  });
  it('speeds up each quarter and clamps', () => {
    expect(tempoFor(0)).toBeLessThan(tempoFor(1));
    expect(tempoFor(2)).toBeLessThan(tempoFor(3));
    expect(tempoFor(9)).toBe(tempoFor(3));
    expect(tempoFor(-4)).toBe(tempoFor(0));
    expect(stepSeconds(0)).toBeGreaterThan(stepSeconds(3));
  });
});
