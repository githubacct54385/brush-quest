import { describe, expect, it } from 'vitest';
import { TEETH, brushTooth, teethLeft, toothClean, toothColor } from './mouth';

describe('mouth', () => {
  it('has 4 teeth in each quarter, 8 per arch, each column used once per arch', () => {
    expect(TEETH).toHaveLength(16);
    for (const upper of [true, false]) {
      const cols = TEETH.filter((t) => t.upper === upper).map((t) => t.column).sort();
      expect(cols).toEqual([0, 1, 2, 3, 4, 5, 6, 7]);
    }
  });

  it('cleans one tooth at a time across the quarter', () => {
    const q0 = TEETH.filter((t) => t.quarter === 0);
    expect(q0.map((t) => toothClean(t, 0, 0))).toEqual([0, 0, 0, 0]);
    expect(q0.map((t) => toothClean(t, 0, 0.125))).toEqual([0.5, 0, 0, 0]);
    expect(q0.map((t) => toothClean(t, 0, 0.5))).toEqual([1, 1, 0, 0]);
    expect(q0.map((t) => toothClean(t, 0, 1))).toEqual([1, 1, 1, 1]);
    expect(teethLeft(0, 0.5)).toBe(2);
  });

  it('keeps earlier quarters clean and later ones dingy', () => {
    const [a] = TEETH.filter((t) => t.quarter === 0);
    const [d] = TEETH.filter((t) => t.quarter === 3);
    expect(toothClean(a!, 2, 0)).toBe(1);
    expect(toothClean(d!, 2, 0.9)).toBe(0);
  });

  it('moves the brush tooth by tooth and stays on the last tooth at the end', () => {
    expect(brushTooth(0, 0).order).toBe(0);
    expect(brushTooth(0, 0.3).order).toBe(1);
    expect(brushTooth(0, 1).order).toBe(3);
    expect(brushTooth(3, 0.6)).toMatchObject({ quarter: 3, order: 2, upper: false });
  });

  it('blends from yellow to white', () => {
    expect(toothColor(0)).toBe('#f0d88a');
    expect(toothColor(1)).toBe('#ffffff');
    expect(toothColor(Number.NaN)).toBe('#f0d88a');
  });
});
