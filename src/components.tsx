import { CreatureArt } from './art/CreatureArt';
import { QUARTERS } from './core/session';

/** Mouth seen from the front: four quarters, the current one lit. */
export function MouthDiagram({ active }: { active: number }) {
  // Quadrant order matches QUARTERS: top-left, top-right, bottom-left, bottom-right.
  const cells = [
    { x: 4, y: 4 },
    { x: 104, y: 4 },
    { x: 4, y: 104 },
    { x: 104, y: 104 },
  ];
  return (
    <svg class="mouth" viewBox="0 0 208 208" role="img" aria-label={`Brush the ${QUARTERS[active].label.toLowerCase()} teeth`}>
      {cells.map((c, i) => (
        <rect
          key={QUARTERS[i].id}
          class={i === active ? 'quarter quarter-active' : 'quarter'}
          x={c.x}
          y={c.y}
          width={100}
          height={100}
          rx={22}
        />
      ))}
      {/* Sparkles twinkle on the quarter being brushed. */}
      {[0, 1, 2].map((i) => (
        <circle
          key={`${active}-${i}`}
          class="sparkle"
          style={{ animationDelay: `${i * 0.4}s` }}
          cx={cells[active].x + 28 + i * 22}
          cy={cells[active].y + (i % 2 === 0 ? 34 : 66)}
          r={6}
        />
      ))}
    </svg>
  );
}

/** His newest creature (or a friendly blob before he has one) bounces while he brushes. */
export function Buddy({ message, creature }: { message: string; creature?: { id: string; form: 1 | 2 | 3 } }) {
  return (
    <div class="buddy-wrap">
      {creature ? (
        <div class="buddy" aria-hidden="true">
          <CreatureArt id={creature.id} form={creature.form} />
        </div>
      ) : (
      <svg class="buddy" viewBox="0 0 100 90" aria-hidden="true">
        <ellipse cx="50" cy="52" rx="38" ry="32" fill="#8fd3ff" />
        <circle cx="38" cy="46" r="6" fill="#23407a" />
        <circle cx="62" cy="46" r="6" fill="#23407a" />
        <circle cx="40" cy="44" r="2" fill="#fff" />
        <circle cx="64" cy="44" r="2" fill="#fff" />
        <path d="M36 62 Q50 76 64 62" fill="none" stroke="#23407a" stroke-width="4" stroke-linecap="round" />
      </svg>
      )}
      <p class="buddy-says" role="status" aria-live="polite">
        {message}
      </p>
    </div>
  );
}

/** Ring that empties as the quarter's time runs out, with the seconds left in the middle. */
export function CountdownRing({ progress, seconds }: { progress: number; seconds: number }) {
  const r = 52;
  const circumference = 2 * Math.PI * r;
  return (
    <svg class="ring" viewBox="0 0 120 120" role="timer" aria-label={`${seconds} seconds left`}>
      <circle class="ring-track" cx="60" cy="60" r={r} />
      <circle
        class="ring-fill"
        cx="60"
        cy="60"
        r={r}
        stroke-dasharray={circumference}
        stroke-dashoffset={circumference * progress}
        transform="rotate(-90 60 60)"
      />
      <text class="ring-seconds" x="60" y="56" text-anchor="middle" dominant-baseline="central">
        {seconds}
      </text>
      <text class="ring-unit" x="60" y="84" text-anchor="middle" dominant-baseline="central">
        sec
      </text>
    </svg>
  );
}
