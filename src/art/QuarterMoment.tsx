const INK = '#23407a';

/**
 * A small friend for each quarter of the mouth, so every part of the brush feels like a new place:
 * a starfish, a jellyfish, a treasure chest and a crab. Original, simple SVG.
 */
export function QuarterMoment({ quarter }: { quarter: number }) {
  const q = Math.min(3, Math.max(0, quarter));
  return (
    <svg class={`moment moment-${q}`} viewBox="0 0 60 60" aria-hidden="true">
      {q === 0 && (
        <g class="moment-bob">
          <path d="M30 6 L37 22 L54 24 L41 36 L45 53 L30 44 L15 53 L19 36 L6 24 L23 22z" fill="#ff8c6b" stroke={INK} stroke-width="3" stroke-linejoin="round" />
          <circle cx="25" cy="29" r="2" fill={INK} />
          <circle cx="35" cy="29" r="2" fill={INK} />
        </g>
      )}
      {q === 1 && (
        <g class="moment-bob">
          <path d="M10 28 Q10 6 30 6 Q50 6 50 28z" fill="#c7a8ff" stroke={INK} stroke-width="3" stroke-linejoin="round" />
          <path d="M16 28 V46 M24 28 V52 M32 28 V46 M40 28 V52" stroke="#a37bff" stroke-width="3" stroke-linecap="round" fill="none" />
          <circle cx="24" cy="19" r="2" fill={INK} />
          <circle cx="36" cy="19" r="2" fill={INK} />
        </g>
      )}
      {q === 2 && (
        <g class="moment-bob">
          <rect x="8" y="26" width="44" height="26" rx="4" fill="#c98a4b" stroke={INK} stroke-width="3" />
          <path d="M8 28 Q8 10 30 10 Q52 10 52 28z" fill="#e3a964" stroke={INK} stroke-width="3" stroke-linejoin="round" />
          <rect x="25" y="26" width="10" height="10" rx="2" fill="#ffd34d" stroke={INK} stroke-width="2.5" />
        </g>
      )}
      {q === 3 && (
        <g class="moment-bob">
          <ellipse cx="30" cy="36" rx="18" ry="12" fill="#ff7a6b" stroke={INK} stroke-width="3" />
          <path d="M12 30 Q2 22 8 12 M48 30 Q58 22 52 12" fill="none" stroke="#ff7a6b" stroke-width="5" stroke-linecap="round" />
          <circle cx="23" cy="30" r="3" fill="#fff" stroke={INK} stroke-width="2" />
          <circle cx="37" cy="30" r="3" fill="#fff" stroke={INK} stroke-width="2" />
        </g>
      )}
    </svg>
  );
}
