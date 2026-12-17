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
    </svg>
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
      <text class="ring-seconds" x="60" y="60" text-anchor="middle" dominant-baseline="central">
        {seconds}
      </text>
    </svg>
  );
}
