import type { AccessoryKind, StickerShape } from '../core/collectibles';
import { CreatureArt } from './CreatureArt';
import { creatureMove } from '../core/scene';
import { TEETH, brushTooth, teethLeft, toothClean, toothColor, type Tooth } from '../core/mouth';

// Drawing space: viewBox 0 0 360 240. The mouth is a wide smile with 8 upper and 8 lower teeth.
const MID = 3.5;
const curve = (column: number) => ((column - MID) / MID) ** 2;

interface Box {
  x: number;
  y: number;
  w: number;
  h: number;
  cx: number;
  cy: number;
}

/** Where a tooth sits. The arches curve up at the ends like a smile, and the back teeth are a little smaller. */
function toothBox(t: Tooth): Box {
  const off = Math.abs(t.column - MID);
  const cx = 180 + (t.column - MID) * 33;
  const w = 32 - off * 1.6;
  if (t.upper) {
    const h = 50 - off * 3;
    const top = 62 - 12 * curve(t.column);
    return { x: cx - w / 2, y: top - 12, w, h: h + 12, cx, cy: top + h / 2 };
  }
  const h = 40 - off * 3;
  const bottom = 186 - 12 * curve(t.column);
  return { x: cx - w / 2, y: bottom - h, w, h: h + 12, cx, cy: bottom - h / 2 };
}

const STAR = 'M0 -7 L2 -2 L7 0 L2 2 L0 7 L-2 2 L-7 0 L-2 -2z';

function ToothShape({ tooth, clean, active }: { tooth: Tooth; clean: number; active: boolean }) {
  const b = toothBox(tooth);
  const dirt = (1 - clean) * 0.85;
  return (
    <g class={active ? 'mtooth mtooth-active' : 'mtooth'}>
      <rect x={b.x} y={b.y} width={b.w} height={b.h} rx={10} fill={toothColor(clean)} stroke={clean >= 1 ? '#bfe6ee' : '#e2cf9a'} stroke-width="2.5" />
      {/* Plaque spots fade away as the brush works. */}
      <ellipse cx={b.cx - 5} cy={b.cy - 3} rx={5} ry={4} fill="#c7a23e" opacity={dirt} />
      <ellipse cx={b.cx + 6} cy={b.cy + 7} rx={4} ry={3} fill="#c7a23e" opacity={dirt} />
      <ellipse cx={b.cx + 3} cy={b.cy - 10} rx={2.5} ry={2} fill="#c7a23e" opacity={dirt} />
      {/* A shine stripe, then a sparkle once the tooth is fully clean. */}
      <rect x={b.x + 5} y={tooth.upper ? b.y + 16 : b.y + 5} width={4} height={b.h * 0.35} rx={2} fill="#fff" opacity={0.4 + clean * 0.6} />
      {clean >= 1 && (
        <g transform={`translate(${b.cx + b.w / 2 - 6} ${tooth.upper ? b.y + b.h - 10 : b.y + 8})`}>
          <path class="tooth-spark" d={STAR} fill="#fff" stroke="#ffb300" stroke-width="1.5" />
        </g>
      )}
    </g>
  );
}

/**
 * A whole smile, seen from the front. The toothbrush cleans one tooth at a time, turning it from yellow to
 * sparkling white, then glides across the mouth to the next quarter. The creature cheers from the side.
 */
export function MouthScene({
  creature,
  accessory,
  sticker,
  progress,
  paused,
  quarter,
}: {
  creature: { id: string; form: 1 | 2 | 3 };
  /** What the friend is wearing, if anything. */
  accessory?: { kind: AccessoryKind; hex: string } | null;
  sticker?: { shape: StickerShape; hex: string } | null;
  /** 0 to 1 within the current quarter. */
  progress: number;
  paused: boolean;
  /** 0 top left, 1 top right, 2 bottom left, 3 bottom right. */
  quarter: number;
}) {
  const target = brushTooth(quarter, progress);
  const at = toothBox(target);
  const right = target.column >= 4;
  const move = creatureMove(progress);
  const left = teethLeft(quarter, progress);
  // CSS transform on an SVG element uses the drawing's own units, so the brush glides between teeth.
  const brushPos = { transform: `translate(${at.cx}px, ${at.cy}px)` };
  return (
    <div class={paused ? 'scene mouth-wrap scene-paused' : 'scene mouth-wrap'} role="img" aria-label={`${left} of 4 teeth left to clean in this part`}>
      <svg class="mouth-scene" viewBox="0 0 360 256" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
        {/* Lips and the inside of the mouth */}
        <rect x="22" y="16" width="316" height="208" rx="100" fill="#ff8fa3" />
        <defs>
          <clipPath id="mouth-inside">
            <rect x="32" y="26" width="296" height="188" rx="92" />
          </clipPath>
        </defs>
        <rect x="32" y="26" width="296" height="188" rx="92" fill="#7d1f42" />
        <g clip-path="url(#mouth-inside)">
        <ellipse cx="180" cy="172" rx="96" ry="34" fill="#e8657f" />
        <path d="M180 150 V176" stroke="#c94a66" stroke-width="3" stroke-linecap="round" />
        {TEETH.map((t) => (
          <ToothShape key={`${t.quarter}-${t.order}`} tooth={t} clean={toothClean(t, quarter, progress)} active={t.quarter === quarter} />
        ))}
        {/* Gums cover the tops of the upper teeth and the bottoms of the lower ones. */}
        <path d="M32 26 H328 V58 Q180 82 32 58 Z" fill="#ff9fb2" />
        <path d="M32 214 H328 V178 Q180 202 32 178 Z" fill="#ff9fb2" />
        <path d="M60 62 Q180 84 300 62" fill="none" stroke="#ffc6d2" stroke-width="3" stroke-linecap="round" opacity="0.8" />
        <path d="M60 182 Q180 204 300 182" fill="none" stroke="#ffc6d2" stroke-width="3" stroke-linecap="round" opacity="0.8" />
        </g>
        {/* The toothbrush: its head sits on the tooth being cleaned, the handle points out of the mouth. */}
        <g class="mbrush" style={brushPos}>
          <g transform={right ? 'scale(-1 1)' : undefined}>
            <g class="mbrush-scrub">
              <rect x="-104" y="-2" width="96" height="14" rx="7" fill="#ff6f9f" stroke="#c94a7a" stroke-width="2" transform="rotate(-8)" />
              <rect x="-16" y="-14" width="32" height="26" rx="7" fill="#5ec8ff" stroke="#2a8fc4" stroke-width="2" />
              <path d="M-11 -14 v-6 M-4 -14 v-7 M3 -14 v-7 M10 -14 v-6" stroke="#fff" stroke-width="3.5" stroke-linecap="round" />
              {/* Foam bubbles */}
              <circle class="foam f1" cx="14" cy="-18" r="5" fill="#fff" />
              <circle class="foam f2" cx="20" cy="-6" r="3.5" fill="#fff" />
              <circle class="foam f3" cx="-18" cy="-20" r="4" fill="#fff" />
            </g>
          </g>
        </g>
        {/* The creature peeks over the lip on the other side, cheering. */}
        <svg x={right ? -6 : 266} y="156" width="100" height="100" overflow="visible">
          <g class={move ? `mbuddy move-${move}` : 'mbuddy mbuddy-bob'}>
            <CreatureArt id={creature.id} form={creature.form} accessory={accessory} sticker={sticker} />
          </g>
        </svg>
      </svg>
    </div>
  );
}
