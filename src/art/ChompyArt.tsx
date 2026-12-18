import { useId } from 'preact/hooks';

/**
 * Chompy, the starter friend: a bubbly fish with a toothbrush tail. Each form is drawn on its own
 * (a 240 x 240 drawing shown at half size), so growing up really changes the look.
 * Gradient ids get a per-drawing prefix so several Chompys on one screen never clash.
 */
export function ChompyArt({ form }: { form: 1 | 2 | 3 }) {
  const p = `chompy${useId().replace(/[^a-zA-Z0-9]/g, '')}`;
  const d = (id: string) => `${p}-${id}`;
  const u = (id: string) => `url(#${d(id)})`;
  return (
    <g transform="scale(0.5)">
      <defs>
        <radialGradient id={d('iris')} cx=".45" cy=".35" r=".75">
          <stop offset="0" stop-color="#2fd0ff" />
          <stop offset="1" stop-color="#0a2a63" />
        </radialGradient>
        <radialGradient id={d('fish')} cx=".38" cy=".3" r=".85">
          <stop offset="0" stop-color="#9ff3ec" />
          <stop offset=".6" stop-color="#3cc4cf" />
          <stop offset="1" stop-color="#1a8fa8" />
        </radialGradient>
        <radialGradient id={d('fish3')} cx=".38" cy=".3" r=".85">
          <stop offset="0" stop-color="#a8f0ff" />
          <stop offset=".55" stop-color="#36a9d6" />
          <stop offset="1" stop-color="#1f5fa8" />
        </radialGradient>
        <linearGradient id={d('fin')} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#ffc56b" />
          <stop offset="1" stop-color="#ff6f5b" />
        </linearGradient>
        <linearGradient id={d('gold')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#fff2a6" />
          <stop offset="1" stop-color="#f2a900" />
        </linearGradient>
        <radialGradient id={d('aura')} cx=".5" cy=".5" r=".5">
          <stop offset=".55" stop-color="#fff3b0" stop-opacity=".9" />
          <stop offset="1" stop-color="#fff3b0" stop-opacity="0" />
        </radialGradient>
        <clipPath id={d('c1')}>
          <ellipse cx="116" cy="132" rx="64" ry="60" />
        </clipPath>
        <clipPath id={d('c2')}>
          <ellipse cx="114" cy="124" rx="80" ry="72" />
        </clipPath>
        <clipPath id={d('c3')}>
          <ellipse cx="114" cy="122" rx="84" ry="74" />
        </clipPath>
      </defs>
      {form === 1 && (
        <>
          <ellipse cx="118" cy="212" rx="60" ry="9" fill="#0b3a4d" opacity=".15" />
          <path
            d="M172 132 Q192 112 210 120 Q204 134 210 150 Q192 156 172 132Z"
            fill="#7cd3ff"
            stroke="#2f7fb0"
            stroke-width="5"
            stroke-linejoin="round"
          />
          <path d="M196 120 v28" stroke="#fff" stroke-width="5" stroke-linecap="round" />
          <path d="M98 80 Q104 56 118 70 Q128 54 138 80Z" fill={u('fin')} stroke="#c4472f" stroke-width="5" stroke-linejoin="round" />
          <ellipse cx="116" cy="132" rx="64" ry="60" fill={u('fish')} stroke="#0f6f86" stroke-width="6" />
          <g clip-path={u('c1')}>
            <ellipse cx="116" cy="170" rx="48" ry="34" fill="#e9fffb" />
            <path d="M88 160 Q96 170 104 160" fill="none" stroke="#9fdcd6" stroke-width="3" stroke-linecap="round" />
            <path d="M108 160 Q116 170 124 160" fill="none" stroke="#9fdcd6" stroke-width="3" stroke-linecap="round" />
            <path d="M128 160 Q136 170 144 160" fill="none" stroke="#9fdcd6" stroke-width="3" stroke-linecap="round" />
            <path d="M98 176 Q106 186 114 176" fill="none" stroke="#9fdcd6" stroke-width="3" stroke-linecap="round" />
            <path d="M118 176 Q126 186 134 176" fill="none" stroke="#9fdcd6" stroke-width="3" stroke-linecap="round" />
            <path d="M138 176 Q146 186 154 176" fill="none" stroke="#9fdcd6" stroke-width="3" stroke-linecap="round" />
            <circle cx="150" cy="96" r="6" fill="#1a8fa8" opacity=".35" />
          </g>
          <ellipse cx="86" cy="96" rx="13" ry="7" fill="#fff" opacity=".7" transform="rotate(-35 86 96)" />
          <path d="M56 140 Q40 132 42 150 Q48 160 60 154Z" fill={u('fin')} stroke="#c4472f" stroke-width="4.5" stroke-linejoin="round" />

          <ellipse cx="96" cy="124" rx="19" ry="22" fill="#fff" />
          <ellipse cx="96" cy="124" rx="16" ry="19" fill={u('iris')} />
          <ellipse cx="96" cy="130.65" rx="9.6" ry="5.7" fill="#7fe0ff" opacity=".45" />
          <circle cx="90.88" cy="116.78" r="6.08" fill="#fff" />
          <circle cx="102.4" cy="129.7" r="2.56" fill="#fff" />
          <ellipse cx="138" cy="124" rx="19" ry="22" fill="#fff" />
          <ellipse cx="138" cy="124" rx="16" ry="19" fill={u('iris')} />
          <ellipse cx="138" cy="130.65" rx="9.6" ry="5.7" fill="#7fe0ff" opacity=".45" />
          <circle cx="132.88" cy="116.78" r="6.08" fill="#fff" />
          <circle cx="144.4" cy="129.7" r="2.56" fill="#fff" />
          <ellipse cx="76" cy="150" rx="9" ry="5.5" fill="#ff8fb3" opacity=".75" />
          <ellipse cx="158" cy="150" rx="9" ry="5.5" fill="#ff8fb3" opacity=".75" />
          <path d="M104 152 Q117 170 130 152 Z" fill="#3b1846" stroke="#0f6f86" stroke-width="3.5" stroke-linejoin="round" />
          <path d="M109 153 h7 v5 q0 2 -2 2 h-3 q-2 0 -2 -2Z M118 153 h7 v5 q0 2 -2 2 h-3 q-2 0 -2 -2Z" fill="#fff" />
          <circle cx="118" cy="48" r="13" fill="#dff8ff" opacity=".85" stroke="#fff" stroke-width="2" />
          <circle cx="113.45" cy="43.45" r="3.25" fill="#fff" />
          <circle cx="150" cy="30" r="6" fill="#dff8ff" opacity=".85" stroke="#fff" stroke-width="2" />
          <circle cx="147.9" cy="27.9" r="1.5" fill="#fff" />
        </>
      )}
      {form === 2 && (
        <>
          <ellipse cx="116" cy="214" rx="74" ry="10" fill="#0b3a4d" opacity=".15" />
          <g transform="rotate(-12 196 120)">
            <path
              d="M178 120 Q206 86 236 96 Q226 120 236 146 Q206 154 178 120Z"
              fill="#7cd3ff"
              stroke="#2f7fb0"
              stroke-width="5"
              stroke-linejoin="round"
            />
            <path d="M214 98 v48 M224 98 v48" stroke="#fff" stroke-width="5" stroke-linecap="round" />
          </g>
          <path
            d="M92 58 Q96 26 114 40 Q122 18 136 42 Q154 30 150 62Z"
            fill={u('fin')}
            stroke="#c4472f"
            stroke-width="5"
            stroke-linejoin="round"
          />
          <path d="M112 44 L118 60 M134 44 L130 60" stroke="#ffe2a8" stroke-width="3" stroke-linecap="round" />
          <ellipse cx="114" cy="124" rx="80" ry="72" fill={u('fish')} stroke="#0f6f86" stroke-width="6" />
          <g clip-path={u('c2')}>
            <ellipse cx="114" cy="166" rx="62" ry="42" fill="#e9fffb" />
            <path d="M76 136 Q84 146 92 136" fill="none" stroke="#9fdcd6" stroke-width="3" stroke-linecap="round" />
            <path d="M96 136 Q104 146 112 136" fill="none" stroke="#9fdcd6" stroke-width="3" stroke-linecap="round" />
            <path d="M116 136 Q124 146 132 136" fill="none" stroke="#9fdcd6" stroke-width="3" stroke-linecap="round" />
            <path d="M136 136 Q144 146 152 136" fill="none" stroke="#9fdcd6" stroke-width="3" stroke-linecap="round" />
            <path d="M86 152 Q94 162 102 152" fill="none" stroke="#9fdcd6" stroke-width="3" stroke-linecap="round" />
            <path d="M106 152 Q114 162 122 152" fill="none" stroke="#9fdcd6" stroke-width="3" stroke-linecap="round" />
            <path d="M126 152 Q134 162 142 152" fill="none" stroke="#9fdcd6" stroke-width="3" stroke-linecap="round" />
            <path d="M146 152 Q154 162 162 152" fill="none" stroke="#9fdcd6" stroke-width="3" stroke-linecap="round" />
            <path d="M76 168 Q84 178 92 168" fill="none" stroke="#9fdcd6" stroke-width="3" stroke-linecap="round" />
            <path d="M96 168 Q104 178 112 168" fill="none" stroke="#9fdcd6" stroke-width="3" stroke-linecap="round" />
            <path d="M116 168 Q124 178 132 168" fill="none" stroke="#9fdcd6" stroke-width="3" stroke-linecap="round" />
            <path d="M136 168 Q144 178 152 168" fill="none" stroke="#9fdcd6" stroke-width="3" stroke-linecap="round" />
            <circle cx="72" cy="78" r="6" fill="#1a8fa8" opacity=".35" />
            <circle cx="160" cy="74" r="8" fill="#1a8fa8" opacity=".35" />
            <circle cx="150" cy="96" r="4" fill="#1a8fa8" opacity=".35" />
          </g>
          <ellipse cx="78" cy="78" rx="16" ry="9" fill="#fff" opacity=".7" transform="rotate(-35 78 78)" />
          <path d="M40 128 Q14 112 18 142 Q26 160 46 148Z" fill={u('fin')} stroke="#c4472f" stroke-width="5" stroke-linejoin="round" />
          <path d="M176 150 Q196 160 192 178 Q176 182 168 164Z" fill={u('fin')} stroke="#c4472f" stroke-width="5" stroke-linejoin="round" />

          <ellipse cx="90" cy="108" rx="18" ry="21" fill="#fff" />
          <ellipse cx="90" cy="108" rx="15" ry="18" fill={u('iris')} />
          <ellipse cx="90" cy="114.3" rx="9" ry="5.3999999999999995" fill="#7fe0ff" opacity=".45" />
          <circle cx="85.2" cy="101.16" r="5.7" fill="#fff" />
          <circle cx="96" cy="113.4" r="2.4" fill="#fff" />
          <ellipse cx="140" cy="108" rx="18" ry="21" fill="#fff" />
          <ellipse cx="140" cy="108" rx="15" ry="18" fill={u('iris')} />
          <ellipse cx="140" cy="114.3" rx="9" ry="5.3999999999999995" fill="#7fe0ff" opacity=".45" />
          <circle cx="135.2" cy="101.16" r="5.7" fill="#fff" />
          <circle cx="146" cy="113.4" r="2.4" fill="#fff" />
          <ellipse cx="66" cy="134" rx="10" ry="6" fill="#ff8fb3" opacity=".7" />
          <ellipse cx="164" cy="134" rx="10" ry="6" fill="#ff8fb3" opacity=".7" />
          <path d="M88 134 Q115 170 142 134 Z" fill="#3b1846" stroke="#0f6f86" stroke-width="4" stroke-linejoin="round" />
          <path d="M104 152 Q115 146 126 152 Q115 160 104 152Z" fill="#ff7a9a" />
          <path
            d="M92 135 h46 l-3 8 l-6 -5 l-6 5 l-6 -5 l-6 5 l-6 -5 l-6 5 l-4 -8Z"
            fill="#fff"
            stroke="#cfe3ea"
            stroke-width="1.5"
            stroke-linejoin="round"
          />
          <circle cx="30" cy="56" r="10" fill="#dff8ff" opacity=".85" stroke="#fff" stroke-width="2" />
          <circle cx="26.5" cy="52.5" r="2.5" fill="#fff" />
          <circle cx="46" cy="34" r="6" fill="#dff8ff" opacity=".85" stroke="#fff" stroke-width="2" />
          <circle cx="43.9" cy="31.9" r="1.5" fill="#fff" />
          <circle cx="196" cy="40" r="8" fill="#dff8ff" opacity=".85" stroke="#fff" stroke-width="2" />
          <circle cx="193.2" cy="37.2" r="2" fill="#fff" />
        </>
      )}
      {form === 3 && (
        <>
          <circle cx="118" cy="120" r="118" fill={u('aura')} />
          <ellipse cx="116" cy="218" rx="80" ry="10" fill="#0b3a4d" opacity=".15" />
          <g transform="translate(176 118) scale(.82) translate(-176 -118) rotate(-14 192 118)">
            <path
              d="M176 118 Q208 70 244 82 Q230 118 244 156 Q208 168 176 118Z"
              fill="#7cd3ff"
              stroke="#2f7fb0"
              stroke-width="5"
              stroke-linejoin="round"
            />
            <rect x="174" y="110" width="20" height="16" rx="5" fill={u('gold')} stroke="#c98a00" stroke-width="3" />
            <path d="M210 86 v64 M222 84 v68 M234 86 v64" stroke="#fff" stroke-width="5" stroke-linecap="round" />
            <path d="M246 70 l3 7 7 3 -7 3 -3 7 -3 -7 -7 -3 7 -3z" fill="#fff" />
          </g>
          <path
            d="M78 62 Q72 18 98 34 Q104 0 120 26 Q136 0 142 34 Q168 18 158 62Z"
            fill={u('fin')}
            stroke="#c4472f"
            stroke-width="5"
            stroke-linejoin="round"
          />
          <circle cx="98" cy="34" r="5" fill={u('gold')} stroke="#c98a00" stroke-width="2" />
          <circle cx="120" cy="24" r="6" fill={u('gold')} stroke="#c98a00" stroke-width="2" />
          <circle cx="142" cy="34" r="5" fill={u('gold')} stroke="#c98a00" stroke-width="2" />
          <path
            d="M40 112 Q-6 86 2 132 Q8 168 40 158 Q30 140 46 132Z"
            fill={u('fin')}
            stroke="#c4472f"
            stroke-width="5"
            stroke-linejoin="round"
          />
          <path d="M12 112 Q22 130 34 140 M8 136 Q22 146 34 148" stroke="#ffe2a8" stroke-width="3" fill="none" stroke-linecap="round" />
          <ellipse cx="114" cy="122" rx="84" ry="74" fill={u('fish3')} stroke="#123f7a" stroke-width="6" />
          <g clip-path={u('c3')}>
            <ellipse cx="114" cy="168" rx="64" ry="44" fill="#e9fffb" />
            <path d="M76 136 Q84 146 92 136" fill="none" stroke="#9fdcd6" stroke-width="3" stroke-linecap="round" />
            <path d="M96 136 Q104 146 112 136" fill="none" stroke="#9fdcd6" stroke-width="3" stroke-linecap="round" />
            <path d="M116 136 Q124 146 132 136" fill="none" stroke="#9fdcd6" stroke-width="3" stroke-linecap="round" />
            <path d="M136 136 Q144 146 152 136" fill="none" stroke="#9fdcd6" stroke-width="3" stroke-linecap="round" />
            <path d="M86 152 Q94 162 102 152" fill="none" stroke="#9fdcd6" stroke-width="3" stroke-linecap="round" />
            <path d="M106 152 Q114 162 122 152" fill="none" stroke="#9fdcd6" stroke-width="3" stroke-linecap="round" />
            <path d="M126 152 Q134 162 142 152" fill="none" stroke="#9fdcd6" stroke-width="3" stroke-linecap="round" />
            <path d="M146 152 Q154 162 162 152" fill="none" stroke="#9fdcd6" stroke-width="3" stroke-linecap="round" />
            <path d="M76 168 Q84 178 92 168" fill="none" stroke="#9fdcd6" stroke-width="3" stroke-linecap="round" />
            <path d="M96 168 Q104 178 112 168" fill="none" stroke="#9fdcd6" stroke-width="3" stroke-linecap="round" />
            <path d="M116 168 Q124 178 132 168" fill="none" stroke="#9fdcd6" stroke-width="3" stroke-linecap="round" />
            <path d="M136 168 Q144 178 152 168" fill="none" stroke="#9fdcd6" stroke-width="3" stroke-linecap="round" />
            <path
              d="M40 100 Q60 92 70 108 M158 100 Q172 90 190 102"
              stroke="#8fe6ff"
              stroke-width="4"
              fill="none"
              stroke-linecap="round"
              opacity=".7"
            />
          </g>
          <ellipse cx="76" cy="76" rx="16" ry="9" fill="#fff" opacity=".7" transform="rotate(-35 76 76)" />
          <path d="M114 58 l8 10 -8 10 -8 -10z" fill="#7fe8ff" stroke="#1f5fa8" stroke-width="3" stroke-linejoin="round" />
          <path d="M111 64 l3 -3" stroke="#fff" stroke-width="2" stroke-linecap="round" />
          <path d="M178 150 Q212 156 214 192 Q190 196 168 168Z" fill={u('fin')} stroke="#c4472f" stroke-width="5" stroke-linejoin="round" />
          <path d="M72 86 Q86 76 102 84 M126 84 Q142 76 156 86" stroke="#123f7a" stroke-width="5" stroke-linecap="round" fill="none" />

          <ellipse cx="88" cy="108" rx="17" ry="20" fill="#fff" />
          <ellipse cx="88" cy="108" rx="14" ry="17" fill={u('iris')} />
          <ellipse cx="88" cy="113.95" rx="8.4" ry="5.1" fill="#7fe0ff" opacity=".45" />
          <circle cx="83.52" cy="101.54" r="5.32" fill="#fff" />
          <circle cx="93.6" cy="113.1" r="2.24" fill="#fff" />
          <ellipse cx="140" cy="108" rx="17" ry="20" fill="#fff" />
          <ellipse cx="140" cy="108" rx="14" ry="17" fill={u('iris')} />
          <ellipse cx="140" cy="113.95" rx="8.4" ry="5.1" fill="#7fe0ff" opacity=".45" />
          <circle cx="135.52" cy="101.54" r="5.32" fill="#fff" />
          <circle cx="145.6" cy="113.1" r="2.24" fill="#fff" />
          <ellipse cx="64" cy="134" rx="10" ry="6" fill="#ff8fb3" opacity=".7" />
          <ellipse cx="166" cy="134" rx="10" ry="6" fill="#ff8fb3" opacity=".7" />
          <path d="M84 136 Q114 176 146 136 Z" fill="#3b1846" stroke="#123f7a" stroke-width="4" stroke-linejoin="round" />
          <path d="M102 156 Q114 150 126 156 Q114 164 102 156Z" fill="#ff7a9a" />
          <path
            d="M88 137 h54 l-3 9 l-7 -6 l-6 6 l-6 -6 l-6 6 l-6 -6 l-6 6 l-6 -6 l-5 6 l-3 -9Z"
            fill="#fff"
            stroke="#cfe3ea"
            stroke-width="1.5"
            stroke-linejoin="round"
          />
          <path
            transform="translate(28 40) scale(0.9)"
            d="M0 -10 L2.6 -2.6 L10 0 L2.6 2.6 L0 10 L-2.6 2.6 L-10 0 L-2.6 -2.6Z"
            fill="#fff6b0"
            stroke="#ffb300"
            stroke-width="1.5"
            stroke-linejoin="round"
          />
          <path
            transform="translate(210 30) scale(0.7)"
            d="M0 -10 L2.6 -2.6 L10 0 L2.6 2.6 L0 10 L-2.6 2.6 L-10 0 L-2.6 -2.6Z"
            fill="#fff6b0"
            stroke="#ffb300"
            stroke-width="1.5"
            stroke-linejoin="round"
          />
          <path
            transform="translate(36 196) scale(0.6)"
            d="M0 -10 L2.6 -2.6 L10 0 L2.6 2.6 L0 10 L-2.6 2.6 L-10 0 L-2.6 -2.6Z"
            fill="#fff6b0"
            stroke="#ffb300"
            stroke-width="1.5"
            stroke-linejoin="round"
          />
          <circle cx="200" cy="206" r="7" fill="#dff8ff" opacity=".85" stroke="#fff" stroke-width="2" />
          <circle cx="197.55" cy="203.55" r="1.75" fill="#fff" />
        </>
      )}
    </g>
  );
}
