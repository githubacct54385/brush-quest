import { describe, expect, it } from 'vitest';

function luminance(hex: string): number {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(a: string, b: string): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

/** Text and background pairs used by the reef theme (see styles.css). WCAG AA needs 4.5 (3 for large text). */
const PAIRS: Array<[string, string, string, number]> = [
  ['body text on the panel', '#0b3a4d', '#eefbfd', 4.5],
  ['muted text on the panel', '#3d5f6b', '#eefbfd', 4.5],
  ['button text on the teal button', '#ffffff', '#0b7f8f', 4.5],
  ['secondary button text', '#0b3a4d', '#d9f3f5', 4.5],
  ['danger text on the panel', '#a02622', '#eefbfd', 4.5],
  ['locked slot text', '#4d7480', '#e4f4f6', 4.5],
  ['buddy message', '#0b3a4d', '#fff4c7', 4.5],
];

describe('reef theme contrast', () => {
  it.each(PAIRS)('%s', (_name, fg, bg, min) => {
    expect(contrast(fg, bg)).toBeGreaterThanOrEqual(min);
  });
});
