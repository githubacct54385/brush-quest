/** The mouth on the brush screen: 16 teeth, 4 per quarter, cleaned one at a time. Pure maths, easy to test. */

export const TEETH_PER_QUARTER = 4;

export interface Tooth {
  /** Which quarter it belongs to: 0 top left, 1 top right, 2 bottom left, 3 bottom right. */
  quarter: number;
  /** Order the brush visits it within its quarter, 0 first. */
  order: number;
  /** Position across the arch, 0 (far left) to 7 (far right). */
  column: number;
  upper: boolean;
}

/** All 16 teeth. Left quarters are brushed from the back toward the middle, right quarters from the middle out. */
export const TEETH: Tooth[] = [0, 1, 2, 3].flatMap((quarter) =>
  [0, 1, 2, 3].map((order) => {
    const right = quarter === 1 || quarter === 3;
    return { quarter, order, column: right ? 4 + order : order, upper: quarter < 2 };
  }),
);

const clamp01 = (n: number) => Math.min(1, Math.max(0, Number.isFinite(n) ? n : 0));

/** How clean a tooth is, 0 (dingy) to 1 (sparkling), given the current quarter and progress (0 to 1) within it. */
export function toothClean(tooth: Tooth, quarter: number, progress: number): number {
  if (tooth.quarter < quarter) return 1;
  if (tooth.quarter > quarter) return 0;
  return clamp01(clamp01(progress) * TEETH_PER_QUARTER - tooth.order);
}

/** The tooth the brush is on right now. */
export function brushTooth(quarter: number, progress: number): Tooth {
  const q = Math.min(3, Math.max(0, Math.floor(Number.isFinite(quarter) ? quarter : 0)));
  const order = Math.min(TEETH_PER_QUARTER - 1, Math.floor(clamp01(progress) * TEETH_PER_QUARTER));
  return TEETH.find((t) => t.quarter === q && t.order === order)!;
}

/** Teeth in this quarter not yet fully clean. */
export function teethLeft(quarter: number, progress: number): number {
  return TEETH.filter((t) => t.quarter === quarter && toothClean(t, quarter, progress) < 1).length;
}

/** Blend from a dingy yellow to white as the tooth gets clean. Returns an #rrggbb colour. */
export function toothColor(clean: number): string {
  const c = clamp01(clean);
  const from = [0xf0, 0xd8, 0x8a];
  const to = [0xff, 0xff, 0xff];
  return `#${from.map((f, i) => Math.round(f + (to[i]! - f) * c).toString(16).padStart(2, '0')).join('')}`;
}
