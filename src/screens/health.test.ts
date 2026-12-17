import { describe, expect, it } from 'vitest';
import src from './ParentScreen.tsx?raw';

describe('grown-ups area', () => {
  it('carries the habit-helper, not-medical-advice note', () => {
    expect(src).toContain('not medical advice');
    expect(src).toContain('pediatrician');
  });
});
