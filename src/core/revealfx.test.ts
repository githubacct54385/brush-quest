import { describe, expect, it } from 'vitest';
import { confettiPieces, drumrollNotes, fanfareNotes } from './revealfx';

describe('reveal effects', () => {
  it('fills the suspense with a drumroll that speeds up', () => {
    const notes = drumrollNotes(2000);
    expect(notes.length).toBeGreaterThan(8);
    expect(Math.max(...notes.map((n) => n[1] + n[2]))).toBeLessThanOrEqual(2.1);
    const gaps = notes.slice(1).map((n, i) => n[1] - (notes[i]?.[1] ?? 0));
    expect(gaps[gaps.length - 1]).toBeLessThan(gaps[0] ?? 0);
  });
  it('gives rare creatures a longer fanfare and more confetti', () => {
    expect(fanfareNotes(true).length).toBeGreaterThan(fanfareNotes(false).length);
    expect(confettiPieces(true).length).toBeGreaterThan(confettiPieces(false).length);
  });
  it('keeps confetti on screen', () => {
    for (const p of confettiPieces(true)) {
      expect(p.left).toBeGreaterThanOrEqual(0);
      expect(p.left).toBeLessThan(100);
    }
  });
});
