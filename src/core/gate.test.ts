import { describe, expect, it } from 'vitest';
import { checkGate, makeGate } from './gate';

describe('parent gate', () => {
  it('asks a times-table question with the right answer', () => {
    const g = makeGate(() => 0); // 6 x 6
    expect(g.question).toBe('What is 6 × 6?');
    expect(g.answer).toBe(36);
    expect(makeGate(() => 0.999).answer).toBe(81);
  });
  it('always gives answers a young child is unlikely to guess', () => {
    for (let i = 0; i < 100; i++) expect(makeGate().answer).toBeGreaterThanOrEqual(36);
  });
  it('accepts the answer, tolerating spaces', () => {
    const g = makeGate(() => 0);
    expect(checkGate(g, '36')).toBe(true);
    expect(checkGate(g, ' 36 ')).toBe(true);
  });
  it('rejects wrong, empty and odd input', () => {
    const g = makeGate(() => 0);
    for (const bad of ['', '35', '36.0', '3 6', 'thirty six', '036x', '1e2']) expect(checkGate(g, bad)).toBe(false);
  });
});
