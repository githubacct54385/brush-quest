import src from './Reef.tsx?raw';
import css from '../styles.css?raw';
import { describe, expect, it } from 'vitest';

describe('reef fish', () => {
  it('faces the way it swims: head (eye) on the right, tail on the left, moving right', () => {
    const fish = src.slice(src.indexOf('class="swim"'));
    const tailX = Number(/L(\d+) -8 L\d+ 8z/.exec(fish)?.[1]);
    const eyeX = Number(/<circle cx="(\d+)"/.exec(fish)?.[1]);
    expect(tailX).toBeLessThan(eyeX);
    const keyframes = css.slice(css.indexOf('@keyframes swim'));
    const xs = [...keyframes.slice(0, keyframes.indexOf('/* Reduced motion')).matchAll(/translate\((-?\d+)px/g)].map((m) => Number(m[1]));
    expect(xs.length).toBeGreaterThanOrEqual(2);
    expect([...xs]).toEqual([...xs].sort((a, b) => a - b));
  });

  it('the second fish also faces the way it swims (tail left of eye)', () => {
    const fish2 = src.slice(src.indexOf('swim swim-2'));
    const tailX = Number(/L(\d+) -8 L\d+ 8z/.exec(fish2)?.[1]);
    const eyeX = Number(/<circle cx="(\d+)"/.exec(fish2)?.[1]);
    expect(tailX).toBeLessThan(eyeX);
  });
});
