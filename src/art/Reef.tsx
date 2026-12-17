/**
 * Decorative coral reef along the bottom of the screen. Original, pure SVG,
 * no external files. Fixed to the bottom of the phone-width column.
 */
export function Reef() {
  return (
    <div class="reef" aria-hidden="true">
      <svg viewBox="0 0 430 140" preserveAspectRatio="xMidYMax slice">
        {/* Sand */}
        <path d="M0 118 Q60 104 120 114 T250 112 T360 114 T430 108 V140 H0z" fill="#f3dca0" />
        <path d="M0 128 Q80 118 160 126 T330 124 T430 126 V140 H0z" fill="#e8c97c" />

        {/* Seaweed */}
        <g class="sway s1">
          <path d="M40 124 Q28 96 42 74 Q54 52 40 28" fill="none" stroke="#2f9e6a" stroke-width="9" stroke-linecap="round" />
        </g>
        <g class="sway s2">
          <path d="M60 126 Q72 100 58 80 Q46 60 60 40" fill="none" stroke="#45b97c" stroke-width="7" stroke-linecap="round" />
        </g>
        <g class="sway s3">
          <path d="M392 124 Q380 98 394 78 Q406 58 392 36" fill="none" stroke="#2f9e6a" stroke-width="9" stroke-linecap="round" />
        </g>

        {/* Branching coral, pink */}
        <g fill="none" stroke="#ff7f9c" stroke-width="9" stroke-linecap="round">
          <path d="M110 124 V92 M110 104 L94 84 M110 98 L126 78 M94 84 V70 M126 78 V64" />
        </g>
        <circle cx="94" cy="68" r="5" fill="#ffb3c6" />
        <circle cx="126" cy="62" r="5" fill="#ffb3c6" />

        {/* Brain coral, orange */}
        <ellipse cx="190" cy="120" rx="34" ry="22" fill="#ff9a5c" />
        <path d="M168 112 q8 -8 16 0 t16 0 t16 0 M170 122 q8 -8 16 0 t16 0 t14 0" fill="none" stroke="#e5743a" stroke-width="3" stroke-linecap="round" />

        {/* Sea fan, purple */}
        <g transform="translate(262 124)">
          <path d="M0 0 L-26 -52 Q0 -70 26 -52z" fill="#b48cf0" opacity="0.9" />
          <path d="M0 0 V-56 M0 0 L-14 -54 M0 0 L14 -54" stroke="#8a62d0" stroke-width="2.5" />
        </g>

        {/* Tube coral, yellow */}
        <g fill="#ffd54a" stroke="#e0a800" stroke-width="2">
          <rect x="316" y="94" width="12" height="32" rx="6" />
          <rect x="332" y="84" width="12" height="42" rx="6" />
          <rect x="348" y="100" width="12" height="26" rx="6" />
        </g>

        {/* Starfish */}
        <path
          d="M156 138 l4 -9 9 -1 -7 -6 2 -9 -8 5 -8 -5 2 9 -7 6 9 1z"
          fill="#ff6f61"
          transform="translate(-6 -2)"
        />

        {/* A little fish drifting by. It faces right, the way it swims. */}
        <g class="swim">
          <path d="M14 0 Q30 -10 46 0 Q30 10 14 0z" fill="#ffb347" />
          <path d="M14 0 L2 -8 L2 8z" fill="#ff8c42" />
          <circle cx="38" cy="-2" r="1.8" fill="#0b3a4d" />
        </g>

        {/* A smaller, slower fish further back, also facing right. */}
        <g transform="translate(0 -24) scale(0.7)">
          <g class="swim swim-2">
            <path d="M14 0 Q30 -10 46 0 Q30 10 14 0z" fill="#ff7a9a" />
            <path d="M14 0 L2 -8 L2 8z" fill="#e0527a" />
            <circle cx="38" cy="-2" r="1.8" fill="#0b3a4d" />
          </g>
        </g>

        {/* Bubbles drifting up from the seaweed. */}
        <circle class="rise r1" cx="104" cy="110" r="3" fill="none" stroke="#e8fbff" stroke-width="1.5" />
        <circle class="rise r2" cx="268" cy="112" r="2.2" fill="none" stroke="#e8fbff" stroke-width="1.5" />
        <circle class="rise r3" cx="352" cy="108" r="3.4" fill="none" stroke="#e8fbff" stroke-width="1.5" />
      </svg>
    </div>
  );
}
