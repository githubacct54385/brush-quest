import { CreatureArt } from './CreatureArt';
import { PLAQUE_BUGS, bugsLeft, creatureMove, quarterSide } from '../core/scene';
import { QuarterMoment } from './QuarterMoment';

// Where the plaque bugs sit on the tooth (viewBox 0 0 240 200).
const SPOTS: Array<[number, number]> = [
  [86, 52],
  [120, 40],
  [154, 52],
  [78, 88],
  [112, 82],
  [146, 88],
  [166, 112],
  [96, 116],
];

function Bug({ x, y, gone }: { x: number; y: number; gone: boolean }) {
  return (
    <g class={gone ? 'bug bug-gone' : 'bug'} transform={`translate(${x} ${y})`}>
      <g class="bug-body">
        <ellipse rx="11" ry="9" fill="#9aa84a" />
        <path d="M-9 -4 l-5 -4 M-10 2 l-6 0 M-8 7 l-5 4 M9 -4 l5 -4 M10 2 l6 0 M8 7 l5 4" stroke="#6d7a2d" stroke-width="2" stroke-linecap="round" />
        <circle cx="-4" cy="-2" r="3" fill="#fff" />
        <circle cx="4" cy="-2" r="3" fill="#fff" />
        <circle cx="-4" cy="-2" r="1.3" fill="#0b3a4d" />
        <circle cx="4" cy="-2" r="1.3" fill="#0b3a4d" />
      </g>
    </g>
  );
}

function Spark({ x, y, on }: { x: number; y: number; on: boolean }) {
  // The animation sets a CSS transform, so the position lives on an outer group.
  return (
    <g transform={`translate(${x} ${y})`}>
      <path
        class={on ? 'spark spark-on' : 'spark'}
        d="M0 -9 L2.5 -2.5 L9 0 L2.5 2.5 L0 9 L-2.5 2.5 L-9 0 L-2.5 -2.5z"
        fill="#fff"
        stroke="#ffb300"
        stroke-width="1.5"
      />
    </g>
  );
}

/**
 * The creature scrubs one big tooth with a toothbrush. Plaque bugs vanish as the
 * quarter's countdown runs, and sparkles appear where the tooth is clean.
 */
export function ToothScene({
  creature,
  progress,
  paused,
  quarter = 0,
}: {
  creature: { id: string; form: 1 | 2 | 3 };
  progress: number;
  paused: boolean;
  /** Which quarter of the mouth, 0 to 3. */
  quarter?: number;
}) {
  const left = bugsLeft(progress);
  const side = quarterSide(quarter);
  const move = creatureMove(progress);
  return (
    <div class={`scene scene-q${side.right ? 'r' : 'l'}${side.bottom ? 'b' : 't'}${paused ? ' scene-paused' : ''}`} role="img" aria-label={`${left} plaque bugs left on the tooth`}>
      <QuarterMoment quarter={quarter} />
      {/* The tooth and the creature share one box with the tooth's own proportions, so the brush always stays on the tooth. */}
      <div class="tooth-box">
      <svg class="tooth" viewBox="0 0 240 200" aria-hidden="true">
        {/* Soft shadow, then a rounded gum */}
        <ellipse cx="120" cy="190" rx="92" ry="8" fill="#0b3a4d" opacity="0.12" />
        <path d="M22 198 Q16 198 18 190 Q30 168 120 166 Q210 168 222 190 Q224 198 218 198z" fill="#ff9fb2" />
        <path d="M40 182 Q120 170 200 182" fill="none" stroke="#ffc2cf" stroke-width="4" stroke-linecap="round" />
        {/* Tooth */}
        <path
          d="M52 54 Q52 16 96 16 Q120 28 144 16 Q188 16 188 54 Q196 108 176 150 Q168 186 150 152 Q134 120 120 150 Q106 186 90 152 Q64 108 52 54z"
          fill="#ffffff"
          stroke="#b8dfe8"
          stroke-width="4"
        />
        <path d="M68 40 Q76 28 92 28" fill="none" stroke="#e3f6fb" stroke-width="6" stroke-linecap="round" />
        {SPOTS.slice(0, PLAQUE_BUGS).map(([x, y], i) => (
          <Spark key={`s${i}`} x={x} y={y} on={i >= left} />
        ))}
        {SPOTS.slice(0, PLAQUE_BUGS).map(([x, y], i) => (
          <Bug key={`b${i}`} x={x} y={y} gone={i >= left} />
        ))}
      </svg>
      <div class="scrubber" aria-hidden="true">
        <div class={move ? `scrub-creature move-${move}` : 'scrub-creature'}>
          <CreatureArt id={creature.id} form={creature.form} />
        </div>
        <svg class="brush-tool" viewBox="0 0 70 28">
          <rect x="0" y="9" width="42" height="10" rx="5" fill="#ff7aa8" />
          <rect x="38" y="4" width="26" height="20" rx="4" fill="#8fd3ff" />
          <path d="M44 4 v-4 M50 4 v-5 M56 4 v-4 M62 4 v-3" stroke="#fff" stroke-width="3" stroke-linecap="round" />
        </svg>
      </div>
      </div>
    </div>
  );
}
