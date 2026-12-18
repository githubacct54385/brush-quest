import { useId } from 'preact/hooks';
import type { ComponentChildren } from 'preact';

// Generated from the concept drawings Alexander approved (December 2026). Each friend has its own
// drawing for each form, on a 240 x 240 canvas shown at half size in the creature's 120 x 120 box.
// Gradient ids get a per-drawing prefix, so several copies on one screen never clash.

type Form = 1 | 2 | 3;

function useIds(name: string) {
  const p = `${name}${useId().replace(/[^a-zA-Z0-9]/g, '')}`;
  const d = (id: string) => `${p}-${id}`;
  return { d, u: (id: string) => `url(#${d(id)})` };
}

/** Bubblebop → Popplebop → Bubblaroo */
function BubblebopArt({ form }: { form: Form }) {
  const { d, u } = useIds('bubblebop');
  return (
    <g transform="scale(0.5)">
      <defs>
        <radialGradient id={d('iris')} cx=".45" cy=".35" r=".75">
          <stop offset="0" stop-color="#ff8fd8" />
          <stop offset="1" stop-color="#4a1a7a" />
        </radialGradient>
        <linearGradient id={d('gold')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#fff2a6" />
          <stop offset="1" stop-color="#f2a900" />
        </linearGradient>
        <radialGradient id={d('aura')} cx=".5" cy=".5" r=".5">
          <stop offset=".55" stop-color="#fff3b0" stop-opacity=".9" />
          <stop offset="1" stop-color="#fff3b0" stop-opacity="0" />
        </radialGradient>
        <radialGradient id={d('soap')} cx=".35" cy=".3" r=".8">
          <stop offset="0" stop-color="#ffffff" />
          <stop offset=".45" stop-color="#d9f3ff" />
          <stop offset=".75" stop-color="#e3d4ff" />
          <stop offset="1" stop-color="#ffc8ec" />
        </radialGradient>
        <linearGradient id={d('sheen')} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#7fe0ff" />
          <stop offset=".5" stop-color="#c79bff" />
          <stop offset="1" stop-color="#ff9fd0" />
        </linearGradient>
      </defs>
      {form === 1 && (
        <>
          <ellipse cx="120" cy="214" rx="56" ry="10" fill="#0b3a4d" opacity=".15" />
          <g transform="translate(120 214) scale(0.8) translate(-120 -214)">
            <ellipse cx="96" cy="200" rx="16" ry="9" fill="#c9e9ff" stroke="#6a5acd" stroke-width="4" />
            <ellipse cx="144" cy="200" rx="16" ry="9" fill="#c9e9ff" stroke="#6a5acd" stroke-width="4" />
            <circle cx="120" cy="124" r="76" fill={u('soap')} stroke={u('sheen')} stroke-width="7" />
            <path d="M66 92 Q80 64 112 56" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" opacity=".9" />
            <circle cx="62" cy="108" r="5" fill="#fff" />
            <path d="M150 186 Q178 172 190 146" fill="none" stroke={u('sheen')} stroke-width="5" stroke-linecap="round" opacity=".6" />
            <ellipse cx="98" cy="116" rx="16" ry="19" fill="#fff" />
            <ellipse cx="98" cy="116" rx="13" ry="16" fill={u('iris')} />
            <ellipse cx="98" cy="121.6" rx="7.8" ry="4.8" fill="#9fd0ff" opacity=".5" />
            <circle cx="93.84" cy="109.92" r="4.94" fill="#fff" />
            <circle cx="103.2" cy="120.8" r="2.08" fill="#fff" />
            <ellipse cx="142" cy="116" rx="16" ry="19" fill="#fff" />
            <ellipse cx="142" cy="116" rx="13" ry="16" fill={u('iris')} />
            <ellipse cx="142" cy="121.6" rx="7.8" ry="4.8" fill="#9fd0ff" opacity=".5" />
            <circle cx="137.84" cy="109.92" r="4.94" fill="#fff" />
            <circle cx="147.2" cy="120.8" r="2.08" fill="#fff" />
            <ellipse cx="76" cy="140" rx="10" ry="6" fill="#ff9fbf" opacity=".7" />
            <ellipse cx="164" cy="140" rx="10" ry="6" fill="#ff9fbf" opacity=".7" />
            <path d="M110 142 Q120 154 130 142 Z" fill="#3b1846" stroke="#6a5acd" stroke-width="3.5" stroke-linejoin="round" />
            <path d="M114.5 143 h5 v5 q0 2 -2 2 h-1 q-2 0 -2 -2Z M120.5 143 h5 v5 q0 2 -2 2 h-1 q-2 0 -2 -2Z" fill="#fff" />
          </g>
        </>
      )}
      {form === 2 && (
        <>
          <ellipse cx="120" cy="214" rx="70" ry="10" fill="#0b3a4d" opacity=".15" />
          <g transform="translate(120 214) scale(0.92) translate(-120 -214)">
            <ellipse cx="96" cy="200" rx="16" ry="9" fill="#c9e9ff" stroke="#6a5acd" stroke-width="4" />
            <ellipse cx="144" cy="200" rx="16" ry="9" fill="#c9e9ff" stroke="#6a5acd" stroke-width="4" />
            <circle cx="120" cy="124" r="76" fill={u('soap')} stroke={u('sheen')} stroke-width="7" />
            <path d="M66 92 Q80 64 112 56" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" opacity=".9" />
            <circle cx="62" cy="108" r="5" fill="#fff" />
            <path d="M150 186 Q178 172 190 146" fill="none" stroke={u('sheen')} stroke-width="5" stroke-linecap="round" opacity=".6" />
            <ellipse cx="98" cy="116" rx="16" ry="19" fill="#fff" />
            <ellipse cx="98" cy="116" rx="13" ry="16" fill={u('iris')} />
            <ellipse cx="98" cy="121.6" rx="7.8" ry="4.8" fill="#9fd0ff" opacity=".5" />
            <circle cx="93.84" cy="109.92" r="4.94" fill="#fff" />
            <circle cx="103.2" cy="120.8" r="2.08" fill="#fff" />
            <ellipse cx="142" cy="116" rx="16" ry="19" fill="#fff" />
            <ellipse cx="142" cy="116" rx="13" ry="16" fill={u('iris')} />
            <ellipse cx="142" cy="121.6" rx="7.8" ry="4.8" fill="#9fd0ff" opacity=".5" />
            <circle cx="137.84" cy="109.92" r="4.94" fill="#fff" />
            <circle cx="147.2" cy="120.8" r="2.08" fill="#fff" />
            <ellipse cx="76" cy="140" rx="10" ry="6" fill="#ff9fbf" opacity=".7" />
            <ellipse cx="164" cy="140" rx="10" ry="6" fill="#ff9fbf" opacity=".7" />
            <path d="M106 142 Q120 156 134 142" fill="none" stroke="#6a5acd" stroke-width="5" stroke-linecap="round" />
            <path
              d="M106 54 q-12 -14 0 -16 q6 0 6 8 q0 -8 6 -8 q12 2 0 16z"
              fill="#ff8fc8"
              stroke="#c94a8a"
              stroke-width="3"
              stroke-linejoin="round"
            />
            <circle cx="196" cy="84" r="11" fill="#dff8ff" opacity=".85" stroke="#fff" stroke-width="2" />
            <circle cx="192.15" cy="80.15" r="2.75" fill="#fff" />
            <circle cx="210" cy="62" r="6" fill="#dff8ff" opacity=".85" stroke="#fff" stroke-width="2" />
            <circle cx="207.9" cy="59.9" r="1.5" fill="#fff" />
          </g>
        </>
      )}
      {form === 3 && (
        <>
          <circle cx="120" cy="120" r="118" fill={u('aura')} />
          <ellipse cx="120" cy="214" rx="70" ry="10" fill="#0b3a4d" opacity=".15" />
          <g transform="translate(120 214) scale(1) translate(-120 -214)">
            <g>
              <circle cx="70" cy="44" r="14" fill="#dff8ff" opacity=".85" stroke="#fff" stroke-width="2" />
              <circle cx="65.1" cy="39.1" r="3.5" fill="#fff" />
              <circle cx="120" cy="30" r="18" fill="#dff8ff" opacity=".85" stroke="#fff" stroke-width="2" />
              <circle cx="113.7" cy="23.7" r="4.5" fill="#fff" />
              <circle cx="170" cy="44" r="14" fill="#dff8ff" opacity=".85" stroke="#fff" stroke-width="2" />
              <circle cx="165.1" cy="39.1" r="3.5" fill="#fff" />
            </g>
            <ellipse cx="96" cy="200" rx="16" ry="9" fill="#c9e9ff" stroke="#6a5acd" stroke-width="4" />
            <ellipse cx="144" cy="200" rx="16" ry="9" fill="#c9e9ff" stroke="#6a5acd" stroke-width="4" />
            <circle cx="120" cy="124" r="76" fill={u('soap')} stroke={u('sheen')} stroke-width="7" />
            <path d="M66 92 Q80 64 112 56" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" opacity=".9" />
            <circle cx="62" cy="108" r="5" fill="#fff" />
            <path d="M150 186 Q178 172 190 146" fill="none" stroke={u('sheen')} stroke-width="5" stroke-linecap="round" opacity=".6" />
            <ellipse cx="98" cy="116" rx="16" ry="19" fill="#fff" />
            <ellipse cx="98" cy="116" rx="13" ry="16" fill={u('iris')} />
            <ellipse cx="98" cy="121.6" rx="7.8" ry="4.8" fill="#9fd0ff" opacity=".5" />
            <circle cx="93.84" cy="109.92" r="4.94" fill="#fff" />
            <circle cx="103.2" cy="120.8" r="2.08" fill="#fff" />
            <ellipse cx="142" cy="116" rx="16" ry="19" fill="#fff" />
            <ellipse cx="142" cy="116" rx="13" ry="16" fill={u('iris')} />
            <ellipse cx="142" cy="121.6" rx="7.8" ry="4.8" fill="#9fd0ff" opacity=".5" />
            <circle cx="137.84" cy="109.92" r="4.94" fill="#fff" />
            <circle cx="147.2" cy="120.8" r="2.08" fill="#fff" />
            <ellipse cx="76" cy="140" rx="10" ry="6" fill="#ff9fbf" opacity=".7" />
            <ellipse cx="164" cy="140" rx="10" ry="6" fill="#ff9fbf" opacity=".7" />
            <path d="M106 142 Q120 161.6 134 142 Z" fill="#3b1846" stroke="#6a5acd" stroke-width="4" stroke-linejoin="round" />
            <path d="M114.12 149 Q120 146.2 125.88 149 Q120 152.5 114.12 149Z" fill="#ff7a9a" />
            <path
              d="M109 143 l2.75 6 l2.75 -6 l2.75 6 l2.75 -6 l2.75 6 l2.75 -6 l2.75 6 l2.75 -6 V142 H109Z"
              fill="#fff"
              stroke="#d8e2ea"
              stroke-width="1.2"
              stroke-linejoin="round"
            />
            <path
              d="M106 54 q-12 -14 0 -16 q6 0 6 8 q0 -8 6 -8 q12 2 0 16z"
              fill="#ff8fc8"
              stroke="#c94a8a"
              stroke-width="3"
              stroke-linejoin="round"
            />
            <circle cx="196" cy="84" r="11" fill="#dff8ff" opacity=".85" stroke="#fff" stroke-width="2" />
            <circle cx="192.15" cy="80.15" r="2.75" fill="#fff" />
            <circle cx="210" cy="62" r="6" fill="#dff8ff" opacity=".85" stroke="#fff" stroke-width="2" />
            <circle cx="207.9" cy="59.9" r="1.5" fill="#fff" />
            <path
              transform="translate(30 120) scale(0.8)"
              d="M0 -10 L2.6 -2.6 L10 0 L2.6 2.6 L0 10 L-2.6 2.6 L-10 0 L-2.6 -2.6Z"
              fill="#fff6b0"
              stroke="#ffb300"
              stroke-width="1.5"
              stroke-linejoin="round"
            />
            <path
              transform="translate(206 176) scale(0.7)"
              d="M0 -10 L2.6 -2.6 L10 0 L2.6 2.6 L0 10 L-2.6 2.6 L-10 0 L-2.6 -2.6Z"
              fill="#fff6b0"
              stroke="#ffb300"
              stroke-width="1.5"
              stroke-linejoin="round"
            />
          </g>
        </>
      )}
    </g>
  );
}

/** Minty Moth → Mintwing → Frostmint */
function MintyMothArt({ form }: { form: Form }) {
  const { d, u } = useIds('mintymoth');
  return (
    <g transform="scale(0.5)">
      <defs>
        <radialGradient id={d('iris')} cx=".45" cy=".35" r=".75">
          <stop offset="0" stop-color="#5fe0a8" />
          <stop offset="1" stop-color="#0f4a3a" />
        </radialGradient>
        <linearGradient id={d('gold')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#fff2a6" />
          <stop offset="1" stop-color="#f2a900" />
        </linearGradient>
        <radialGradient id={d('aura')} cx=".5" cy=".5" r=".5">
          <stop offset=".55" stop-color="#fff3b0" stop-opacity=".9" />
          <stop offset="1" stop-color="#fff3b0" stop-opacity="0" />
        </radialGradient>
        <radialGradient id={d('fuzz')} cx=".38" cy=".3" r=".85">
          <stop offset="0" stop-color="#f4fff6" />
          <stop offset=".6" stop-color="#c8f5d8" />
          <stop offset="1" stop-color="#8fdcb0" />
        </radialGradient>
        <linearGradient id={d('leaf')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#b8f5c0" />
          <stop offset="1" stop-color="#45b86a" />
        </linearGradient>
        <linearGradient id={d('frost')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#e6fffb" />
          <stop offset="1" stop-color="#7fd8e6" />
        </linearGradient>
      </defs>
      {form === 1 && (
        <>
          <ellipse cx="120" cy="214" rx="50" ry="10" fill="#0b3a4d" opacity=".15" />
          <g transform="translate(120 214) scale(0.8) translate(-120 -214)">
            <g transform="translate(120 120) scale(-0.7 0.7)">
              <path
                d="M10 -10 Q60 -90 100 -40 Q110 -6 60 6 Q30 12 10 6Z"
                fill={u('leaf')}
                stroke="#2f7a55"
                stroke-width="5"
                stroke-linejoin="round"
              />
              <path
                d="M14 -4 Q50 -40 92 -38 M40 -18 L52 -50 M64 -24 L82 -56"
                stroke="#2f7a55"
                stroke-width="3"
                fill="none"
                stroke-linecap="round"
                opacity=".55"
              />
              <path d="M10 14 Q52 20 70 58 Q40 74 14 40Z" fill={u('leaf')} stroke="#2f7a55" stroke-width="5" stroke-linejoin="round" />
            </g>
            <g transform="translate(120 120) scale(0.7 0.7)">
              <path
                d="M10 -10 Q60 -90 100 -40 Q110 -6 60 6 Q30 12 10 6Z"
                fill={u('leaf')}
                stroke="#2f7a55"
                stroke-width="5"
                stroke-linejoin="round"
              />
              <path
                d="M14 -4 Q50 -40 92 -38 M40 -18 L52 -50 M64 -24 L82 -56"
                stroke="#2f7a55"
                stroke-width="3"
                fill="none"
                stroke-linecap="round"
                opacity=".55"
              />
              <path d="M10 14 Q52 20 70 58 Q40 74 14 40Z" fill={u('leaf')} stroke="#2f7a55" stroke-width="5" stroke-linejoin="round" />
            </g>
            <path d="M108 60 Q96 30 80 24 M132 60 Q144 30 160 24" stroke="#2f7a55" stroke-width="4" fill="none" stroke-linecap="round" />
            <path
              d="M80 24 q-6 -6 -12 -2 M80 24 q-2 -8 -8 -10 M160 24 q6 -6 12 -2 M160 24 q2 -8 8 -10"
              stroke="#2f7a55"
              stroke-width="3"
              fill="none"
              stroke-linecap="round"
            />
            <ellipse cx="120" cy="136" rx="46" ry="62" fill={u('fuzz')} stroke="#2f7a55" stroke-width="5" />
            <path
              d="M86 172 q8 6 16 0 q8 6 16 0 q8 6 16 0 q8 6 16 0"
              stroke="#8fdcb0"
              stroke-width="4"
              fill="none"
              stroke-linecap="round"
            />
            <path
              d="M90 82 q8 -8 16 -2 q8 -8 16 -2 q8 -8 16 -2 q4 -4 8 0"
              stroke="#fff"
              stroke-width="5"
              fill="none"
              stroke-linecap="round"
              opacity=".9"
            />
            <ellipse cx="98" cy="92" rx="10" ry="6" fill="#fff" opacity=".7" transform="rotate(-35 98 92)" />
            <ellipse cx="102" cy="116" rx="15" ry="18" fill="#fff" />
            <ellipse cx="102" cy="116" rx="12" ry="15" fill={u('iris')} />
            <ellipse cx="102" cy="121.25" rx="7.199999999999999" ry="4.5" fill="#9fd0ff" opacity=".5" />
            <circle cx="98.16" cy="110.3" r="4.5600000000000005" fill="#fff" />
            <circle cx="106.8" cy="120.5" r="1.92" fill="#fff" />
            <ellipse cx="138" cy="116" rx="15" ry="18" fill="#fff" />
            <ellipse cx="138" cy="116" rx="12" ry="15" fill={u('iris')} />
            <ellipse cx="138" cy="121.25" rx="7.199999999999999" ry="4.5" fill="#9fd0ff" opacity=".5" />
            <circle cx="134.16" cy="110.3" r="4.5600000000000005" fill="#fff" />
            <circle cx="142.8" cy="120.5" r="1.92" fill="#fff" />
            <ellipse cx="86" cy="140" rx="10" ry="6" fill="#ff9fbf" opacity=".7" />
            <ellipse cx="154" cy="140" rx="10" ry="6" fill="#ff9fbf" opacity=".7" />
            <path d="M111 144 Q120 154.8 129 144 Z" fill="#3b1846" stroke="#2f7a55" stroke-width="3.5" stroke-linejoin="round" />
            <path d="M114.5 145 h5 v5 q0 2 -2 2 h-1 q-2 0 -2 -2Z M120.5 145 h5 v5 q0 2 -2 2 h-1 q-2 0 -2 -2Z" fill="#fff" />
          </g>
        </>
      )}
      {form === 2 && (
        <>
          <ellipse cx="120" cy="214" rx="66" ry="10" fill="#0b3a4d" opacity=".15" />
          <g transform="translate(120 214) scale(0.92) translate(-120 -214)">
            <g transform="translate(120 120) scale(-0.95 0.95)">
              <path
                d="M10 -10 Q60 -90 100 -40 Q110 -6 60 6 Q30 12 10 6Z"
                fill={u('leaf')}
                stroke="#2f7a55"
                stroke-width="5"
                stroke-linejoin="round"
              />
              <path
                d="M14 -4 Q50 -40 92 -38 M40 -18 L52 -50 M64 -24 L82 -56"
                stroke="#2f7a55"
                stroke-width="3"
                fill="none"
                stroke-linecap="round"
                opacity=".55"
              />
              <path d="M10 14 Q52 20 70 58 Q40 74 14 40Z" fill={u('leaf')} stroke="#2f7a55" stroke-width="5" stroke-linejoin="round" />
              <circle cx="64" cy="-34" r="9" fill="#fff" opacity=".8" />
              <circle cx="44" cy="40" r="6" fill="#fff" opacity=".7" />
            </g>
            <g transform="translate(120 120) scale(0.95 0.95)">
              <path
                d="M10 -10 Q60 -90 100 -40 Q110 -6 60 6 Q30 12 10 6Z"
                fill={u('leaf')}
                stroke="#2f7a55"
                stroke-width="5"
                stroke-linejoin="round"
              />
              <path
                d="M14 -4 Q50 -40 92 -38 M40 -18 L52 -50 M64 -24 L82 -56"
                stroke="#2f7a55"
                stroke-width="3"
                fill="none"
                stroke-linecap="round"
                opacity=".55"
              />
              <path d="M10 14 Q52 20 70 58 Q40 74 14 40Z" fill={u('leaf')} stroke="#2f7a55" stroke-width="5" stroke-linejoin="round" />
              <circle cx="64" cy="-34" r="9" fill="#fff" opacity=".8" />
              <circle cx="44" cy="40" r="6" fill="#fff" opacity=".7" />
            </g>
            <path d="M108 60 Q96 30 80 24 M132 60 Q144 30 160 24" stroke="#2f7a55" stroke-width="4" fill="none" stroke-linecap="round" />
            <path
              d="M80 24 q-6 -6 -12 -2 M80 24 q-2 -8 -8 -10 M160 24 q6 -6 12 -2 M160 24 q2 -8 8 -10"
              stroke="#2f7a55"
              stroke-width="3"
              fill="none"
              stroke-linecap="round"
            />
            <ellipse cx="120" cy="136" rx="46" ry="62" fill={u('fuzz')} stroke="#2f7a55" stroke-width="5" />
            <path
              d="M86 172 q8 6 16 0 q8 6 16 0 q8 6 16 0 q8 6 16 0"
              stroke="#8fdcb0"
              stroke-width="4"
              fill="none"
              stroke-linecap="round"
            />
            <path
              d="M90 82 q8 -8 16 -2 q8 -8 16 -2 q8 -8 16 -2 q4 -4 8 0"
              stroke="#fff"
              stroke-width="5"
              fill="none"
              stroke-linecap="round"
              opacity=".9"
            />
            <ellipse cx="98" cy="92" rx="10" ry="6" fill="#fff" opacity=".7" transform="rotate(-35 98 92)" />
            <ellipse cx="102" cy="116" rx="15" ry="18" fill="#fff" />
            <ellipse cx="102" cy="116" rx="12" ry="15" fill={u('iris')} />
            <ellipse cx="102" cy="121.25" rx="7.199999999999999" ry="4.5" fill="#9fd0ff" opacity=".5" />
            <circle cx="98.16" cy="110.3" r="4.5600000000000005" fill="#fff" />
            <circle cx="106.8" cy="120.5" r="1.92" fill="#fff" />
            <ellipse cx="138" cy="116" rx="15" ry="18" fill="#fff" />
            <ellipse cx="138" cy="116" rx="12" ry="15" fill={u('iris')} />
            <ellipse cx="138" cy="121.25" rx="7.199999999999999" ry="4.5" fill="#9fd0ff" opacity=".5" />
            <circle cx="134.16" cy="110.3" r="4.5600000000000005" fill="#fff" />
            <circle cx="142.8" cy="120.5" r="1.92" fill="#fff" />
            <ellipse cx="86" cy="140" rx="10" ry="6" fill="#ff9fbf" opacity=".7" />
            <ellipse cx="154" cy="140" rx="10" ry="6" fill="#ff9fbf" opacity=".7" />
            <path d="M108 144 Q120 160.8 132 144 Z" fill="#3b1846" stroke="#2f7a55" stroke-width="4" stroke-linejoin="round" />
            <path d="M114.96 150 Q120 147.6 125.04 150 Q120 153 114.96 150Z" fill="#ff7a9a" />
            <path
              d="M111 145 l3 6 l3 -6 l3 6 l3 -6 l3 6 l3 -6 V144 H111Z"
              fill="#fff"
              stroke="#d8e2ea"
              stroke-width="1.2"
              stroke-linejoin="round"
            />
          </g>
        </>
      )}
      {form === 3 && (
        <>
          <circle cx="120" cy="120" r="118" fill={u('aura')} />
          <ellipse cx="120" cy="214" rx="66" ry="10" fill="#0b3a4d" opacity=".15" />
          <g transform="translate(120 214) scale(1) translate(-120 -214)">
            <g transform="translate(120 120) scale(-1.15 1.15)">
              <path
                d="M10 -10 Q60 -90 100 -40 Q110 -6 60 6 Q30 12 10 6Z"
                fill={u('frost')}
                stroke="#2f7a55"
                stroke-width="5"
                stroke-linejoin="round"
              />
              <path
                d="M14 -4 Q50 -40 92 -38 M40 -18 L52 -50 M64 -24 L82 -56"
                stroke="#2f7a55"
                stroke-width="3"
                fill="none"
                stroke-linecap="round"
                opacity=".55"
              />
              <path d="M10 14 Q52 20 70 58 Q40 74 14 40Z" fill={u('frost')} stroke="#2f7a55" stroke-width="5" stroke-linejoin="round" />
              <circle cx="64" cy="-34" r="9" fill="#fff" opacity=".8" />
              <circle cx="44" cy="40" r="6" fill="#fff" opacity=".7" />
              <path d="M98 -44 l8 -10 2 12z M68 58 l10 6 -10 4z" fill="#fff" stroke="#5ab8d0" stroke-width="2" />
            </g>
            <g transform="translate(120 120) scale(1.15 1.15)">
              <path
                d="M10 -10 Q60 -90 100 -40 Q110 -6 60 6 Q30 12 10 6Z"
                fill={u('frost')}
                stroke="#2f7a55"
                stroke-width="5"
                stroke-linejoin="round"
              />
              <path
                d="M14 -4 Q50 -40 92 -38 M40 -18 L52 -50 M64 -24 L82 -56"
                stroke="#2f7a55"
                stroke-width="3"
                fill="none"
                stroke-linecap="round"
                opacity=".55"
              />
              <path d="M10 14 Q52 20 70 58 Q40 74 14 40Z" fill={u('frost')} stroke="#2f7a55" stroke-width="5" stroke-linejoin="round" />
              <circle cx="64" cy="-34" r="9" fill="#fff" opacity=".8" />
              <circle cx="44" cy="40" r="6" fill="#fff" opacity=".7" />
              <path d="M98 -44 l8 -10 2 12z M68 58 l10 6 -10 4z" fill="#fff" stroke="#5ab8d0" stroke-width="2" />
            </g>
            <path d="M108 60 Q96 30 80 24 M132 60 Q144 30 160 24" stroke="#2f7a55" stroke-width="4" fill="none" stroke-linecap="round" />
            <path
              d="M80 24 q-6 -6 -12 -2 M80 24 q-2 -8 -8 -10 M160 24 q6 -6 12 -2 M160 24 q2 -8 8 -10"
              stroke="#2f7a55"
              stroke-width="3"
              fill="none"
              stroke-linecap="round"
            />
            <ellipse cx="120" cy="136" rx="46" ry="62" fill={u('fuzz')} stroke="#2f7a55" stroke-width="5" />
            <path
              d="M86 172 q8 6 16 0 q8 6 16 0 q8 6 16 0 q8 6 16 0"
              stroke="#8fdcb0"
              stroke-width="4"
              fill="none"
              stroke-linecap="round"
            />
            <path
              d="M90 82 q8 -8 16 -2 q8 -8 16 -2 q8 -8 16 -2 q4 -4 8 0"
              stroke="#fff"
              stroke-width="5"
              fill="none"
              stroke-linecap="round"
              opacity=".9"
            />
            <ellipse cx="98" cy="92" rx="10" ry="6" fill="#fff" opacity=".7" transform="rotate(-35 98 92)" />
            <ellipse cx="102" cy="116" rx="15" ry="18" fill="#fff" />
            <ellipse cx="102" cy="116" rx="12" ry="15" fill={u('iris')} />
            <ellipse cx="102" cy="121.25" rx="7.199999999999999" ry="4.5" fill="#9fd0ff" opacity=".5" />
            <circle cx="98.16" cy="110.3" r="4.5600000000000005" fill="#fff" />
            <circle cx="106.8" cy="120.5" r="1.92" fill="#fff" />
            <ellipse cx="138" cy="116" rx="15" ry="18" fill="#fff" />
            <ellipse cx="138" cy="116" rx="12" ry="15" fill={u('iris')} />
            <ellipse cx="138" cy="121.25" rx="7.199999999999999" ry="4.5" fill="#9fd0ff" opacity=".5" />
            <circle cx="134.16" cy="110.3" r="4.5600000000000005" fill="#fff" />
            <circle cx="142.8" cy="120.5" r="1.92" fill="#fff" />
            <ellipse cx="86" cy="140" rx="10" ry="6" fill="#ff9fbf" opacity=".7" />
            <ellipse cx="154" cy="140" rx="10" ry="6" fill="#ff9fbf" opacity=".7" />
            <path d="M108 144 Q120 160.8 132 144 Z" fill="#3b1846" stroke="#2f7a55" stroke-width="4" stroke-linejoin="round" />
            <path d="M114.96 150 Q120 147.6 125.04 150 Q120 153 114.96 150Z" fill="#ff7a9a" />
            <path
              d="M111 145 l3 6 l3 -6 l3 6 l3 -6 l3 6 l3 -6 V144 H111Z"
              fill="#fff"
              stroke="#d8e2ea"
              stroke-width="1.2"
              stroke-linejoin="round"
            />
            <path d="M89 96 Q102 86 115 94" stroke="#2f7a55" stroke-width="5" stroke-linecap="round" fill="none" />
            <path d="M125 94 Q138 86 151 96" stroke="#2f7a55" stroke-width="5" stroke-linecap="round" fill="none" />
            <path
              transform="translate(30 50) scale(0.8)"
              d="M0 -10 L2.6 -2.6 L10 0 L2.6 2.6 L0 10 L-2.6 2.6 L-10 0 L-2.6 -2.6Z"
              fill="#fff6b0"
              stroke="#ffb300"
              stroke-width="1.5"
              stroke-linejoin="round"
            />
            <path
              transform="translate(212 190) scale(0.7)"
              d="M0 -10 L2.6 -2.6 L10 0 L2.6 2.6 L0 10 L-2.6 2.6 L-10 0 L-2.6 -2.6Z"
              fill="#fff6b0"
              stroke="#ffb300"
              stroke-width="1.5"
              stroke-linejoin="round"
            />
            <path
              transform="translate(120 74) scale(0.9)"
              d="M0 -8 L7 -2 L4 8 L-4 8 L-7 -2Z"
              fill="#bff7ff"
              stroke="#3a9bb5"
              stroke-width="2"
              stroke-linejoin="round"
            />
            <path transform="translate(120 74) scale(0.9)" d="M-3 -3 L0 -6" stroke="#fff" stroke-width="2" stroke-linecap="round" />
          </g>
        </>
      )}
    </g>
  );
}

/** Gleamfin → Glintfin → Silverglide */
function GleamfinArt({ form }: { form: Form }) {
  const { d, u } = useIds('gleamfin');
  return (
    <g transform="scale(0.5)">
      <defs>
        <radialGradient id={d('iris')} cx=".45" cy=".35" r=".75">
          <stop offset="0" stop-color="#5fb8ff" />
          <stop offset="1" stop-color="#0a2a63" />
        </radialGradient>
        <linearGradient id={d('gold')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#fff2a6" />
          <stop offset="1" stop-color="#f2a900" />
        </linearGradient>
        <radialGradient id={d('aura')} cx=".5" cy=".5" r=".5">
          <stop offset=".55" stop-color="#fff3b0" stop-opacity=".9" />
          <stop offset="1" stop-color="#fff3b0" stop-opacity="0" />
        </radialGradient>
        <radialGradient id={d('silver')} cx=".38" cy=".3" r=".85">
          <stop offset="0" stop-color="#ffffff" />
          <stop offset=".6" stop-color="#c9dcef" />
          <stop offset="1" stop-color="#7f9fbf" />
        </radialGradient>
        <linearGradient id={d('finsil')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#e8f4ff" />
          <stop offset="1" stop-color="#8fb5e0" />
        </linearGradient>
        <radialGradient id={d('silver3')} cx=".38" cy=".3" r=".85">
          <stop offset="0" stop-color="#ffffff" />
          <stop offset=".6" stop-color="#cfe8ff" />
          <stop offset="1" stop-color="#6f8fe0" />
        </radialGradient>
      </defs>
      {form === 1 && (
        <>
          <ellipse cx="120" cy="214" rx="54" ry="10" fill="#0b3a4d" opacity=".15" />
          <g transform="translate(120 214) scale(0.8) translate(-120 -214)">
            <g transform="translate(120 122) scale(0.85 1) translate(-120 -122)">
              <path d="M44 122 L6 88 Q20 122 6 156Z" fill={u('finsil')} stroke="#3a5a8a" stroke-width="5" stroke-linejoin="round" />
              <path d="M90 70 Q120 34 160 66Z" fill={u('finsil')} stroke="#3a5a8a" stroke-width="5" stroke-linejoin="round" />
              <ellipse cx="124" cy="122" rx="78" ry="54" fill={u('silver')} stroke="#3a5a8a" stroke-width="6" />
              <path d="M146 88 Q132 122 146 156" stroke="#9fb8d6" stroke-width="4" fill="none" stroke-linecap="round" />
              <path d="M60 122 H130" stroke="#a9c4e6" stroke-width="5" stroke-linecap="round" opacity=".7" />
              <ellipse cx="104" cy="84" rx="22" ry="8" fill="#fff" opacity=".7" transform="rotate(-12 104 84)" />
              <path
                d="M112 140 Q96 170 120 172 Q132 160 128 142Z"
                fill={u('finsil')}
                stroke="#3a5a8a"
                stroke-width="4.5"
                stroke-linejoin="round"
              />
            </g>
            <ellipse cx="159.1" cy="108" rx="16" ry="19" fill="#fff" />
            <ellipse cx="159.1" cy="108" rx="13" ry="16" fill={u('iris')} />
            <ellipse cx="159.1" cy="113.6" rx="7.8" ry="4.8" fill="#9fd0ff" opacity=".5" />
            <circle cx="154.94" cy="101.92" r="4.94" fill="#fff" />
            <circle cx="164.29999999999998" cy="112.8" r="2.08" fill="#fff" />
            <ellipse cx="163.1" cy="134" rx="9" ry="5.5" fill="#ff9fbf" opacity=".7" />
            <path d="M171.5 128 Q179.5 137.6 187.5 128 Z" fill="#3b1846" stroke="#3a5a8a" stroke-width="3.5" stroke-linejoin="round" />
            <path d="M174 129 h5 v5 q0 2 -2 2 h-1 q-2 0 -2 -2Z M180 129 h5 v5 q0 2 -2 2 h-1 q-2 0 -2 -2Z" fill="#fff" />
          </g>
        </>
      )}
      {form === 2 && (
        <>
          <ellipse cx="120" cy="214" rx="78" ry="10" fill="#0b3a4d" opacity=".15" />
          <g transform="translate(120 214) scale(0.92) translate(-120 -214)">
            <g transform="translate(120 122) scale(1 1) translate(-120 -122)">
              <path d="M44 122 L6 88 Q20 122 6 156Z" fill={u('finsil')} stroke="#3a5a8a" stroke-width="5" stroke-linejoin="round" />
              <path d="M90 70 Q120 34 160 66Z" fill={u('finsil')} stroke="#3a5a8a" stroke-width="5" stroke-linejoin="round" />
              <ellipse cx="124" cy="122" rx="88" ry="58" fill={u('silver')} stroke="#3a5a8a" stroke-width="6" />
              <path d="M146 88 Q132 122 146 156" stroke="#9fb8d6" stroke-width="4" fill="none" stroke-linecap="round" />
              <path d="M60 122 H130" stroke="#a9c4e6" stroke-width="5" stroke-linecap="round" opacity=".7" />
              <ellipse cx="104" cy="84" rx="22" ry="8" fill="#fff" opacity=".7" transform="rotate(-12 104 84)" />
              <path
                d="M112 140 Q96 170 120 172 Q132 160 128 142Z"
                fill={u('finsil')}
                stroke="#3a5a8a"
                stroke-width="4.5"
                stroke-linejoin="round"
              />
            </g>
            <ellipse cx="166" cy="108" rx="16" ry="19" fill="#fff" />
            <ellipse cx="166" cy="108" rx="13" ry="16" fill={u('iris')} />
            <ellipse cx="166" cy="113.6" rx="7.8" ry="4.8" fill="#9fd0ff" opacity=".5" />
            <circle cx="161.84" cy="101.92" r="4.94" fill="#fff" />
            <circle cx="171.2" cy="112.8" r="2.08" fill="#fff" />
            <ellipse cx="170" cy="134" rx="9" ry="5.5" fill="#ff9fbf" opacity=".7" />
            <path d="M179 128 Q190 143.4 201 128 Z" fill="#3b1846" stroke="#3a5a8a" stroke-width="4" stroke-linejoin="round" />
            <path d="M185.38 133.5 Q190 131.3 194.62 133.5 Q190 136.25 185.38 133.5Z" fill="#ff7a9a" />
            <path
              d="M182 129 l2.6666666666666665 6 l2.6666666666666665 -6 l2.6666666666666665 6 l2.6666666666666665 -6 l2.6666666666666665 6 l2.6666666666666665 -6 V128 H182Z"
              fill="#fff"
              stroke="#d8e2ea"
              stroke-width="1.2"
              stroke-linejoin="round"
            />
            <path
              transform="translate(120 60) scale(0.6)"
              d="M0 -10 L2.6 -2.6 L10 0 L2.6 2.6 L0 10 L-2.6 2.6 L-10 0 L-2.6 -2.6Z"
              fill="#fff"
              stroke="#ffb300"
              stroke-width="1.5"
              stroke-linejoin="round"
            />
            <circle cx="214" cy="72" r="8" fill="#dff8ff" opacity=".85" stroke="#fff" stroke-width="2" />
            <circle cx="211.2" cy="69.2" r="2" fill="#fff" />
            <circle cx="226" cy="52" r="5" fill="#dff8ff" opacity=".85" stroke="#fff" stroke-width="2" />
            <circle cx="224.25" cy="50.25" r="1.25" fill="#fff" />
          </g>
        </>
      )}
      {form === 3 && (
        <>
          <circle cx="120" cy="120" r="118" fill={u('aura')} />
          <ellipse cx="120" cy="214" rx="78" ry="10" fill="#0b3a4d" opacity=".15" />
          <g transform="translate(120 214) scale(1) translate(-120 -214)">
            <g transform="translate(120 122) scale(1 1) translate(-120 -122)">
              <path d="M44 122 L6 70 Q20 122 6 174Z" fill={u('finsil')} stroke="#3a5a8a" stroke-width="5" stroke-linejoin="round" />
              <path d="M90 70 Q120 16 160 66Z" fill={u('finsil')} stroke="#3a5a8a" stroke-width="5" stroke-linejoin="round" />
              <ellipse cx="124" cy="122" rx="88" ry="58" fill={u('silver3')} stroke="#3a5a8a" stroke-width="6" />
              <path d="M146 88 Q132 122 146 156" stroke="#9fb8d6" stroke-width="4" fill="none" stroke-linecap="round" />
              <path d="M60 122 H130" stroke="#a9c4e6" stroke-width="5" stroke-linecap="round" opacity=".7" />
              <ellipse cx="104" cy="84" rx="22" ry="8" fill="#fff" opacity=".7" transform="rotate(-12 104 84)" />
              <path
                d="M112 140 Q96 170 120 172 Q132 160 128 142Z"
                fill={u('finsil')}
                stroke="#3a5a8a"
                stroke-width="4.5"
                stroke-linejoin="round"
              />
            </g>
            <ellipse cx="166" cy="108" rx="16" ry="19" fill="#fff" />
            <ellipse cx="166" cy="108" rx="13" ry="16" fill={u('iris')} />
            <ellipse cx="166" cy="113.6" rx="7.8" ry="4.8" fill="#9fd0ff" opacity=".5" />
            <circle cx="161.84" cy="101.92" r="4.94" fill="#fff" />
            <circle cx="171.2" cy="112.8" r="2.08" fill="#fff" />
            <ellipse cx="170" cy="134" rx="9" ry="5.5" fill="#ff9fbf" opacity=".7" />
            <path d="M179 128 Q190 143.4 201 128 Z" fill="#3b1846" stroke="#3a5a8a" stroke-width="4" stroke-linejoin="round" />
            <path d="M185.38 133.5 Q190 131.3 194.62 133.5 Q190 136.25 185.38 133.5Z" fill="#ff7a9a" />
            <path
              d="M182 129 l2.6666666666666665 6 l2.6666666666666665 -6 l2.6666666666666665 6 l2.6666666666666665 -6 l2.6666666666666665 6 l2.6666666666666665 -6 V128 H182Z"
              fill="#fff"
              stroke="#d8e2ea"
              stroke-width="1.2"
              stroke-linejoin="round"
            />
            <path
              transform="translate(120 60) scale(0.6)"
              d="M0 -10 L2.6 -2.6 L10 0 L2.6 2.6 L0 10 L-2.6 2.6 L-10 0 L-2.6 -2.6Z"
              fill="#fff"
              stroke="#ffb300"
              stroke-width="1.5"
              stroke-linejoin="round"
            />
            <circle cx="214" cy="72" r="8" fill="#dff8ff" opacity=".85" stroke="#fff" stroke-width="2" />
            <circle cx="211.2" cy="69.2" r="2" fill="#fff" />
            <circle cx="226" cy="52" r="5" fill="#dff8ff" opacity=".85" stroke="#fff" stroke-width="2" />
            <circle cx="224.25" cy="50.25" r="1.25" fill="#fff" />
            <path d="M154 88 Q166 80 178 88" stroke="#3a5a8a" stroke-width="4.5" fill="none" stroke-linecap="round" />
            <path
              transform="translate(30 40) scale(0.8)"
              d="M0 -10 L2.6 -2.6 L10 0 L2.6 2.6 L0 10 L-2.6 2.6 L-10 0 L-2.6 -2.6Z"
              fill="#fff6b0"
              stroke="#ffb300"
              stroke-width="1.5"
              stroke-linejoin="round"
            />
            <path
              transform="translate(60 196) scale(0.6)"
              d="M0 -10 L2.6 -2.6 L10 0 L2.6 2.6 L0 10 L-2.6 2.6 L-10 0 L-2.6 -2.6Z"
              fill="#fff6b0"
              stroke="#ffb300"
              stroke-width="1.5"
              stroke-linejoin="round"
            />
            <path
              transform="translate(126 120) scale(1.1)"
              d="M0 -8 L7 -2 L4 8 L-4 8 L-7 -2Z"
              fill="#bff0ff"
              stroke="#3a7bd5"
              stroke-width="2"
              stroke-linejoin="round"
            />
            <path transform="translate(126 120) scale(1.1)" d="M-3 -3 L0 -6" stroke="#fff" stroke-width="2" stroke-linecap="round" />
          </g>
        </>
      )}
    </g>
  );
}

/** Fuzzbeam → Glowfuzz → Moonbeam */
function FuzzbeamArt({ form }: { form: Form }) {
  const { d, u } = useIds('fuzzbeam');
  return (
    <g transform="scale(0.5)">
      <defs>
        <radialGradient id={d('iris')} cx=".45" cy=".35" r=".75">
          <stop offset="0" stop-color="#ffb347" />
          <stop offset="1" stop-color="#5a2a00" />
        </radialGradient>
        <linearGradient id={d('gold')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#fff2a6" />
          <stop offset="1" stop-color="#f2a900" />
        </linearGradient>
        <radialGradient id={d('aura')} cx=".5" cy=".5" r=".5">
          <stop offset=".55" stop-color="#fff3b0" stop-opacity=".9" />
          <stop offset="1" stop-color="#fff3b0" stop-opacity="0" />
        </radialGradient>
        <radialGradient id={d('fur')} cx=".38" cy=".3" r=".85">
          <stop offset="0" stop-color="#fff6d6" />
          <stop offset=".6" stop-color="#ffd77a" />
          <stop offset="1" stop-color="#f2a53a" />
        </radialGradient>
        <radialGradient id={d('glow')} cx=".5" cy=".5" r=".5">
          <stop offset="0" stop-color="#fffbe0" />
          <stop offset=".5" stop-color="#fff1a0" stop-opacity=".8" />
          <stop offset="1" stop-color="#fff1a0" stop-opacity="0" />
        </radialGradient>
      </defs>
      {form === 1 && (
        <>
          <ellipse cx="120" cy="214" rx="52" ry="10" fill="#0b3a4d" opacity=".15" />
          <g transform="translate(120 214) scale(0.8) translate(-120 -214)">
            <circle cx="120" cy="34" r="26" fill={u('glow')} />
            <path d="M120 66 Q114 50 120 40" stroke="#b8702a" stroke-width="5" fill="none" stroke-linecap="round" />
            <circle cx="120" cy="34" r="9" fill="#fff6b0" stroke="#e0a800" stroke-width="3" />
            <circle cx="190.0" cy="130.0" r="18" fill={u('fur')} stroke="#b8702a" stroke-width="5" />
            <circle cx="183.1" cy="157.8" r="18" fill={u('fur')} stroke="#b8702a" stroke-width="5" />
            <circle cx="163.6" cy="180.0" r="18" fill={u('fur')} stroke="#b8702a" stroke-width="5" />
            <circle cx="135.6" cy="192.4" r="18" fill={u('fur')} stroke="#b8702a" stroke-width="5" />
            <circle cx="104.4" cy="192.4" r="18" fill={u('fur')} stroke="#b8702a" stroke-width="5" />
            <circle cx="76.4" cy="180.0" r="18" fill={u('fur')} stroke="#b8702a" stroke-width="5" />
            <circle cx="56.9" cy="157.8" r="18" fill={u('fur')} stroke="#b8702a" stroke-width="5" />
            <circle cx="50.0" cy="130.0" r="18" fill={u('fur')} stroke="#b8702a" stroke-width="5" />
            <circle cx="56.9" cy="102.2" r="18" fill={u('fur')} stroke="#b8702a" stroke-width="5" />
            <circle cx="76.4" cy="80.0" r="18" fill={u('fur')} stroke="#b8702a" stroke-width="5" />
            <circle cx="104.4" cy="67.6" r="18" fill={u('fur')} stroke="#b8702a" stroke-width="5" />
            <circle cx="135.6" cy="67.6" r="18" fill={u('fur')} stroke="#b8702a" stroke-width="5" />
            <circle cx="163.6" cy="80.0" r="18" fill={u('fur')} stroke="#b8702a" stroke-width="5" />
            <circle cx="183.1" cy="102.2" r="18" fill={u('fur')} stroke="#b8702a" stroke-width="5" />
            <ellipse cx="120" cy="130" rx="72" ry="66" fill={u('fur')} />
            <circle cx="190.0" cy="130.0" r="12" fill={u('fur')} />
            <circle cx="183.1" cy="157.8" r="12" fill={u('fur')} />
            <circle cx="163.6" cy="180.0" r="12" fill={u('fur')} />
            <circle cx="135.6" cy="192.4" r="12" fill={u('fur')} />
            <circle cx="104.4" cy="192.4" r="12" fill={u('fur')} />
            <circle cx="76.4" cy="180.0" r="12" fill={u('fur')} />
            <circle cx="56.9" cy="157.8" r="12" fill={u('fur')} />
            <circle cx="50.0" cy="130.0" r="12" fill={u('fur')} />
            <circle cx="56.9" cy="102.2" r="12" fill={u('fur')} />
            <circle cx="76.4" cy="80.0" r="12" fill={u('fur')} />
            <circle cx="104.4" cy="67.6" r="12" fill={u('fur')} />
            <circle cx="135.6" cy="67.6" r="12" fill={u('fur')} />
            <circle cx="163.6" cy="80.0" r="12" fill={u('fur')} />
            <circle cx="183.1" cy="102.2" r="12" fill={u('fur')} />
            <ellipse cx="120" cy="134" rx="68" ry="62" fill={u('fur')} />
            <ellipse cx="84" cy="92" rx="14" ry="8" fill="#fff" opacity=".7" transform="rotate(-35 84 92)" />
            <ellipse cx="100" cy="120" rx="16" ry="19" fill="#fff" />
            <ellipse cx="100" cy="120" rx="13" ry="16" fill={u('iris')} />
            <ellipse cx="100" cy="125.6" rx="7.8" ry="4.8" fill="#9fd0ff" opacity=".5" />
            <circle cx="95.84" cy="113.92" r="4.94" fill="#fff" />
            <circle cx="105.2" cy="124.8" r="2.08" fill="#fff" />
            <ellipse cx="140" cy="120" rx="16" ry="19" fill="#fff" />
            <ellipse cx="140" cy="120" rx="13" ry="16" fill={u('iris')} />
            <ellipse cx="140" cy="125.6" rx="7.8" ry="4.8" fill="#9fd0ff" opacity=".5" />
            <circle cx="135.84" cy="113.92" r="4.94" fill="#fff" />
            <circle cx="145.2" cy="124.8" r="2.08" fill="#fff" />
            <ellipse cx="78" cy="146" rx="10" ry="6" fill="#ff9fbf" opacity=".7" />
            <ellipse cx="162" cy="146" rx="10" ry="6" fill="#ff9fbf" opacity=".7" />
            <path d="M111 146 Q120 156.8 129 146 Z" fill="#3b1846" stroke="#b8702a" stroke-width="3.5" stroke-linejoin="round" />
            <path d="M114.5 147 h5 v5 q0 2 -2 2 h-1 q-2 0 -2 -2Z M120.5 147 h5 v5 q0 2 -2 2 h-1 q-2 0 -2 -2Z" fill="#fff" />
            <ellipse cx="94" cy="200" rx="14" ry="8" fill={u('fur')} stroke="#b8702a" stroke-width="4" />
            <ellipse cx="146" cy="200" rx="14" ry="8" fill={u('fur')} stroke="#b8702a" stroke-width="4" />
          </g>
        </>
      )}
      {form === 2 && (
        <>
          <ellipse cx="120" cy="214" rx="68" ry="10" fill="#0b3a4d" opacity=".15" />
          <g transform="translate(120 214) scale(0.92) translate(-120 -214)">
            <circle cx="120" cy="34" r="36" fill={u('glow')} />
            <path d="M120 66 Q114 50 120 40" stroke="#b8702a" stroke-width="5" fill="none" stroke-linecap="round" />
            <circle cx="120" cy="34" r="12" fill="#fff6b0" stroke="#e0a800" stroke-width="3" />
            <circle cx="190.0" cy="130.0" r="18" fill={u('fur')} stroke="#b8702a" stroke-width="5" />
            <circle cx="183.1" cy="157.8" r="18" fill={u('fur')} stroke="#b8702a" stroke-width="5" />
            <circle cx="163.6" cy="180.0" r="18" fill={u('fur')} stroke="#b8702a" stroke-width="5" />
            <circle cx="135.6" cy="192.4" r="18" fill={u('fur')} stroke="#b8702a" stroke-width="5" />
            <circle cx="104.4" cy="192.4" r="18" fill={u('fur')} stroke="#b8702a" stroke-width="5" />
            <circle cx="76.4" cy="180.0" r="18" fill={u('fur')} stroke="#b8702a" stroke-width="5" />
            <circle cx="56.9" cy="157.8" r="18" fill={u('fur')} stroke="#b8702a" stroke-width="5" />
            <circle cx="50.0" cy="130.0" r="18" fill={u('fur')} stroke="#b8702a" stroke-width="5" />
            <circle cx="56.9" cy="102.2" r="18" fill={u('fur')} stroke="#b8702a" stroke-width="5" />
            <circle cx="76.4" cy="80.0" r="18" fill={u('fur')} stroke="#b8702a" stroke-width="5" />
            <circle cx="104.4" cy="67.6" r="18" fill={u('fur')} stroke="#b8702a" stroke-width="5" />
            <circle cx="135.6" cy="67.6" r="18" fill={u('fur')} stroke="#b8702a" stroke-width="5" />
            <circle cx="163.6" cy="80.0" r="18" fill={u('fur')} stroke="#b8702a" stroke-width="5" />
            <circle cx="183.1" cy="102.2" r="18" fill={u('fur')} stroke="#b8702a" stroke-width="5" />
            <ellipse cx="120" cy="130" rx="72" ry="66" fill={u('fur')} />
            <circle cx="190.0" cy="130.0" r="12" fill={u('fur')} />
            <circle cx="183.1" cy="157.8" r="12" fill={u('fur')} />
            <circle cx="163.6" cy="180.0" r="12" fill={u('fur')} />
            <circle cx="135.6" cy="192.4" r="12" fill={u('fur')} />
            <circle cx="104.4" cy="192.4" r="12" fill={u('fur')} />
            <circle cx="76.4" cy="180.0" r="12" fill={u('fur')} />
            <circle cx="56.9" cy="157.8" r="12" fill={u('fur')} />
            <circle cx="50.0" cy="130.0" r="12" fill={u('fur')} />
            <circle cx="56.9" cy="102.2" r="12" fill={u('fur')} />
            <circle cx="76.4" cy="80.0" r="12" fill={u('fur')} />
            <circle cx="104.4" cy="67.6" r="12" fill={u('fur')} />
            <circle cx="135.6" cy="67.6" r="12" fill={u('fur')} />
            <circle cx="163.6" cy="80.0" r="12" fill={u('fur')} />
            <circle cx="183.1" cy="102.2" r="12" fill={u('fur')} />
            <ellipse cx="120" cy="134" rx="68" ry="62" fill={u('fur')} />
            <ellipse cx="84" cy="92" rx="14" ry="8" fill="#fff" opacity=".7" transform="rotate(-35 84 92)" />
            <ellipse cx="100" cy="120" rx="16" ry="19" fill="#fff" />
            <ellipse cx="100" cy="120" rx="13" ry="16" fill={u('iris')} />
            <ellipse cx="100" cy="125.6" rx="7.8" ry="4.8" fill="#9fd0ff" opacity=".5" />
            <circle cx="95.84" cy="113.92" r="4.94" fill="#fff" />
            <circle cx="105.2" cy="124.8" r="2.08" fill="#fff" />
            <ellipse cx="140" cy="120" rx="16" ry="19" fill="#fff" />
            <ellipse cx="140" cy="120" rx="13" ry="16" fill={u('iris')} />
            <ellipse cx="140" cy="125.6" rx="7.8" ry="4.8" fill="#9fd0ff" opacity=".5" />
            <circle cx="135.84" cy="113.92" r="4.94" fill="#fff" />
            <circle cx="145.2" cy="124.8" r="2.08" fill="#fff" />
            <ellipse cx="78" cy="146" rx="10" ry="6" fill="#ff9fbf" opacity=".7" />
            <ellipse cx="162" cy="146" rx="10" ry="6" fill="#ff9fbf" opacity=".7" />
            <path d="M107 146 Q120 164.2 133 146 Z" fill="#3b1846" stroke="#b8702a" stroke-width="4" stroke-linejoin="round" />
            <path d="M114.54 152.5 Q120 149.9 125.46 152.5 Q120 155.75 114.54 152.5Z" fill="#ff7a9a" />
            <path
              d="M110 147 l3.3333333333333335 6 l3.3333333333333335 -6 l3.3333333333333335 6 l3.3333333333333335 -6 l3.3333333333333335 6 l3.3333333333333335 -6 V146 H110Z"
              fill="#fff"
              stroke="#d8e2ea"
              stroke-width="1.2"
              stroke-linejoin="round"
            />
            <ellipse cx="94" cy="200" rx="14" ry="8" fill={u('fur')} stroke="#b8702a" stroke-width="4" />
            <ellipse cx="146" cy="200" rx="14" ry="8" fill={u('fur')} stroke="#b8702a" stroke-width="4" />
            <path
              transform="translate(40 60) scale(0.7)"
              d="M0 -10 L2.6 -2.6 L10 0 L2.6 2.6 L0 10 L-2.6 2.6 L-10 0 L-2.6 -2.6Z"
              fill="#fff6b0"
              stroke="#ffb300"
              stroke-width="1.5"
              stroke-linejoin="round"
            />
            <path
              transform="translate(204 70) scale(0.6)"
              d="M0 -10 L2.6 -2.6 L10 0 L2.6 2.6 L0 10 L-2.6 2.6 L-10 0 L-2.6 -2.6Z"
              fill="#fff6b0"
              stroke="#ffb300"
              stroke-width="1.5"
              stroke-linejoin="round"
            />
          </g>
        </>
      )}
      {form === 3 && (
        <>
          <circle cx="120" cy="120" r="118" fill={u('aura')} />
          <ellipse cx="120" cy="214" rx="68" ry="10" fill="#0b3a4d" opacity=".15" />
          <g transform="translate(120 214) scale(1) translate(-120 -214)">
            <circle cx="120" cy="34" r="46" fill={u('glow')} />
            <path d="M120 66 Q114 50 120 40" stroke="#b8702a" stroke-width="5" fill="none" stroke-linecap="round" />
            <circle cx="120" cy="34" r="12" fill="#fff6b0" stroke="#e0a800" stroke-width="3" />
            <path d="M138 10 a22 22 0 1 0 14 34 a18 18 0 1 1 -14 -34z" fill={u('gold')} stroke="#c98a00" stroke-width="3" />
            <circle cx="190.0" cy="130.0" r="18" fill={u('fur')} stroke="#b8702a" stroke-width="5" />
            <circle cx="183.1" cy="157.8" r="18" fill={u('fur')} stroke="#b8702a" stroke-width="5" />
            <circle cx="163.6" cy="180.0" r="18" fill={u('fur')} stroke="#b8702a" stroke-width="5" />
            <circle cx="135.6" cy="192.4" r="18" fill={u('fur')} stroke="#b8702a" stroke-width="5" />
            <circle cx="104.4" cy="192.4" r="18" fill={u('fur')} stroke="#b8702a" stroke-width="5" />
            <circle cx="76.4" cy="180.0" r="18" fill={u('fur')} stroke="#b8702a" stroke-width="5" />
            <circle cx="56.9" cy="157.8" r="18" fill={u('fur')} stroke="#b8702a" stroke-width="5" />
            <circle cx="50.0" cy="130.0" r="18" fill={u('fur')} stroke="#b8702a" stroke-width="5" />
            <circle cx="56.9" cy="102.2" r="18" fill={u('fur')} stroke="#b8702a" stroke-width="5" />
            <circle cx="76.4" cy="80.0" r="18" fill={u('fur')} stroke="#b8702a" stroke-width="5" />
            <circle cx="104.4" cy="67.6" r="18" fill={u('fur')} stroke="#b8702a" stroke-width="5" />
            <circle cx="135.6" cy="67.6" r="18" fill={u('fur')} stroke="#b8702a" stroke-width="5" />
            <circle cx="163.6" cy="80.0" r="18" fill={u('fur')} stroke="#b8702a" stroke-width="5" />
            <circle cx="183.1" cy="102.2" r="18" fill={u('fur')} stroke="#b8702a" stroke-width="5" />
            <ellipse cx="120" cy="130" rx="72" ry="66" fill={u('fur')} />
            <circle cx="190.0" cy="130.0" r="12" fill={u('fur')} />
            <circle cx="183.1" cy="157.8" r="12" fill={u('fur')} />
            <circle cx="163.6" cy="180.0" r="12" fill={u('fur')} />
            <circle cx="135.6" cy="192.4" r="12" fill={u('fur')} />
            <circle cx="104.4" cy="192.4" r="12" fill={u('fur')} />
            <circle cx="76.4" cy="180.0" r="12" fill={u('fur')} />
            <circle cx="56.9" cy="157.8" r="12" fill={u('fur')} />
            <circle cx="50.0" cy="130.0" r="12" fill={u('fur')} />
            <circle cx="56.9" cy="102.2" r="12" fill={u('fur')} />
            <circle cx="76.4" cy="80.0" r="12" fill={u('fur')} />
            <circle cx="104.4" cy="67.6" r="12" fill={u('fur')} />
            <circle cx="135.6" cy="67.6" r="12" fill={u('fur')} />
            <circle cx="163.6" cy="80.0" r="12" fill={u('fur')} />
            <circle cx="183.1" cy="102.2" r="12" fill={u('fur')} />
            <ellipse cx="120" cy="134" rx="68" ry="62" fill={u('fur')} />
            <ellipse cx="84" cy="92" rx="14" ry="8" fill="#fff" opacity=".7" transform="rotate(-35 84 92)" />
            <ellipse cx="100" cy="120" rx="16" ry="19" fill="#fff" />
            <ellipse cx="100" cy="120" rx="13" ry="16" fill={u('iris')} />
            <ellipse cx="100" cy="125.6" rx="7.8" ry="4.8" fill="#9fd0ff" opacity=".5" />
            <circle cx="95.84" cy="113.92" r="4.94" fill="#fff" />
            <circle cx="105.2" cy="124.8" r="2.08" fill="#fff" />
            <ellipse cx="140" cy="120" rx="16" ry="19" fill="#fff" />
            <ellipse cx="140" cy="120" rx="13" ry="16" fill={u('iris')} />
            <ellipse cx="140" cy="125.6" rx="7.8" ry="4.8" fill="#9fd0ff" opacity=".5" />
            <circle cx="135.84" cy="113.92" r="4.94" fill="#fff" />
            <circle cx="145.2" cy="124.8" r="2.08" fill="#fff" />
            <ellipse cx="78" cy="146" rx="10" ry="6" fill="#ff9fbf" opacity=".7" />
            <ellipse cx="162" cy="146" rx="10" ry="6" fill="#ff9fbf" opacity=".7" />
            <path d="M107 146 Q120 164.2 133 146 Z" fill="#3b1846" stroke="#b8702a" stroke-width="4" stroke-linejoin="round" />
            <path d="M114.54 152.5 Q120 149.9 125.46 152.5 Q120 155.75 114.54 152.5Z" fill="#ff7a9a" />
            <path
              d="M110 147 l3.3333333333333335 6 l3.3333333333333335 -6 l3.3333333333333335 6 l3.3333333333333335 -6 l3.3333333333333335 6 l3.3333333333333335 -6 V146 H110Z"
              fill="#fff"
              stroke="#d8e2ea"
              stroke-width="1.2"
              stroke-linejoin="round"
            />
            <ellipse cx="94" cy="200" rx="14" ry="8" fill={u('fur')} stroke="#b8702a" stroke-width="4" />
            <ellipse cx="146" cy="200" rx="14" ry="8" fill={u('fur')} stroke="#b8702a" stroke-width="4" />
            <path
              transform="translate(40 60) scale(0.7)"
              d="M0 -10 L2.6 -2.6 L10 0 L2.6 2.6 L0 10 L-2.6 2.6 L-10 0 L-2.6 -2.6Z"
              fill="#fff6b0"
              stroke="#ffb300"
              stroke-width="1.5"
              stroke-linejoin="round"
            />
            <path
              transform="translate(204 70) scale(0.6)"
              d="M0 -10 L2.6 -2.6 L10 0 L2.6 2.6 L0 10 L-2.6 2.6 L-10 0 L-2.6 -2.6Z"
              fill="#fff6b0"
              stroke="#ffb300"
              stroke-width="1.5"
              stroke-linejoin="round"
            />
            <path
              transform="translate(26 160) scale(0.7)"
              d="M0 -10 L2.6 -2.6 L10 0 L2.6 2.6 L0 10 L-2.6 2.6 L-10 0 L-2.6 -2.6Z"
              fill="#fff6b0"
              stroke="#ffb300"
              stroke-width="1.5"
              stroke-linejoin="round"
            />
            <path
              transform="translate(214 168) scale(0.8)"
              d="M0 -10 L2.6 -2.6 L10 0 L2.6 2.6 L0 10 L-2.6 2.6 L-10 0 L-2.6 -2.6Z"
              fill="#fff6b0"
              stroke="#ffb300"
              stroke-width="1.5"
              stroke-linejoin="round"
            />
          </g>
        </>
      )}
    </g>
  );
}

/** Twirlfox → Swirltail → Tempestail */
function TwirlfoxArt({ form }: { form: Form }) {
  const { d, u } = useIds('twirlfox');
  return (
    <g transform="scale(0.5)">
      <defs>
        <radialGradient id={d('iris')} cx=".45" cy=".35" r=".75">
          <stop offset="0" stop-color="#7fe07a" />
          <stop offset="1" stop-color="#14501a" />
        </radialGradient>
        <linearGradient id={d('gold')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#fff2a6" />
          <stop offset="1" stop-color="#f2a900" />
        </linearGradient>
        <radialGradient id={d('aura')} cx=".5" cy=".5" r=".5">
          <stop offset=".55" stop-color="#fff3b0" stop-opacity=".9" />
          <stop offset="1" stop-color="#fff3b0" stop-opacity="0" />
        </radialGradient>
        <radialGradient id={d('fox')} cx=".38" cy=".3" r=".85">
          <stop offset="0" stop-color="#ffd2a1" />
          <stop offset=".6" stop-color="#ff9a4a" />
          <stop offset="1" stop-color="#e0662a" />
        </radialGradient>
        <linearGradient id={d('belly')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#ffffff" />
          <stop offset="1" stop-color="#ffe9d6" />
        </linearGradient>
        <radialGradient id={d('fox3')} cx=".38" cy=".3" r=".85">
          <stop offset="0" stop-color="#ffd9f0" />
          <stop offset=".6" stop-color="#c07aff" />
          <stop offset="1" stop-color="#6a3ad6" />
        </radialGradient>
      </defs>
      {form === 1 && (
        <>
          <ellipse cx="120" cy="214" rx="54" ry="10" fill="#0b3a4d" opacity=".15" />
          <g transform="translate(120 214) scale(0.8) translate(-120 -214)">
            <path
              d="M140 176 Q200 190 214 140 Q222 92 178 84 Q138 84 140 124"
              fill="none"
              stroke="#9a3f12"
              stroke-width="38"
              stroke-linecap="round"
            />
            <path
              d="M140 176 Q200 190 214 140 Q222 92 178 84 Q138 84 140 124"
              fill="none"
              stroke={u('fox')}
              stroke-width="28"
              stroke-linecap="round"
            />
            <path
              d="M224.0 124.0 L223.0 129.7 L221.3 135.1 L218.9 140.2 L216.0 144.9 L212.5 149.1 L208.6 152.8 L204.3 155.8 L199.8 158.3 L195.0 160.2 L190.2 161.4 L185.2 162.0 L180.4 161.9 L175.7 161.3 L171.1 160.0 L166.9 158.2 L163.0 156.0 L159.4 153.3 L156.3 150.2 L153.7 146.8 L151.6 143.2 L150.0 139.4 L148.9 135.5 L148.3 131.6 L148.2 127.8 L148.7 124.0 L149.6 120.4 L150.9 117.0 L152.6 113.9 L154.6 111.2 L157.0 108.7 L159.5 106.7 L162.3 105.0 L165.1 103.7 L168.1 102.9 L171.0 102.4 L173.9 102.4 L176.7 102.7 L179.3 103.4 L181.7 104.4 L184.0 105.6 L185.9 107.1 L187.6 108.8 L189.0 110.6 L190.1 112.6 L190.9 114.6 L191.4 116.6 L191.6 118.6 L191.6 120.5 L191.2 122.3 L190.7 124.0 L189.9 125.5 L189.0 126.8 L187.9 127.9 L186.8 128.8 L185.6 129.5 L184.3 129.9 L183.1 130.2 L181.9 130.2 L180.8 130.0 L179.9 129.7"
              fill="none"
              stroke="#fff"
              stroke-width="6"
              stroke-linecap="round"
              opacity=".9"
            />
            <path
              d="M70 70 L62 30 L96 56Z M170 70 L178 30 L144 56Z"
              fill={u('fox')}
              stroke="#9a3f12"
              stroke-width="5"
              stroke-linejoin="round"
            />
            <path d="M72 62 L68 38 L88 56Z M168 62 L172 38 L152 56Z" fill="#ffd9e6" />
            <ellipse cx="120" cy="168" rx="46" ry="40" fill={u('fox')} stroke="#9a3f12" stroke-width="5" />
            <ellipse cx="120" cy="174" rx="26" ry="28" fill={u('belly')} />
            <path
              d="M60 96 Q60 56 120 54 Q180 56 180 96 Q180 132 146 142 L120 152 L94 142 Q60 132 60 96Z"
              fill={u('fox')}
              stroke="#9a3f12"
              stroke-width="5"
              stroke-linejoin="round"
            />
            <path d="M84 118 Q120 100 156 118 Q150 140 120 150 Q90 140 84 118Z" fill={u('belly')} />
            <ellipse cx="86" cy="76" rx="12" ry="6" fill="#fff" opacity=".7" transform="rotate(-35 86 76)" />
            <ellipse cx="98" cy="104" rx="14" ry="17" fill="#fff" />
            <ellipse cx="98" cy="104" rx="11" ry="14" fill={u('iris')} />
            <ellipse cx="98" cy="108.9" rx="6.6" ry="4.2" fill="#9fd0ff" opacity=".5" />
            <circle cx="94.48" cy="98.68" r="4.18" fill="#fff" />
            <circle cx="102.4" cy="108.2" r="1.76" fill="#fff" />
            <ellipse cx="142" cy="104" rx="14" ry="17" fill="#fff" />
            <ellipse cx="142" cy="104" rx="11" ry="14" fill={u('iris')} />
            <ellipse cx="142" cy="108.9" rx="6.6" ry="4.2" fill="#9fd0ff" opacity=".5" />
            <circle cx="138.48" cy="98.68" r="4.18" fill="#fff" />
            <circle cx="146.4" cy="108.2" r="1.76" fill="#fff" />
            <ellipse cx="120" cy="126" rx="7" ry="5" fill="#3b1846" />
            <path d="M112 136 Q120 144 128 136" fill="none" stroke="#9a3f12" stroke-width="5" stroke-linecap="round" />
            <ellipse cx="78" cy="124" rx="10" ry="6" fill="#ff9fbf" opacity=".7" />
            <ellipse cx="162" cy="124" rx="10" ry="6" fill="#ff9fbf" opacity=".7" />
            <ellipse cx="102" cy="204" rx="13" ry="8" fill={u('fox')} stroke="#9a3f12" stroke-width="4" />
            <ellipse cx="138" cy="204" rx="13" ry="8" fill={u('fox')} stroke="#9a3f12" stroke-width="4" />
          </g>
        </>
      )}
      {form === 2 && (
        <>
          <ellipse cx="120" cy="214" rx="72" ry="10" fill="#0b3a4d" opacity=".15" />
          <g transform="translate(120 214) scale(0.92) translate(-120 -214)">
            <path
              d="M140 176 Q200 190 214 140 Q222 92 178 84 Q138 84 140 124"
              fill="none"
              stroke="#9a3f12"
              stroke-width="38"
              stroke-linecap="round"
            />
            <path
              d="M140 176 Q200 190 214 140 Q222 92 178 84 Q138 84 140 124"
              fill="none"
              stroke={u('fox')}
              stroke-width="28"
              stroke-linecap="round"
            />
            <path
              d="M224.0 124.0 L222.5 132.5 L219.5 140.4 L215.2 147.6 L209.6 153.7 L203.1 158.5 L195.9 162.0 L188.3 164.0 L180.6 164.6 L173.0 163.7 L165.8 161.4 L159.4 157.9 L153.8 153.3 L149.2 147.8 L145.9 141.7 L143.8 135.1 L142.9 128.4 L143.4 121.8 L145.1 115.5 L147.8 109.8 L151.6 104.8 L156.1 100.7 L161.2 97.5 L166.7 95.5 L172.4 94.5 L178.0 94.7 L183.4 95.8 L188.3 98.0 L192.6 100.9 L196.3 104.6 L199.0 108.7 L200.9 113.2 L201.9 117.9 L202.0 122.5 L201.1 126.9 L199.6 131.0 L197.3 134.6 L194.4 137.6 L191.2 139.9 L187.6 141.5 L184.0 142.4 L180.3 142.5 L176.9 142.0 L173.7 140.8 L170.9 139.1 L168.6 136.9 L166.8 134.5 L165.6 131.9 L165.0 129.2 L164.9 126.5 L165.3 124.0 L166.2 121.8 L167.5 119.8 L169.0 118.3 L170.7 117.2 L172.5 116.4 L174.3 116.2 L176.0 116.3 L177.5 116.7 L178.8 117.4 L179.9 118.3"
              fill="none"
              stroke="#fff"
              stroke-width="6"
              stroke-linecap="round"
              opacity=".9"
            />
            <path
              d="M70 70 L62 20 L96 56Z M170 70 L178 20 L144 56Z"
              fill={u('fox')}
              stroke="#9a3f12"
              stroke-width="5"
              stroke-linejoin="round"
            />
            <path d="M72 62 L68 38 L88 56Z M168 62 L172 38 L152 56Z" fill="#ffd9e6" />
            <ellipse cx="120" cy="168" rx="46" ry="40" fill={u('fox')} stroke="#9a3f12" stroke-width="5" />
            <ellipse cx="120" cy="174" rx="26" ry="28" fill={u('belly')} />
            <path
              d="M60 96 Q60 56 120 54 Q180 56 180 96 Q180 132 146 142 L120 152 L94 142 Q60 132 60 96Z"
              fill={u('fox')}
              stroke="#9a3f12"
              stroke-width="5"
              stroke-linejoin="round"
            />
            <path d="M84 118 Q120 100 156 118 Q150 140 120 150 Q90 140 84 118Z" fill={u('belly')} />
            <ellipse cx="86" cy="76" rx="12" ry="6" fill="#fff" opacity=".7" transform="rotate(-35 86 76)" />
            <ellipse cx="98" cy="104" rx="14" ry="17" fill="#fff" />
            <ellipse cx="98" cy="104" rx="11" ry="14" fill={u('iris')} />
            <ellipse cx="98" cy="108.9" rx="6.6" ry="4.2" fill="#9fd0ff" opacity=".5" />
            <circle cx="94.48" cy="98.68" r="4.18" fill="#fff" />
            <circle cx="102.4" cy="108.2" r="1.76" fill="#fff" />
            <ellipse cx="142" cy="104" rx="14" ry="17" fill="#fff" />
            <ellipse cx="142" cy="104" rx="11" ry="14" fill={u('iris')} />
            <ellipse cx="142" cy="108.9" rx="6.6" ry="4.2" fill="#9fd0ff" opacity=".5" />
            <circle cx="138.48" cy="98.68" r="4.18" fill="#fff" />
            <circle cx="146.4" cy="108.2" r="1.76" fill="#fff" />
            <ellipse cx="120" cy="126" rx="7" ry="5" fill="#3b1846" />
            <path d="M110 136 Q120 150 130 136 Z" fill="#3b1846" stroke="#9a3f12" stroke-width="4" stroke-linejoin="round" />
            <path d="M115.8 141 Q120 139 124.2 141 Q120 143.5 115.8 141Z" fill="#ff7a9a" />
            <path
              d="M113 137 l2.3333333333333335 6 l2.3333333333333335 -6 l2.3333333333333335 6 l2.3333333333333335 -6 l2.3333333333333335 6 l2.3333333333333335 -6 V136 H113Z"
              fill="#fff"
              stroke="#d8e2ea"
              stroke-width="1.2"
              stroke-linejoin="round"
            />
            <ellipse cx="78" cy="124" rx="10" ry="6" fill="#ff9fbf" opacity=".7" />
            <ellipse cx="162" cy="124" rx="10" ry="6" fill="#ff9fbf" opacity=".7" />
            <ellipse cx="102" cy="204" rx="13" ry="8" fill={u('fox')} stroke="#9a3f12" stroke-width="4" />
            <ellipse cx="138" cy="204" rx="13" ry="8" fill={u('fox')} stroke="#9a3f12" stroke-width="4" />
            <path
              transform="translate(28 70) scale(0.6)"
              d="M0 -10 L2.6 -2.6 L10 0 L2.6 2.6 L0 10 L-2.6 2.6 L-10 0 L-2.6 -2.6Z"
              fill="#fff6b0"
              stroke="#ffb300"
              stroke-width="1.5"
              stroke-linejoin="round"
            />
          </g>
        </>
      )}
      {form === 3 && (
        <>
          <circle cx="120" cy="120" r="118" fill={u('aura')} />
          <ellipse cx="120" cy="214" rx="72" ry="10" fill="#0b3a4d" opacity=".15" />
          <g transform="translate(120 214) scale(1) translate(-120 -214)">
            <path
              d="M140 176 Q200 190 214 140 Q222 92 178 84 Q138 84 140 124"
              fill="none"
              stroke="#4a238f"
              stroke-width="38"
              stroke-linecap="round"
            />
            <path
              d="M140 176 Q200 190 214 140 Q222 92 178 84 Q138 84 140 124"
              fill="none"
              stroke={u('fox3')}
              stroke-width="28"
              stroke-linecap="round"
            />
            <path
              d="M224.0 124.0 L221.9 135.3 L217.1 145.5 L210.1 154.1 L201.2 160.6 L191.2 164.6 L180.6 165.9 L170.3 164.6 L160.7 160.8 L152.5 154.8 L146.2 147.1 L142.0 138.2 L140.3 128.8 L141.0 119.3 L143.9 110.5 L148.9 102.8 L155.5 96.8 L163.2 92.6 L171.6 90.6 L180.1 90.7 L188.1 92.9 L195.1 97.0 L200.8 102.6 L204.9 109.2 L207.1 116.5 L207.3 124.0 L205.8 131.1 L202.5 137.5 L197.9 142.7 L192.3 146.5 L186.0 148.7 L179.6 149.3 L173.4 148.2 L167.8 145.7 L163.1 142.0 L159.7 137.3 L157.5 132.1 L156.8 126.7 L157.5 121.4 L159.4 116.6 L162.4 112.6 L166.1 109.6 L170.3 107.7 L174.8 107.0 L179.0 107.4 L182.9 108.8 L186.2 111.1 L188.7 114.0 L190.3 117.3 L190.9 120.7 L190.7 124.0 L189.6 127.0 L187.9 129.5 L185.8 131.3 L183.4 132.4 L180.9 132.9 L178.5 132.6 L176.5 131.9 L174.9 130.6 L173.8 129.1 L173.1 127.5"
              fill="none"
              stroke="#fff"
              stroke-width="6"
              stroke-linecap="round"
              opacity=".9"
            />
            <path d="M196 60 q18 -4 22 10 M206 46 q14 0 16 10" stroke="#c9b8ff" stroke-width="4" fill="none" stroke-linecap="round" />
            <path
              d="M70 70 L62 20 L96 56Z M170 70 L178 20 L144 56Z"
              fill={u('fox3')}
              stroke="#4a238f"
              stroke-width="5"
              stroke-linejoin="round"
            />
            <path d="M72 62 L68 38 L88 56Z M168 62 L172 38 L152 56Z" fill="#ffd9e6" />
            <ellipse cx="120" cy="168" rx="46" ry="40" fill={u('fox3')} stroke="#4a238f" stroke-width="5" />
            <ellipse cx="120" cy="174" rx="26" ry="28" fill={u('belly')} />
            <path
              d="M60 96 Q60 56 120 54 Q180 56 180 96 Q180 132 146 142 L120 152 L94 142 Q60 132 60 96Z"
              fill={u('fox3')}
              stroke="#4a238f"
              stroke-width="5"
              stroke-linejoin="round"
            />
            <path d="M84 118 Q120 100 156 118 Q150 140 120 150 Q90 140 84 118Z" fill={u('belly')} />
            <ellipse cx="86" cy="76" rx="12" ry="6" fill="#fff" opacity=".7" transform="rotate(-35 86 76)" />
            <ellipse cx="98" cy="104" rx="14" ry="17" fill="#fff" />
            <ellipse cx="98" cy="104" rx="11" ry="14" fill={u('iris')} />
            <ellipse cx="98" cy="108.9" rx="6.6" ry="4.2" fill="#9fd0ff" opacity=".5" />
            <circle cx="94.48" cy="98.68" r="4.18" fill="#fff" />
            <circle cx="102.4" cy="108.2" r="1.76" fill="#fff" />
            <ellipse cx="142" cy="104" rx="14" ry="17" fill="#fff" />
            <ellipse cx="142" cy="104" rx="11" ry="14" fill={u('iris')} />
            <ellipse cx="142" cy="108.9" rx="6.6" ry="4.2" fill="#9fd0ff" opacity=".5" />
            <circle cx="138.48" cy="98.68" r="4.18" fill="#fff" />
            <circle cx="146.4" cy="108.2" r="1.76" fill="#fff" />
            <ellipse cx="120" cy="126" rx="7" ry="5" fill="#3b1846" />
            <path d="M110 136 Q120 150 130 136 Z" fill="#3b1846" stroke="#4a238f" stroke-width="4" stroke-linejoin="round" />
            <path d="M115.8 141 Q120 139 124.2 141 Q120 143.5 115.8 141Z" fill="#ff7a9a" />
            <path
              d="M113 137 l2.3333333333333335 6 l2.3333333333333335 -6 l2.3333333333333335 6 l2.3333333333333335 -6 l2.3333333333333335 6 l2.3333333333333335 -6 V136 H113Z"
              fill="#fff"
              stroke="#d8e2ea"
              stroke-width="1.2"
              stroke-linejoin="round"
            />
            <ellipse cx="78" cy="124" rx="10" ry="6" fill="#ff9fbf" opacity=".7" />
            <ellipse cx="162" cy="124" rx="10" ry="6" fill="#ff9fbf" opacity=".7" />
            <ellipse cx="102" cy="204" rx="13" ry="8" fill={u('fox3')} stroke="#4a238f" stroke-width="4" />
            <ellipse cx="138" cy="204" rx="13" ry="8" fill={u('fox3')} stroke="#4a238f" stroke-width="4" />
            <path
              transform="translate(28 70) scale(0.6)"
              d="M0 -10 L2.6 -2.6 L10 0 L2.6 2.6 L0 10 L-2.6 2.6 L-10 0 L-2.6 -2.6Z"
              fill="#fff6b0"
              stroke="#ffb300"
              stroke-width="1.5"
              stroke-linejoin="round"
            />
            <path d="M85 86 Q98 76 111 84" stroke="#4a238f" stroke-width="5" stroke-linecap="round" fill="none" />
            <path d="M129 84 Q142 76 155 86" stroke="#4a238f" stroke-width="5" stroke-linecap="round" fill="none" />
            <path
              transform="translate(120 70) scale(0.9)"
              d="M0 -8 L7 -2 L4 8 L-4 8 L-7 -2Z"
              fill="#fff0a6"
              stroke="#c98a00"
              stroke-width="2"
              stroke-linejoin="round"
            />
            <path transform="translate(120 70) scale(0.9)" d="M-3 -3 L0 -6" stroke="#fff" stroke-width="2" stroke-linecap="round" />
            <path
              transform="translate(30 180) scale(0.7)"
              d="M0 -10 L2.6 -2.6 L10 0 L2.6 2.6 L0 10 L-2.6 2.6 L-10 0 L-2.6 -2.6Z"
              fill="#fff6b0"
              stroke="#ffb300"
              stroke-width="1.5"
              stroke-linejoin="round"
            />
          </g>
        </>
      )}
    </g>
  );
}

/** Pebblepup → Cobblepup → Bouldog */
function PebblepupArt({ form }: { form: Form }) {
  const { d, u } = useIds('pebblepup');
  return (
    <g transform="scale(0.5)">
      <defs>
        <radialGradient id={d('iris')} cx=".45" cy=".35" r=".75">
          <stop offset="0" stop-color="#6ab0ff" />
          <stop offset="1" stop-color="#14305a" />
        </radialGradient>
        <linearGradient id={d('gold')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#fff2a6" />
          <stop offset="1" stop-color="#f2a900" />
        </linearGradient>
        <radialGradient id={d('aura')} cx=".5" cy=".5" r=".5">
          <stop offset=".55" stop-color="#fff3b0" stop-opacity=".9" />
          <stop offset="1" stop-color="#fff3b0" stop-opacity="0" />
        </radialGradient>
        <radialGradient id={d('stone')} cx=".38" cy=".3" r=".85">
          <stop offset="0" stop-color="#f2f4f7" />
          <stop offset=".6" stop-color="#bfc6d0" />
          <stop offset="1" stop-color="#8a94a3" />
        </radialGradient>
        <linearGradient id={d('ear')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#9aa3b0" />
          <stop offset="1" stop-color="#5f6878" />
        </linearGradient>
        <linearGradient id={d('moss')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#b9f08a" />
          <stop offset="1" stop-color="#4fae4a" />
        </linearGradient>
      </defs>
      {form === 1 && (
        <>
          <ellipse cx="120" cy="214" rx="56" ry="10" fill="#0b3a4d" opacity=".15" />
          <g transform="translate(120 214) scale(0.8) translate(-120 -214)">
            <path
              d="M44 132 Q24 196 120 202 Q216 196 196 132 Q190 62 120 60 Q50 62 44 132Z"
              fill={u('stone')}
              stroke="#4f5868"
              stroke-width="6"
            />
            <path
              d="M64 168 q10 -6 20 0 M156 176 q10 -6 20 0 M100 76 q8 -4 16 0"
              stroke="#a3acb8"
              stroke-width="3"
              fill="none"
              stroke-linecap="round"
            />
            <path
              d="M58 82 Q30 84 26 128 Q30 150 50 142 Q60 112 76 96Z M182 82 Q210 84 214 128 Q210 150 190 142 Q180 112 164 96Z"
              fill={u('ear')}
              stroke="#4f5868"
              stroke-width="5"
              stroke-linejoin="round"
            />
            <ellipse cx="80" cy="96" rx="18" ry="9" fill="#fff" opacity=".7" transform="rotate(-35 80 96)" />
            <ellipse cx="100" cy="124" rx="15" ry="18" fill="#fff" />
            <ellipse cx="100" cy="124" rx="12" ry="15" fill={u('iris')} />
            <ellipse cx="100" cy="129.25" rx="7.199999999999999" ry="4.5" fill="#9fd0ff" opacity=".5" />
            <circle cx="96.16" cy="118.3" r="4.5600000000000005" fill="#fff" />
            <circle cx="104.8" cy="128.5" r="1.92" fill="#fff" />
            <ellipse cx="140" cy="124" rx="15" ry="18" fill="#fff" />
            <ellipse cx="140" cy="124" rx="12" ry="15" fill={u('iris')} />
            <ellipse cx="140" cy="129.25" rx="7.199999999999999" ry="4.5" fill="#9fd0ff" opacity=".5" />
            <circle cx="136.16" cy="118.3" r="4.5600000000000005" fill="#fff" />
            <circle cx="144.8" cy="128.5" r="1.92" fill="#fff" />
            <ellipse cx="80" cy="150" rx="10" ry="6" fill="#ff9fbf" opacity=".7" />
            <ellipse cx="160" cy="150" rx="10" ry="6" fill="#ff9fbf" opacity=".7" />
            <ellipse cx="120" cy="146" rx="9" ry="6" fill="#3b1846" />
            <path d="M108 156 Q120 166 132 156" stroke="#4f5868" stroke-width="4" fill="none" stroke-linecap="round" />
            <path d="M116 162 q4 12 8 0" fill="#ff7a9a" stroke="#c94a66" stroke-width="2" />
            <ellipse cx="86" cy="204" rx="15" ry="8" fill={u('stone')} stroke="#4f5868" stroke-width="4" />
            <ellipse cx="154" cy="204" rx="15" ry="8" fill={u('stone')} stroke="#4f5868" stroke-width="4" />
          </g>
        </>
      )}
      {form === 2 && (
        <>
          <ellipse cx="120" cy="214" rx="76" ry="10" fill="#0b3a4d" opacity=".15" />
          <g transform="translate(120 214) scale(0.92) translate(-120 -214)">
            <path
              d="M44 132 Q24 196 120 202 Q216 196 196 132 Q190 62 120 60 Q50 62 44 132Z"
              fill={u('stone')}
              stroke="#4f5868"
              stroke-width="6"
            />
            <path
              d="M64 168 q10 -6 20 0 M156 176 q10 -6 20 0 M100 76 q8 -4 16 0"
              stroke="#a3acb8"
              stroke-width="3"
              fill="none"
              stroke-linecap="round"
            />
            <path d="M150 70 Q168 66 182 86 Q170 92 160 84 Q156 80 150 70Z" fill={u('moss')} stroke="#2f7a2b" stroke-width="3" />
            <path
              d="M58 82 Q30 84 26 128 Q30 150 50 142 Q60 112 76 96Z M182 82 Q210 84 214 128 Q210 150 190 142 Q180 112 164 96Z"
              fill={u('ear')}
              stroke="#4f5868"
              stroke-width="5"
              stroke-linejoin="round"
            />
            <ellipse cx="80" cy="96" rx="18" ry="9" fill="#fff" opacity=".7" transform="rotate(-35 80 96)" />
            <ellipse cx="100" cy="124" rx="15" ry="18" fill="#fff" />
            <ellipse cx="100" cy="124" rx="12" ry="15" fill={u('iris')} />
            <ellipse cx="100" cy="129.25" rx="7.199999999999999" ry="4.5" fill="#9fd0ff" opacity=".5" />
            <circle cx="96.16" cy="118.3" r="4.5600000000000005" fill="#fff" />
            <circle cx="104.8" cy="128.5" r="1.92" fill="#fff" />
            <ellipse cx="140" cy="124" rx="15" ry="18" fill="#fff" />
            <ellipse cx="140" cy="124" rx="12" ry="15" fill={u('iris')} />
            <ellipse cx="140" cy="129.25" rx="7.199999999999999" ry="4.5" fill="#9fd0ff" opacity=".5" />
            <circle cx="136.16" cy="118.3" r="4.5600000000000005" fill="#fff" />
            <circle cx="144.8" cy="128.5" r="1.92" fill="#fff" />
            <ellipse cx="80" cy="150" rx="10" ry="6" fill="#ff9fbf" opacity=".7" />
            <ellipse cx="160" cy="150" rx="10" ry="6" fill="#ff9fbf" opacity=".7" />
            <ellipse cx="120" cy="146" rx="9" ry="6" fill="#3b1846" />
            <path d="M107 156 Q120 174.2 133 156 Z" fill="#3b1846" stroke="#4f5868" stroke-width="4" stroke-linejoin="round" />
            <path d="M114.54 162.5 Q120 159.9 125.46 162.5 Q120 165.75 114.54 162.5Z" fill="#ff7a9a" />
            <path
              d="M110 157 l3.3333333333333335 6 l3.3333333333333335 -6 l3.3333333333333335 6 l3.3333333333333335 -6 l3.3333333333333335 6 l3.3333333333333335 -6 V156 H110Z"
              fill="#fff"
              stroke="#d8e2ea"
              stroke-width="1.2"
              stroke-linejoin="round"
            />
            <path d="M126 166 q6 14 12 0" fill="#ff7a9a" stroke="#c94a66" stroke-width="2" />
            <ellipse cx="86" cy="204" rx="15" ry="8" fill={u('stone')} stroke="#4f5868" stroke-width="4" />
            <ellipse cx="154" cy="204" rx="15" ry="8" fill={u('stone')} stroke="#4f5868" stroke-width="4" />
          </g>
        </>
      )}
      {form === 3 && (
        <>
          <circle cx="120" cy="120" r="118" fill={u('aura')} />
          <ellipse cx="120" cy="214" rx="76" ry="10" fill="#0b3a4d" opacity=".15" />
          <g transform="translate(120 214) scale(1) translate(-120 -214)">
            <path
              d="M76 70 L86 30 L98 64Z M108 58 L120 14 L132 58Z M142 64 L156 32 L164 72Z"
              fill="#c7f0ff"
              stroke="#3a8fb5"
              stroke-width="4"
              stroke-linejoin="round"
            />
            <path d="M118 22 l2 30" stroke="#fff" stroke-width="3" stroke-linecap="round" />
            <path
              d="M44 132 Q24 196 120 202 Q216 196 196 132 Q190 62 120 60 Q50 62 44 132Z"
              fill={u('stone')}
              stroke="#4f5868"
              stroke-width="6"
            />
            <path
              d="M64 168 q10 -6 20 0 M156 176 q10 -6 20 0 M100 76 q8 -4 16 0"
              stroke="#a3acb8"
              stroke-width="3"
              fill="none"
              stroke-linecap="round"
            />
            <path d="M150 70 Q168 66 182 86 Q170 92 160 84 Q156 80 150 70Z" fill={u('moss')} stroke="#2f7a2b" stroke-width="3" />
            <path
              d="M58 82 Q30 84 26 128 Q30 150 50 142 Q60 112 76 96Z M182 82 Q210 84 214 128 Q210 150 190 142 Q180 112 164 96Z"
              fill={u('ear')}
              stroke="#4f5868"
              stroke-width="5"
              stroke-linejoin="round"
            />
            <ellipse cx="80" cy="96" rx="18" ry="9" fill="#fff" opacity=".7" transform="rotate(-35 80 96)" />
            <ellipse cx="100" cy="124" rx="15" ry="18" fill="#fff" />
            <ellipse cx="100" cy="124" rx="12" ry="15" fill={u('iris')} />
            <ellipse cx="100" cy="129.25" rx="7.199999999999999" ry="4.5" fill="#9fd0ff" opacity=".5" />
            <circle cx="96.16" cy="118.3" r="4.5600000000000005" fill="#fff" />
            <circle cx="104.8" cy="128.5" r="1.92" fill="#fff" />
            <ellipse cx="140" cy="124" rx="15" ry="18" fill="#fff" />
            <ellipse cx="140" cy="124" rx="12" ry="15" fill={u('iris')} />
            <ellipse cx="140" cy="129.25" rx="7.199999999999999" ry="4.5" fill="#9fd0ff" opacity=".5" />
            <circle cx="136.16" cy="118.3" r="4.5600000000000005" fill="#fff" />
            <circle cx="144.8" cy="128.5" r="1.92" fill="#fff" />
            <ellipse cx="80" cy="150" rx="10" ry="6" fill="#ff9fbf" opacity=".7" />
            <ellipse cx="160" cy="150" rx="10" ry="6" fill="#ff9fbf" opacity=".7" />
            <ellipse cx="120" cy="146" rx="9" ry="6" fill="#3b1846" />
            <path d="M107 156 Q120 174.2 133 156 Z" fill="#3b1846" stroke="#4f5868" stroke-width="4" stroke-linejoin="round" />
            <path d="M114.54 162.5 Q120 159.9 125.46 162.5 Q120 165.75 114.54 162.5Z" fill="#ff7a9a" />
            <path
              d="M110 157 l3.3333333333333335 6 l3.3333333333333335 -6 l3.3333333333333335 6 l3.3333333333333335 -6 l3.3333333333333335 6 l3.3333333333333335 -6 V156 H110Z"
              fill="#fff"
              stroke="#d8e2ea"
              stroke-width="1.2"
              stroke-linejoin="round"
            />
            <path d="M126 166 q6 14 12 0" fill="#ff7a9a" stroke="#c94a66" stroke-width="2" />
            <ellipse cx="86" cy="204" rx="15" ry="8" fill={u('stone')} stroke="#4f5868" stroke-width="4" />
            <ellipse cx="154" cy="204" rx="15" ry="8" fill={u('stone')} stroke="#4f5868" stroke-width="4" />
            <path d="M87 104 Q100 94 113 102" stroke="#4f5868" stroke-width="5" stroke-linecap="round" fill="none" />
            <path d="M127 102 Q140 94 153 104" stroke="#4f5868" stroke-width="5" stroke-linecap="round" fill="none" />
            <path
              transform="translate(28 50) scale(0.8)"
              d="M0 -10 L2.6 -2.6 L10 0 L2.6 2.6 L0 10 L-2.6 2.6 L-10 0 L-2.6 -2.6Z"
              fill="#fff6b0"
              stroke="#ffb300"
              stroke-width="1.5"
              stroke-linejoin="round"
            />
            <path
              transform="translate(214 186) scale(0.7)"
              d="M0 -10 L2.6 -2.6 L10 0 L2.6 2.6 L0 10 L-2.6 2.6 L-10 0 L-2.6 -2.6Z"
              fill="#fff6b0"
              stroke="#ffb300"
              stroke-width="1.5"
              stroke-linejoin="round"
            />
            <path
              transform="translate(120 186) scale(1)"
              d="M0 -8 L7 -2 L4 8 L-4 8 L-7 -2Z"
              fill="#c7f0ff"
              stroke="#3a8fb5"
              stroke-width="2"
              stroke-linejoin="round"
            />
            <path transform="translate(120 186) scale(1)" d="M-3 -3 L0 -6" stroke="#fff" stroke-width="2" stroke-linecap="round" />
          </g>
        </>
      )}
    </g>
  );
}

/** Snorkle → Snoozle → Deepsnorkel */
function SnorkleArt({ form }: { form: Form }) {
  const { d, u } = useIds('snorkle');
  return (
    <g transform="scale(0.5)">
      <defs>
        <radialGradient id={d('iris')} cx=".45" cy=".35" r=".75">
          <stop offset="0" stop-color="#ff8fb3" />
          <stop offset="1" stop-color="#5a1030" />
        </radialGradient>
        <linearGradient id={d('gold')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#fff2a6" />
          <stop offset="1" stop-color="#f2a900" />
        </linearGradient>
        <radialGradient id={d('aura')} cx=".5" cy=".5" r=".5">
          <stop offset=".55" stop-color="#fff3b0" stop-opacity=".9" />
          <stop offset="1" stop-color="#fff3b0" stop-opacity="0" />
        </radialGradient>
        <radialGradient id={d('sea')} cx=".38" cy=".3" r=".85">
          <stop offset="0" stop-color="#ffe1f0" />
          <stop offset=".6" stop-color="#ff9fcb" />
          <stop offset="1" stop-color="#e0609a" />
        </radialGradient>
        <linearGradient id={d('fin2')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#fff0a6" />
          <stop offset="1" stop-color="#ffb347" />
        </linearGradient>
        <radialGradient id={d('sea3')} cx=".38" cy=".3" r=".85">
          <stop offset="0" stop-color="#e6e1ff" />
          <stop offset=".6" stop-color="#9f8fff" />
          <stop offset="1" stop-color="#5a4ad6" />
        </radialGradient>
      </defs>
      {form === 1 && (
        <>
          <ellipse cx="120" cy="214" rx="44" ry="10" fill="#0b3a4d" opacity=".15" />
          <g transform="translate(120 214) scale(0.8) translate(-120 -214)">
            <path
              d="M142 120 Q186 122 176 172 Q166 210 134 204 Q112 198 118 180 Q124 166 138 174 Q146 180 142 188"
              fill="none"
              stroke="#a8336a"
              stroke-width="30"
              stroke-linecap="round"
            />
            <path
              d="M142 120 Q186 122 176 172 Q166 210 134 204 Q112 198 118 180 Q124 166 138 174 Q146 180 142 188"
              fill="none"
              stroke={u('sea')}
              stroke-width="20"
              stroke-linecap="round"
            />
            <path
              d="M150 70 Q176 60 182 84 Q170 92 160 90 M152 98 Q182 100 180 122 Q168 126 156 118"
              fill={u('fin2')}
              stroke="#d1801a"
              stroke-width="4"
              stroke-linejoin="round"
            />
            <path
              d="M96 60 Q150 40 160 96 Q166 140 136 158 Q104 170 96 132 Q90 108 104 92 Q86 84 96 60Z"
              fill={u('sea')}
              stroke="#a8336a"
              stroke-width="5"
              stroke-linejoin="round"
            />
            <path
              d="M116 120 q12 -6 24 0 M112 136 q12 -6 24 0 M114 152 q10 -5 20 0"
              stroke="#ffd1e6"
              stroke-width="4"
              fill="none"
              stroke-linecap="round"
            />
            <path d="M100 74 L52 82 Q44 84 46 92 L100 96" fill={u('sea')} stroke="#a8336a" stroke-width="5" stroke-linejoin="round" />
            <path d="M56 82 V44 Q56 34 66 34 H72" fill="none" stroke="#ffd34d" stroke-width="9" stroke-linecap="round" />
            <path d="M56 82 V44 Q56 34 66 34 H72" fill="none" stroke="#e0a800" stroke-width="3" stroke-linecap="round" opacity=".6" />
            <rect x="70" y="27" width="12" height="14" rx="4" fill="#ff7a59" stroke="#c4472f" stroke-width="3" />
            <circle cx="88" cy="22" r="5" fill="#dff8ff" opacity=".85" stroke="#fff" stroke-width="2" />
            <circle cx="86.25" cy="20.25" r="1.25" fill="#fff" />
            <path d="M105 78 Q116 86.8 127 78" fill="none" stroke="#a8336a" stroke-width="5" stroke-linecap="round" />
            <path d="M107 81 l-4 4 M116 87 v5 M125 81 l4 4" stroke="#a8336a" stroke-width="2.5" stroke-linecap="round" />
            <ellipse cx="124" cy="100" rx="9" ry="5.5" fill="#ff8fb3" opacity=".7" />
            <path
              d="M98 52 Q104 38 116 46 Q118 32 130 42 Q136 30 144 44"
              fill={u('fin2')}
              stroke="#d1801a"
              stroke-width="4"
              stroke-linejoin="round"
            />
            <text x="150" y="44" font-family="sans-serif" font-weight="800" font-size="18" fill="#a8336a">
              z
            </text>
          </g>
        </>
      )}
      {form === 2 && (
        <>
          <ellipse cx="120" cy="214" rx="56" ry="10" fill="#0b3a4d" opacity=".15" />
          <g transform="translate(120 214) scale(0.92) translate(-120 -214)">
            <path
              d="M142 120 Q186 122 176 172 Q166 210 134 204 Q112 198 118 180 Q124 166 138 174 Q146 180 142 188"
              fill="none"
              stroke="#a8336a"
              stroke-width="30"
              stroke-linecap="round"
            />
            <path
              d="M142 120 Q186 122 176 172 Q166 210 134 204 Q112 198 118 180 Q124 166 138 174 Q146 180 142 188"
              fill="none"
              stroke={u('sea')}
              stroke-width="20"
              stroke-linecap="round"
            />
            <path
              d="M150 70 Q176 60 182 84 Q170 92 160 90 M152 98 Q182 100 180 122 Q168 126 156 118"
              fill={u('fin2')}
              stroke="#d1801a"
              stroke-width="4"
              stroke-linejoin="round"
            />
            <path
              d="M96 60 Q150 40 160 96 Q166 140 136 158 Q104 170 96 132 Q90 108 104 92 Q86 84 96 60Z"
              fill={u('sea')}
              stroke="#a8336a"
              stroke-width="5"
              stroke-linejoin="round"
            />
            <path
              d="M116 120 q12 -6 24 0 M112 136 q12 -6 24 0 M114 152 q10 -5 20 0"
              stroke="#ffd1e6"
              stroke-width="4"
              fill="none"
              stroke-linecap="round"
            />
            <path d="M100 74 L52 82 Q44 84 46 92 L100 96" fill={u('sea')} stroke="#a8336a" stroke-width="5" stroke-linejoin="round" />
            <path d="M56 82 V44 Q56 34 66 34 H72" fill="none" stroke="#ffd34d" stroke-width="9" stroke-linecap="round" />
            <path d="M56 82 V44 Q56 34 66 34 H72" fill="none" stroke="#e0a800" stroke-width="3" stroke-linecap="round" opacity=".6" />
            <rect x="70" y="27" width="12" height="14" rx="4" fill="#ff7a59" stroke="#c4472f" stroke-width="3" />
            <circle cx="88" cy="22" r="7" fill="#dff8ff" opacity=".85" stroke="#fff" stroke-width="2" />
            <circle cx="85.55" cy="19.55" r="1.75" fill="#fff" />
            <circle cx="100" cy="6" r="5" fill="#dff8ff" opacity=".85" stroke="#fff" stroke-width="2" />
            <circle cx="98.25" cy="4.25" r="1.25" fill="#fff" />
            <path d="M105 78 Q116 86.8 127 78" fill="none" stroke="#a8336a" stroke-width="5" stroke-linecap="round" />
            <path d="M107 81 l-4 4 M116 87 v5 M125 81 l4 4" stroke="#a8336a" stroke-width="2.5" stroke-linecap="round" />
            <ellipse cx="124" cy="100" rx="9" ry="5.5" fill="#ff8fb3" opacity=".7" />
            <path
              d="M98 52 Q104 38 116 46 Q118 32 130 42 Q136 30 144 44"
              fill={u('fin2')}
              stroke="#d1801a"
              stroke-width="4"
              stroke-linejoin="round"
            />
            <text x="150" y="44" font-family="sans-serif" font-weight="800" font-size="18" fill="#a8336a">
              z
            </text>
            <text x="166" y="28" font-family="sans-serif" font-weight="800" font-size="14" fill="#a8336a">
              z
            </text>
          </g>
        </>
      )}
      {form === 3 && (
        <>
          <circle cx="120" cy="120" r="118" fill={u('aura')} />
          <ellipse cx="120" cy="214" rx="56" ry="10" fill="#0b3a4d" opacity=".15" />
          <g transform="translate(120 214) scale(1) translate(-120 -214)">
            <path
              d="M142 120 Q186 122 176 172 Q166 210 134 204 Q112 198 118 180 Q124 166 138 174 Q146 180 142 188"
              fill="none"
              stroke="#3a2a9a"
              stroke-width="30"
              stroke-linecap="round"
            />
            <path
              d="M142 120 Q186 122 176 172 Q166 210 134 204 Q112 198 118 180 Q124 166 138 174 Q146 180 142 188"
              fill="none"
              stroke={u('sea3')}
              stroke-width="20"
              stroke-linecap="round"
            />
            <path
              d="M150 70 Q176 60 182 84 Q170 92 160 90 M152 98 Q182 100 180 122 Q168 126 156 118"
              fill={u('fin2')}
              stroke="#d1801a"
              stroke-width="4"
              stroke-linejoin="round"
            />
            <path
              d="M96 60 Q150 40 160 96 Q166 140 136 158 Q104 170 96 132 Q90 108 104 92 Q86 84 96 60Z"
              fill={u('sea3')}
              stroke="#3a2a9a"
              stroke-width="5"
              stroke-linejoin="round"
            />
            <path
              d="M116 120 q12 -6 24 0 M112 136 q12 -6 24 0 M114 152 q10 -5 20 0"
              stroke="#ffd1e6"
              stroke-width="4"
              fill="none"
              stroke-linecap="round"
            />
            <path d="M100 74 L52 82 Q44 84 46 92 L100 96" fill={u('sea3')} stroke="#3a2a9a" stroke-width="5" stroke-linejoin="round" />
            <path d="M56 82 V44 Q56 34 66 34 H72" fill="none" stroke="#ffd34d" stroke-width="9" stroke-linecap="round" />
            <path d="M56 82 V44 Q56 34 66 34 H72" fill="none" stroke="#e0a800" stroke-width="3" stroke-linecap="round" opacity=".6" />
            <rect x="70" y="27" width="12" height="14" rx="4" fill="#ff7a59" stroke="#c4472f" stroke-width="3" />
            <circle cx="88" cy="22" r="7" fill="#dff8ff" opacity=".85" stroke="#fff" stroke-width="2" />
            <circle cx="85.55" cy="19.55" r="1.75" fill="#fff" />
            <circle cx="100" cy="6" r="5" fill="#dff8ff" opacity=".85" stroke="#fff" stroke-width="2" />
            <circle cx="98.25" cy="4.25" r="1.25" fill="#fff" />
            <ellipse cx="116" cy="78" rx="14" ry="16" fill="#fff" />
            <ellipse cx="116" cy="78" rx="11" ry="13" fill={u('iris')} />
            <ellipse cx="116" cy="82.55" rx="6.6" ry="3.9" fill="#9fd0ff" opacity=".5" />
            <circle cx="112.48" cy="73.06" r="4.18" fill="#fff" />
            <circle cx="120.4" cy="81.9" r="1.76" fill="#fff" />
            <ellipse cx="124" cy="100" rx="9" ry="5.5" fill="#ff8fb3" opacity=".7" />
            <path
              d="M98 52 Q104 38 116 46 Q118 32 130 42 Q136 30 144 44"
              fill={u('fin2')}
              stroke="#d1801a"
              stroke-width="4"
              stroke-linejoin="round"
            />
            <path
              d="M98 50 L104 26 L114 42 L124 20 L132 42 L142 28 L144 50Z"
              fill={u('gold')}
              stroke="#c98a00"
              stroke-width="3"
              stroke-linejoin="round"
            />
            <path
              transform="translate(30 150) scale(0.8)"
              d="M0 -10 L2.6 -2.6 L10 0 L2.6 2.6 L0 10 L-2.6 2.6 L-10 0 L-2.6 -2.6Z"
              fill="#fff6b0"
              stroke="#ffb300"
              stroke-width="1.5"
              stroke-linejoin="round"
            />
            <path
              transform="translate(206 52) scale(0.7)"
              d="M0 -10 L2.6 -2.6 L10 0 L2.6 2.6 L0 10 L-2.6 2.6 L-10 0 L-2.6 -2.6Z"
              fill="#fff6b0"
              stroke="#ffb300"
              stroke-width="1.5"
              stroke-linejoin="round"
            />
            <path
              transform="translate(124 34) scale(0.7)"
              d="M0 -8 L7 -2 L4 8 L-4 8 L-7 -2Z"
              fill="#bff0ff"
              stroke="#3a7bd5"
              stroke-width="2"
              stroke-linejoin="round"
            />
            <path transform="translate(124 34) scale(0.7)" d="M-3 -3 L0 -6" stroke="#fff" stroke-width="2" stroke-linecap="round" />
          </g>
        </>
      )}
    </g>
  );
}

/** Glimmerbug → Glintbeetle → Lumiscarab */
function GlimmerbugArt({ form }: { form: Form }) {
  const { d, u } = useIds('glimmerbug');
  return (
    <g transform="scale(0.5)">
      <defs>
        <radialGradient id={d('iris')} cx=".45" cy=".35" r=".75">
          <stop offset="0" stop-color="#7fe07a" />
          <stop offset="1" stop-color="#14401a" />
        </radialGradient>
        <linearGradient id={d('gold')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#fff2a6" />
          <stop offset="1" stop-color="#f2a900" />
        </linearGradient>
        <radialGradient id={d('aura')} cx=".5" cy=".5" r=".5">
          <stop offset=".55" stop-color="#fff3b0" stop-opacity=".9" />
          <stop offset="1" stop-color="#fff3b0" stop-opacity="0" />
        </radialGradient>
        <radialGradient id={d('shell')} cx=".38" cy=".3" r=".85">
          <stop offset="0" stop-color="#9fe8ff" />
          <stop offset=".6" stop-color="#3a8fe0" />
          <stop offset="1" stop-color="#1f4fa8" />
        </radialGradient>
        <radialGradient id={d('shell3')} cx=".38" cy=".3" r=".85">
          <stop offset="0" stop-color="#ffe6a6" />
          <stop offset=".6" stop-color="#f2a900" />
          <stop offset="1" stop-color="#b86a00" />
        </radialGradient>
        <radialGradient id={d('lamp')} cx=".5" cy=".5" r=".5">
          <stop offset="0" stop-color="#fffbd0" />
          <stop offset=".6" stop-color="#d6ff6a" />
          <stop offset="1" stop-color="#d6ff6a" stop-opacity="0" />
        </radialGradient>
        <radialGradient id={d('head')} cx=".38" cy=".3" r=".85">
          <stop offset="0" stop-color="#5a6a8a" />
          <stop offset=".6" stop-color="#2f3a55" />
          <stop offset="1" stop-color="#1a2238" />
        </radialGradient>
      </defs>
      {form === 1 && (
        <>
          <ellipse cx="120" cy="214" rx="56" ry="10" fill="#0b3a4d" opacity=".15" />
          <g transform="translate(120 214) scale(0.8) translate(-120 -214)">
            <circle cx="120" cy="188" r="26" fill={u('lamp')} />
            <path
              d="M66 150 l-22 12 M66 172 l-22 18 M174 150 l22 12 M174 172 l22 18"
              stroke="#1a2238"
              stroke-width="6"
              stroke-linecap="round"
            />
            <path
              d="M120 76 Q192 80 188 150 Q182 196 120 198 Q58 196 52 150 Q48 80 120 76Z"
              fill={u('shell')}
              stroke="#173a7a"
              stroke-width="6"
            />
            <path d="M120 84 V196" stroke="#173a7a" stroke-width="4" />
            <circle cx="88" cy="130" r="7" fill="#fff" opacity=".85" />
            <circle cx="152" cy="146" r="6" fill="#fff" opacity=".85" />
            <ellipse cx="80" cy="108" rx="16" ry="8" fill="#fff" opacity=".7" transform="rotate(-35 80 108)" />
            <path d="M92 50 Q76 22 64 20 M148 50 Q164 22 176 20" stroke="#1a2238" stroke-width="4" fill="none" stroke-linecap="round" />
            <circle cx="64" cy="20" r="7" fill="#d6ff6a" stroke="#7a9a1a" stroke-width="3" />
            <circle cx="176" cy="20" r="7" fill="#d6ff6a" stroke="#7a9a1a" stroke-width="3" />
            <ellipse cx="120" cy="80" rx="52" ry="40" fill={u('head')} stroke="#11182a" stroke-width="5" />
            <ellipse cx="98" cy="58" rx="12" ry="6" fill="#fff" opacity=".7" transform="rotate(-35 98 58)" />
            <ellipse cx="102" cy="80" rx="15" ry="17" fill="#fff" />
            <ellipse cx="102" cy="80" rx="12" ry="14" fill={u('iris')} />
            <ellipse cx="102" cy="84.9" rx="7.199999999999999" ry="4.2" fill="#9fd0ff" opacity=".5" />
            <circle cx="98.16" cy="74.68" r="4.5600000000000005" fill="#fff" />
            <circle cx="106.8" cy="84.2" r="1.92" fill="#fff" />
            <ellipse cx="138" cy="80" rx="15" ry="17" fill="#fff" />
            <ellipse cx="138" cy="80" rx="12" ry="14" fill={u('iris')} />
            <ellipse cx="138" cy="84.9" rx="7.199999999999999" ry="4.2" fill="#9fd0ff" opacity=".5" />
            <circle cx="134.16" cy="74.68" r="4.5600000000000005" fill="#fff" />
            <circle cx="142.8" cy="84.2" r="1.92" fill="#fff" />
            <ellipse cx="80" cy="100" rx="10" ry="6" fill="#ff9fbf" opacity=".7" />
            <ellipse cx="160" cy="100" rx="10" ry="6" fill="#ff9fbf" opacity=".7" />
            <path d="M111 100 Q120 110.8 129 100 Z" fill="#3b1846" stroke="#11182a" stroke-width="3.5" stroke-linejoin="round" />
            <path d="M114.5 101 h5 v5 q0 2 -2 2 h-1 q-2 0 -2 -2Z M120.5 101 h5 v5 q0 2 -2 2 h-1 q-2 0 -2 -2Z" fill="#fff" />
          </g>
        </>
      )}
      {form === 2 && (
        <>
          <ellipse cx="120" cy="214" rx="74" ry="10" fill="#0b3a4d" opacity=".15" />
          <g transform="translate(120 214) scale(0.92) translate(-120 -214)">
            <circle cx="120" cy="188" r="36" fill={u('lamp')} />
            <path
              d="M66 150 l-22 12 M66 172 l-22 18 M174 150 l22 12 M174 172 l22 18"
              stroke="#1a2238"
              stroke-width="6"
              stroke-linecap="round"
            />
            <path
              d="M120 76 Q192 80 188 150 Q182 196 120 198 Q58 196 52 150 Q48 80 120 76Z"
              fill={u('shell')}
              stroke="#173a7a"
              stroke-width="6"
            />
            <path d="M120 84 V196" stroke="#173a7a" stroke-width="4" />
            <circle cx="88" cy="130" r="9" fill="#fff" opacity=".85" />
            <circle cx="152" cy="146" r="8" fill="#fff" opacity=".85" />
            <circle cx="96" cy="168" r="6" fill="#fff" opacity=".85" />
            <circle cx="148" cy="112" r="6" fill="#fff" opacity=".85" />
            <ellipse cx="80" cy="108" rx="16" ry="8" fill="#fff" opacity=".7" transform="rotate(-35 80 108)" />
            <path d="M92 50 Q76 22 64 20 M148 50 Q164 22 176 20" stroke="#1a2238" stroke-width="4" fill="none" stroke-linecap="round" />
            <circle cx="64" cy="20" r="7" fill="#d6ff6a" stroke="#7a9a1a" stroke-width="3" />
            <circle cx="176" cy="20" r="7" fill="#d6ff6a" stroke="#7a9a1a" stroke-width="3" />
            <ellipse cx="120" cy="80" rx="52" ry="40" fill={u('head')} stroke="#11182a" stroke-width="5" />
            <ellipse cx="98" cy="58" rx="12" ry="6" fill="#fff" opacity=".7" transform="rotate(-35 98 58)" />
            <ellipse cx="102" cy="80" rx="15" ry="17" fill="#fff" />
            <ellipse cx="102" cy="80" rx="12" ry="14" fill={u('iris')} />
            <ellipse cx="102" cy="84.9" rx="7.199999999999999" ry="4.2" fill="#9fd0ff" opacity=".5" />
            <circle cx="98.16" cy="74.68" r="4.5600000000000005" fill="#fff" />
            <circle cx="106.8" cy="84.2" r="1.92" fill="#fff" />
            <ellipse cx="138" cy="80" rx="15" ry="17" fill="#fff" />
            <ellipse cx="138" cy="80" rx="12" ry="14" fill={u('iris')} />
            <ellipse cx="138" cy="84.9" rx="7.199999999999999" ry="4.2" fill="#9fd0ff" opacity=".5" />
            <circle cx="134.16" cy="74.68" r="4.5600000000000005" fill="#fff" />
            <circle cx="142.8" cy="84.2" r="1.92" fill="#fff" />
            <ellipse cx="80" cy="100" rx="10" ry="6" fill="#ff9fbf" opacity=".7" />
            <ellipse cx="160" cy="100" rx="10" ry="6" fill="#ff9fbf" opacity=".7" />
            <path d="M107 100 Q120 118.2 133 100 Z" fill="#3b1846" stroke="#11182a" stroke-width="4" stroke-linejoin="round" />
            <path d="M114.54 106.5 Q120 103.9 125.46 106.5 Q120 109.75 114.54 106.5Z" fill="#ff7a9a" />
            <path
              d="M110 101 l3.3333333333333335 6 l3.3333333333333335 -6 l3.3333333333333335 6 l3.3333333333333335 -6 l3.3333333333333335 6 l3.3333333333333335 -6 V100 H110Z"
              fill="#fff"
              stroke="#d8e2ea"
              stroke-width="1.2"
              stroke-linejoin="round"
            />
            <path
              transform="translate(30 90) scale(0.6)"
              d="M0 -10 L2.6 -2.6 L10 0 L2.6 2.6 L0 10 L-2.6 2.6 L-10 0 L-2.6 -2.6Z"
              fill="#fff6b0"
              stroke="#ffb300"
              stroke-width="1.5"
              stroke-linejoin="round"
            />
            <path
              transform="translate(210 110) scale(0.6)"
              d="M0 -10 L2.6 -2.6 L10 0 L2.6 2.6 L0 10 L-2.6 2.6 L-10 0 L-2.6 -2.6Z"
              fill="#fff6b0"
              stroke="#ffb300"
              stroke-width="1.5"
              stroke-linejoin="round"
            />
          </g>
        </>
      )}
      {form === 3 && (
        <>
          <circle cx="120" cy="120" r="118" fill={u('aura')} />
          <ellipse cx="120" cy="214" rx="74" ry="10" fill="#0b3a4d" opacity=".15" />
          <g transform="translate(120 214) scale(1) translate(-120 -214)">
            <circle cx="120" cy="188" r="46" fill={u('lamp')} />
            <path
              d="M66 150 l-22 12 M66 172 l-22 18 M174 150 l22 12 M174 172 l22 18"
              stroke="#1a2238"
              stroke-width="6"
              stroke-linecap="round"
            />
            <path
              d="M120 76 Q192 80 188 150 Q182 196 120 198 Q58 196 52 150 Q48 80 120 76Z"
              fill={u('shell3')}
              stroke="#8a5200"
              stroke-width="6"
            />
            <path d="M120 84 V196" stroke="#8a5200" stroke-width="4" />
            <circle cx="88" cy="130" r="9" fill="#fff" opacity=".85" />
            <circle cx="152" cy="146" r="8" fill="#fff" opacity=".85" />
            <circle cx="96" cy="168" r="6" fill="#fff" opacity=".85" />
            <circle cx="148" cy="112" r="6" fill="#fff" opacity=".85" />
            <ellipse cx="80" cy="108" rx="16" ry="8" fill="#fff" opacity=".7" transform="rotate(-35 80 108)" />
            <path d="M92 50 Q76 22 64 20 M148 50 Q164 22 176 20" stroke="#1a2238" stroke-width="4" fill="none" stroke-linecap="round" />
            <circle cx="64" cy="20" r="7" fill="#d6ff6a" stroke="#7a9a1a" stroke-width="3" />
            <circle cx="176" cy="20" r="7" fill="#d6ff6a" stroke="#7a9a1a" stroke-width="3" />
            <ellipse cx="120" cy="80" rx="52" ry="40" fill={u('head')} stroke="#11182a" stroke-width="5" />
            <ellipse cx="98" cy="58" rx="12" ry="6" fill="#fff" opacity=".7" transform="rotate(-35 98 58)" />
            <ellipse cx="102" cy="80" rx="15" ry="17" fill="#fff" />
            <ellipse cx="102" cy="80" rx="12" ry="14" fill={u('iris')} />
            <ellipse cx="102" cy="84.9" rx="7.199999999999999" ry="4.2" fill="#9fd0ff" opacity=".5" />
            <circle cx="98.16" cy="74.68" r="4.5600000000000005" fill="#fff" />
            <circle cx="106.8" cy="84.2" r="1.92" fill="#fff" />
            <ellipse cx="138" cy="80" rx="15" ry="17" fill="#fff" />
            <ellipse cx="138" cy="80" rx="12" ry="14" fill={u('iris')} />
            <ellipse cx="138" cy="84.9" rx="7.199999999999999" ry="4.2" fill="#9fd0ff" opacity=".5" />
            <circle cx="134.16" cy="74.68" r="4.5600000000000005" fill="#fff" />
            <circle cx="142.8" cy="84.2" r="1.92" fill="#fff" />
            <ellipse cx="80" cy="100" rx="10" ry="6" fill="#ff9fbf" opacity=".7" />
            <ellipse cx="160" cy="100" rx="10" ry="6" fill="#ff9fbf" opacity=".7" />
            <path d="M107 100 Q120 118.2 133 100 Z" fill="#3b1846" stroke="#11182a" stroke-width="4" stroke-linejoin="round" />
            <path d="M114.54 106.5 Q120 103.9 125.46 106.5 Q120 109.75 114.54 106.5Z" fill="#ff7a9a" />
            <path
              d="M110 101 l3.3333333333333335 6 l3.3333333333333335 -6 l3.3333333333333335 6 l3.3333333333333335 -6 l3.3333333333333335 6 l3.3333333333333335 -6 V100 H110Z"
              fill="#fff"
              stroke="#d8e2ea"
              stroke-width="1.2"
              stroke-linejoin="round"
            />
            <path
              transform="translate(30 90) scale(0.6)"
              d="M0 -10 L2.6 -2.6 L10 0 L2.6 2.6 L0 10 L-2.6 2.6 L-10 0 L-2.6 -2.6Z"
              fill="#fff6b0"
              stroke="#ffb300"
              stroke-width="1.5"
              stroke-linejoin="round"
            />
            <path
              transform="translate(210 110) scale(0.6)"
              d="M0 -10 L2.6 -2.6 L10 0 L2.6 2.6 L0 10 L-2.6 2.6 L-10 0 L-2.6 -2.6Z"
              fill="#fff6b0"
              stroke="#ffb300"
              stroke-width="1.5"
              stroke-linejoin="round"
            />
            <path
              d="M96 42 L104 24 L114 38 L120 18 L126 38 L136 24 L144 42Z"
              fill={u('gold')}
              stroke="#c98a00"
              stroke-width="3"
              stroke-linejoin="round"
            />
            <path
              transform="translate(30 190) scale(0.7)"
              d="M0 -10 L2.6 -2.6 L10 0 L2.6 2.6 L0 10 L-2.6 2.6 L-10 0 L-2.6 -2.6Z"
              fill="#fff6b0"
              stroke="#ffb300"
              stroke-width="1.5"
              stroke-linejoin="round"
            />
          </g>
        </>
      )}
    </g>
  );
}

/** Wobblewhale → Foamspout → Tidalwobble */
function WobblewhaleArt({ form }: { form: Form }) {
  const { d, u } = useIds('wobblewhale');
  return (
    <g transform="scale(0.5)">
      <defs>
        <radialGradient id={d('iris')} cx=".45" cy=".35" r=".75">
          <stop offset="0" stop-color="#5fb8ff" />
          <stop offset="1" stop-color="#0a2a63" />
        </radialGradient>
        <linearGradient id={d('gold')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#fff2a6" />
          <stop offset="1" stop-color="#f2a900" />
        </linearGradient>
        <radialGradient id={d('aura')} cx=".5" cy=".5" r=".5">
          <stop offset=".55" stop-color="#fff3b0" stop-opacity=".9" />
          <stop offset="1" stop-color="#fff3b0" stop-opacity="0" />
        </radialGradient>
        <radialGradient id={d('whale')} cx=".38" cy=".3" r=".85">
          <stop offset="0" stop-color="#b9d8ff" />
          <stop offset=".6" stop-color="#6f9fe8" />
          <stop offset="1" stop-color="#3a62c0" />
        </radialGradient>
        <linearGradient id={d('whbelly')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#ffffff" />
          <stop offset="1" stop-color="#dfeaff" />
        </linearGradient>
        <radialGradient id={d('whale3')} cx=".38" cy=".3" r=".85">
          <stop offset="0" stop-color="#c9f0ff" />
          <stop offset=".6" stop-color="#4fb8e0" />
          <stop offset="1" stop-color="#1f6aa8" />
        </radialGradient>
      </defs>
      {form === 1 && (
        <>
          <ellipse cx="120" cy="214" rx="58" ry="10" fill="#0b3a4d" opacity=".15" />
          <g transform="translate(120 214) scale(0.8) translate(-120 -214)">
            <path
              d="M150 56 q-10 -12 -2 -18 q8 6 2 18 M150 56 q10 -14 20 -8 q-6 10 -20 8 M150 56 q-18 -6 -22 4 q12 6 22 -4"
              fill="#fff"
              stroke="#9fc8ff"
              stroke-width="3"
              stroke-linejoin="round"
            />
            <path d="M150 74 V60" stroke="#bfe0ff" stroke-width="6" stroke-linecap="round" />
            <circle cx="130" cy="33" r="6" fill="#dff8ff" opacity=".85" stroke="#fff" stroke-width="2" />
            <circle cx="127.9" cy="30.9" r="1.5" fill="#fff" />
            <circle cx="176" cy="39" r="5" fill="#dff8ff" opacity=".85" stroke="#fff" stroke-width="2" />
            <circle cx="174.25" cy="37.25" r="1.25" fill="#fff" />
            <path
              d="M48 132 Q18 96 12 110 Q22 132 12 154 Q22 168 48 140Z"
              fill={u('whale')}
              stroke="#22408a"
              stroke-width="5"
              stroke-linejoin="round"
            />
            <path
              d="M40 136 Q40 76 130 74 Q206 76 210 140 Q210 196 130 198 Q46 198 40 136Z"
              fill={u('whale')}
              stroke="#22408a"
              stroke-width="6"
            />
            <path d="M70 168 Q130 210 200 160 Q196 190 130 196 Q78 196 70 168Z" fill={u('whbelly')} />
            <path d="M96 178 v14 M116 182 v14 M136 182 v14 M156 178 v14" stroke="#c9d8f0" stroke-width="3" stroke-linecap="round" />
            <ellipse cx="92" cy="96" rx="22" ry="9" fill="#fff" opacity=".7" transform="rotate(-15 92 96)" />
            <path
              d="M110 160 Q92 178 104 186 Q118 182 120 164Z"
              fill={u('whale')}
              stroke="#22408a"
              stroke-width="4"
              stroke-linejoin="round"
            />
            <ellipse cx="150" cy="126" rx="15" ry="18" fill="#fff" />
            <ellipse cx="150" cy="126" rx="12" ry="15" fill={u('iris')} />
            <ellipse cx="150" cy="131.25" rx="7.199999999999999" ry="4.5" fill="#9fd0ff" opacity=".5" />
            <circle cx="146.16" cy="120.3" r="4.5600000000000005" fill="#fff" />
            <circle cx="154.8" cy="130.5" r="1.92" fill="#fff" />
            <ellipse cx="186" cy="126" rx="13" ry="16" fill="#fff" />
            <ellipse cx="186" cy="126" rx="10" ry="13" fill={u('iris')} />
            <ellipse cx="186" cy="130.55" rx="6" ry="3.9" fill="#9fd0ff" opacity=".5" />
            <circle cx="182.8" cy="121.06" r="3.8" fill="#fff" />
            <circle cx="190" cy="129.9" r="1.6" fill="#fff" />
            <ellipse cx="140" cy="150" rx="9" ry="5.5" fill="#ff9fbf" opacity=".7" />
            <ellipse cx="196" cy="150" rx="7" ry="5" fill="#ff9fbf" opacity=".7" />
            <path d="M161 152 Q170 162.8 179 152 Z" fill="#3b1846" stroke="#22408a" stroke-width="3.5" stroke-linejoin="round" />
            <path d="M164.5 153 h5 v5 q0 2 -2 2 h-1 q-2 0 -2 -2Z M170.5 153 h5 v5 q0 2 -2 2 h-1 q-2 0 -2 -2Z" fill="#fff" />
          </g>
        </>
      )}
      {form === 2 && (
        <>
          <ellipse cx="120" cy="214" rx="80" ry="10" fill="#0b3a4d" opacity=".15" />
          <g transform="translate(120 214) scale(0.92) translate(-120 -214)">
            <path
              d="M150 44 q-10 -12 -2 -18 q8 6 2 18 M150 44 q10 -14 20 -8 q-6 10 -20 8 M150 44 q-18 -6 -22 4 q12 6 22 -4"
              fill="#fff"
              stroke="#9fc8ff"
              stroke-width="3"
              stroke-linejoin="round"
            />
            <path d="M150 74 V48" stroke="#bfe0ff" stroke-width="6" stroke-linecap="round" />
            <circle cx="130" cy="27" r="6" fill="#dff8ff" opacity=".85" stroke="#fff" stroke-width="2" />
            <circle cx="127.9" cy="24.9" r="1.5" fill="#fff" />
            <circle cx="176" cy="33" r="5" fill="#dff8ff" opacity=".85" stroke="#fff" stroke-width="2" />
            <circle cx="174.25" cy="31.25" r="1.25" fill="#fff" />
            <path
              d="M48 132 Q18 96 12 110 Q22 132 12 154 Q22 168 48 140Z"
              fill={u('whale')}
              stroke="#22408a"
              stroke-width="5"
              stroke-linejoin="round"
            />
            <path
              d="M40 136 Q40 76 130 74 Q206 76 210 140 Q210 196 130 198 Q46 198 40 136Z"
              fill={u('whale')}
              stroke="#22408a"
              stroke-width="6"
            />
            <path d="M70 168 Q130 210 200 160 Q196 190 130 196 Q78 196 70 168Z" fill={u('whbelly')} />
            <path d="M96 178 v14 M116 182 v14 M136 182 v14 M156 178 v14" stroke="#c9d8f0" stroke-width="3" stroke-linecap="round" />
            <ellipse cx="92" cy="96" rx="22" ry="9" fill="#fff" opacity=".7" transform="rotate(-15 92 96)" />
            <path
              d="M110 160 Q92 178 104 186 Q118 182 120 164Z"
              fill={u('whale')}
              stroke="#22408a"
              stroke-width="4"
              stroke-linejoin="round"
            />
            <ellipse cx="150" cy="126" rx="15" ry="18" fill="#fff" />
            <ellipse cx="150" cy="126" rx="12" ry="15" fill={u('iris')} />
            <ellipse cx="150" cy="131.25" rx="7.199999999999999" ry="4.5" fill="#9fd0ff" opacity=".5" />
            <circle cx="146.16" cy="120.3" r="4.5600000000000005" fill="#fff" />
            <circle cx="154.8" cy="130.5" r="1.92" fill="#fff" />
            <ellipse cx="186" cy="126" rx="13" ry="16" fill="#fff" />
            <ellipse cx="186" cy="126" rx="10" ry="13" fill={u('iris')} />
            <ellipse cx="186" cy="130.55" rx="6" ry="3.9" fill="#9fd0ff" opacity=".5" />
            <circle cx="182.8" cy="121.06" r="3.8" fill="#fff" />
            <circle cx="190" cy="129.9" r="1.6" fill="#fff" />
            <ellipse cx="140" cy="150" rx="9" ry="5.5" fill="#ff9fbf" opacity=".7" />
            <ellipse cx="196" cy="150" rx="7" ry="5" fill="#ff9fbf" opacity=".7" />
            <path d="M158 152 Q170 168.8 182 152 Z" fill="#3b1846" stroke="#22408a" stroke-width="4" stroke-linejoin="round" />
            <path d="M164.96 158 Q170 155.6 175.04 158 Q170 161 164.96 158Z" fill="#ff7a9a" />
            <path
              d="M161 153 l3 6 l3 -6 l3 6 l3 -6 l3 6 l3 -6 V152 H161Z"
              fill="#fff"
              stroke="#d8e2ea"
              stroke-width="1.2"
              stroke-linejoin="round"
            />
          </g>
        </>
      )}
      {form === 3 && (
        <>
          <circle cx="120" cy="120" r="118" fill={u('aura')} />
          <ellipse cx="120" cy="214" rx="80" ry="10" fill="#0b3a4d" opacity=".15" />
          <g transform="translate(120 214) scale(1) translate(-120 -214)">
            <path
              d="M150 32 q-10 -12 -2 -18 q8 6 2 18 M150 32 q10 -14 20 -8 q-6 10 -20 8 M150 32 q-18 -6 -22 4 q12 6 22 -4"
              fill="#fff"
              stroke="#9fc8ff"
              stroke-width="3"
              stroke-linejoin="round"
            />
            <path d="M150 74 V36" stroke="#bfe0ff" stroke-width="6" stroke-linecap="round" />
            <circle cx="130" cy="21" r="6" fill="#dff8ff" opacity=".85" stroke="#fff" stroke-width="2" />
            <circle cx="127.9" cy="18.9" r="1.5" fill="#fff" />
            <circle cx="176" cy="27" r="5" fill="#dff8ff" opacity=".85" stroke="#fff" stroke-width="2" />
            <circle cx="174.25" cy="25.25" r="1.25" fill="#fff" />
            <path
              d="M48 132 Q18 96 12 110 Q22 132 12 154 Q22 168 48 140Z"
              fill={u('whale3')}
              stroke="#22408a"
              stroke-width="5"
              stroke-linejoin="round"
            />
            <path
              d="M40 136 Q40 76 130 74 Q206 76 210 140 Q210 196 130 198 Q46 198 40 136Z"
              fill={u('whale3')}
              stroke="#22408a"
              stroke-width="6"
            />
            <path d="M70 168 Q130 210 200 160 Q196 190 130 196 Q78 196 70 168Z" fill={u('whbelly')} />
            <path d="M96 178 v14 M116 182 v14 M136 182 v14 M156 178 v14" stroke="#c9d8f0" stroke-width="3" stroke-linecap="round" />
            <ellipse cx="92" cy="96" rx="22" ry="9" fill="#fff" opacity=".7" transform="rotate(-15 92 96)" />
            <path
              d="M110 160 Q92 178 104 186 Q118 182 120 164Z"
              fill={u('whale3')}
              stroke="#22408a"
              stroke-width="4"
              stroke-linejoin="round"
            />
            <ellipse cx="150" cy="126" rx="15" ry="18" fill="#fff" />
            <ellipse cx="150" cy="126" rx="12" ry="15" fill={u('iris')} />
            <ellipse cx="150" cy="131.25" rx="7.199999999999999" ry="4.5" fill="#9fd0ff" opacity=".5" />
            <circle cx="146.16" cy="120.3" r="4.5600000000000005" fill="#fff" />
            <circle cx="154.8" cy="130.5" r="1.92" fill="#fff" />
            <ellipse cx="186" cy="126" rx="13" ry="16" fill="#fff" />
            <ellipse cx="186" cy="126" rx="10" ry="13" fill={u('iris')} />
            <ellipse cx="186" cy="130.55" rx="6" ry="3.9" fill="#9fd0ff" opacity=".5" />
            <circle cx="182.8" cy="121.06" r="3.8" fill="#fff" />
            <circle cx="190" cy="129.9" r="1.6" fill="#fff" />
            <ellipse cx="140" cy="150" rx="9" ry="5.5" fill="#ff9fbf" opacity=".7" />
            <ellipse cx="196" cy="150" rx="7" ry="5" fill="#ff9fbf" opacity=".7" />
            <path d="M158 152 Q170 168.8 182 152 Z" fill="#3b1846" stroke="#22408a" stroke-width="4" stroke-linejoin="round" />
            <path d="M164.96 158 Q170 155.6 175.04 158 Q170 161 164.96 158Z" fill="#ff7a9a" />
            <path
              d="M161 153 l3 6 l3 -6 l3 6 l3 -6 l3 6 l3 -6 V152 H161Z"
              fill="#fff"
              stroke="#d8e2ea"
              stroke-width="1.2"
              stroke-linejoin="round"
            />
            <path d="M137 106 Q150 96 163 104" stroke="#22408a" stroke-width="5" stroke-linecap="round" fill="none" />
            <path d="M173 104 Q186 96 199 106" stroke="#22408a" stroke-width="5" stroke-linecap="round" fill="none" />
            <path
              d="M118 76 L124 58 L132 72 L140 54 L148 72 L156 60 L160 78Z"
              fill={u('gold')}
              stroke="#c98a00"
              stroke-width="3"
              stroke-linejoin="round"
            />
            <path
              transform="translate(30 60) scale(0.8)"
              d="M0 -10 L2.6 -2.6 L10 0 L2.6 2.6 L0 10 L-2.6 2.6 L-10 0 L-2.6 -2.6Z"
              fill="#fff6b0"
              stroke="#ffb300"
              stroke-width="1.5"
              stroke-linejoin="round"
            />
            <path
              transform="translate(220 200) scale(0.7)"
              d="M0 -10 L2.6 -2.6 L10 0 L2.6 2.6 L0 10 L-2.6 2.6 L-10 0 L-2.6 -2.6Z"
              fill="#fff6b0"
              stroke="#ffb300"
              stroke-width="1.5"
              stroke-linejoin="round"
            />
          </g>
        </>
      )}
    </g>
  );
}

/** Starnibble → Starmunch → Cosmonibble */
function StarnibbleArt({ form }: { form: Form }) {
  const { d, u } = useIds('starnibble');
  return (
    <g transform="scale(0.5)">
      <defs>
        <radialGradient id={d('iris')} cx=".45" cy=".35" r=".75">
          <stop offset="0" stop-color="#7f6bff" />
          <stop offset="1" stop-color="#1a0f5a" />
        </radialGradient>
        <linearGradient id={d('gold')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#fff2a6" />
          <stop offset="1" stop-color="#f2a900" />
        </linearGradient>
        <radialGradient id={d('aura')} cx=".5" cy=".5" r=".5">
          <stop offset=".55" stop-color="#fff3b0" stop-opacity=".9" />
          <stop offset="1" stop-color="#fff3b0" stop-opacity="0" />
        </radialGradient>
        <radialGradient id={d('starb')} cx=".38" cy=".3" r=".85">
          <stop offset="0" stop-color="#fff8cc" />
          <stop offset=".6" stop-color="#ffd84a" />
          <stop offset="1" stop-color="#f2a200" />
        </radialGradient>
        <radialGradient id={d('cosmos')} cx=".38" cy=".3" r=".85">
          <stop offset="0" stop-color="#d9c8ff" />
          <stop offset=".6" stop-color="#8a5aff" />
          <stop offset="1" stop-color="#3a1a9a" />
        </radialGradient>
      </defs>
      {form === 1 && (
        <>
          <ellipse cx="120" cy="214" rx="54" ry="10" fill="#0b3a4d" opacity=".15" />
          <g transform="translate(120 214) scale(0.8) translate(-120 -214)">
            <polygon
              points="120.0,30.0 147.0,88.8 211.3,96.3 163.7,140.2 176.4,203.7 120.0,172.0 63.6,203.7 76.3,140.2 28.7,96.3 93.0,88.8"
              fill={u('starb')}
              stroke="#c47a00"
              stroke-width="12"
              stroke-linejoin="round"
            />
            <polygon
              points="120.0,30.0 147.0,88.8 211.3,96.3 163.7,140.2 176.4,203.7 120.0,172.0 63.6,203.7 76.3,140.2 28.7,96.3 93.0,88.8"
              fill={u('starb')}
            />
            <ellipse cx="100" cy="80" rx="12" ry="6" fill="#fff" opacity=".7" transform="rotate(-40 100 80)" />
            <ellipse cx="102" cy="122" rx="15" ry="18" fill="#fff" />
            <ellipse cx="102" cy="122" rx="12" ry="15" fill={u('iris')} />
            <ellipse cx="102" cy="127.25" rx="7.199999999999999" ry="4.5" fill="#9fd0ff" opacity=".5" />
            <circle cx="98.16" cy="116.3" r="4.5600000000000005" fill="#fff" />
            <circle cx="106.8" cy="126.5" r="1.92" fill="#fff" />
            <ellipse cx="138" cy="122" rx="15" ry="18" fill="#fff" />
            <ellipse cx="138" cy="122" rx="12" ry="15" fill={u('iris')} />
            <ellipse cx="138" cy="127.25" rx="7.199999999999999" ry="4.5" fill="#9fd0ff" opacity=".5" />
            <circle cx="134.16" cy="116.3" r="4.5600000000000005" fill="#fff" />
            <circle cx="142.8" cy="126.5" r="1.92" fill="#fff" />
            <ellipse cx="82" cy="146" rx="10" ry="6" fill="#ff9fbf" opacity=".7" />
            <ellipse cx="158" cy="146" rx="10" ry="6" fill="#ff9fbf" opacity=".7" />
            <path d="M111 146 Q120 156.8 129 146 Z" fill="#3b1846" stroke="#c47a00" stroke-width="3.5" stroke-linejoin="round" />
            <path d="M114.5 147 h5 v5 q0 2 -2 2 h-1 q-2 0 -2 -2Z M120.5 147 h5 v5 q0 2 -2 2 h-1 q-2 0 -2 -2Z" fill="#fff" />
          </g>
        </>
      )}
      {form === 2 && (
        <>
          <ellipse cx="120" cy="214" rx="70" ry="10" fill="#0b3a4d" opacity=".15" />
          <g transform="translate(120 214) scale(0.92) translate(-120 -214)">
            <polygon
              points="120.0,30.0 147.0,88.8 211.3,96.3 163.7,140.2 176.4,203.7 120.0,172.0 63.6,203.7 76.3,140.2 28.7,96.3 93.0,88.8"
              fill={u('starb')}
              stroke="#c47a00"
              stroke-width="12"
              stroke-linejoin="round"
            />
            <polygon
              points="120.0,30.0 147.0,88.8 211.3,96.3 163.7,140.2 176.4,203.7 120.0,172.0 63.6,203.7 76.3,140.2 28.7,96.3 93.0,88.8"
              fill={u('starb')}
            />
            <ellipse cx="100" cy="80" rx="12" ry="6" fill="#fff" opacity=".7" transform="rotate(-40 100 80)" />
            <ellipse cx="102" cy="122" rx="15" ry="18" fill="#fff" />
            <ellipse cx="102" cy="122" rx="12" ry="15" fill={u('iris')} />
            <ellipse cx="102" cy="127.25" rx="7.199999999999999" ry="4.5" fill="#9fd0ff" opacity=".5" />
            <circle cx="98.16" cy="116.3" r="4.5600000000000005" fill="#fff" />
            <circle cx="106.8" cy="126.5" r="1.92" fill="#fff" />
            <ellipse cx="138" cy="122" rx="15" ry="18" fill="#fff" />
            <ellipse cx="138" cy="122" rx="12" ry="15" fill={u('iris')} />
            <ellipse cx="138" cy="127.25" rx="7.199999999999999" ry="4.5" fill="#9fd0ff" opacity=".5" />
            <circle cx="134.16" cy="116.3" r="4.5600000000000005" fill="#fff" />
            <circle cx="142.8" cy="126.5" r="1.92" fill="#fff" />
            <ellipse cx="82" cy="146" rx="10" ry="6" fill="#ff9fbf" opacity=".7" />
            <ellipse cx="158" cy="146" rx="10" ry="6" fill="#ff9fbf" opacity=".7" />
            <path d="M107 146 Q120 164.2 133 146 Z" fill="#3b1846" stroke="#c47a00" stroke-width="4" stroke-linejoin="round" />
            <path d="M114.54 152.5 Q120 149.9 125.46 152.5 Q120 155.75 114.54 152.5Z" fill="#ff7a9a" />
            <path
              d="M110 147 l3.3333333333333335 6 l3.3333333333333335 -6 l3.3333333333333335 6 l3.3333333333333335 -6 l3.3333333333333335 6 l3.3333333333333335 -6 V146 H110Z"
              fill="#fff"
              stroke="#d8e2ea"
              stroke-width="1.2"
              stroke-linejoin="round"
            />
            <g transform="translate(150 164)">
              <path
                transform="translate(0 0) scale(0.6)"
                d="M0 -10 L2.6 -2.6 L10 0 L2.6 2.6 L0 10 L-2.6 2.6 L-10 0 L-2.6 -2.6Z"
                fill="#fff"
                stroke="#ffb300"
                stroke-width="1.5"
                stroke-linejoin="round"
              />
            </g>
            <path
              transform="translate(30 40) scale(0.6)"
              d="M0 -10 L2.6 -2.6 L10 0 L2.6 2.6 L0 10 L-2.6 2.6 L-10 0 L-2.6 -2.6Z"
              fill="#fff6b0"
              stroke="#ffb300"
              stroke-width="1.5"
              stroke-linejoin="round"
            />
            <path
              transform="translate(210 50) scale(0.7)"
              d="M0 -10 L2.6 -2.6 L10 0 L2.6 2.6 L0 10 L-2.6 2.6 L-10 0 L-2.6 -2.6Z"
              fill="#fff6b0"
              stroke="#ffb300"
              stroke-width="1.5"
              stroke-linejoin="round"
            />
          </g>
        </>
      )}
      {form === 3 && (
        <>
          <circle cx="120" cy="120" r="118" fill={u('aura')} />
          <ellipse cx="120" cy="214" rx="70" ry="10" fill="#0b3a4d" opacity=".15" />
          <g transform="translate(120 214) scale(1) translate(-120 -214)">
            <ellipse
              cx="120"
              cy="130"
              rx="112"
              ry="28"
              fill="none"
              stroke={u('gold')}
              stroke-width="6"
              transform="rotate(-14 120 130)"
              opacity=".9"
            />
            <polygon
              points="120.0,30.0 147.0,88.8 211.3,96.3 163.7,140.2 176.4,203.7 120.0,172.0 63.6,203.7 76.3,140.2 28.7,96.3 93.0,88.8"
              fill={u('cosmos')}
              stroke="#2a1270"
              stroke-width="12"
              stroke-linejoin="round"
            />
            <polygon
              points="120.0,30.0 147.0,88.8 211.3,96.3 163.7,140.2 176.4,203.7 120.0,172.0 63.6,203.7 76.3,140.2 28.7,96.3 93.0,88.8"
              fill={u('cosmos')}
            />
            <circle cx="90" cy="160" r="3" fill="#fff" />
            <circle cx="160" cy="92" r="2.5" fill="#fff" />
            <circle cx="150" cy="170" r="2" fill="#fff" />
            <circle cx="70" cy="110" r="2" fill="#fff" />
            <ellipse cx="100" cy="80" rx="12" ry="6" fill="#fff" opacity=".7" transform="rotate(-40 100 80)" />
            <ellipse cx="102" cy="122" rx="15" ry="18" fill="#fff" />
            <ellipse cx="102" cy="122" rx="12" ry="15" fill={u('iris')} />
            <ellipse cx="102" cy="127.25" rx="7.199999999999999" ry="4.5" fill="#9fd0ff" opacity=".5" />
            <circle cx="98.16" cy="116.3" r="4.5600000000000005" fill="#fff" />
            <circle cx="106.8" cy="126.5" r="1.92" fill="#fff" />
            <ellipse cx="138" cy="122" rx="15" ry="18" fill="#fff" />
            <ellipse cx="138" cy="122" rx="12" ry="15" fill={u('iris')} />
            <ellipse cx="138" cy="127.25" rx="7.199999999999999" ry="4.5" fill="#9fd0ff" opacity=".5" />
            <circle cx="134.16" cy="116.3" r="4.5600000000000005" fill="#fff" />
            <circle cx="142.8" cy="126.5" r="1.92" fill="#fff" />
            <ellipse cx="82" cy="146" rx="10" ry="6" fill="#ff9fbf" opacity=".7" />
            <ellipse cx="158" cy="146" rx="10" ry="6" fill="#ff9fbf" opacity=".7" />
            <path d="M107 146 Q120 164.2 133 146 Z" fill="#3b1846" stroke="#2a1270" stroke-width="4" stroke-linejoin="round" />
            <path d="M114.54 152.5 Q120 149.9 125.46 152.5 Q120 155.75 114.54 152.5Z" fill="#ff7a9a" />
            <path
              d="M110 147 l3.3333333333333335 6 l3.3333333333333335 -6 l3.3333333333333335 6 l3.3333333333333335 -6 l3.3333333333333335 6 l3.3333333333333335 -6 V146 H110Z"
              fill="#fff"
              stroke="#d8e2ea"
              stroke-width="1.2"
              stroke-linejoin="round"
            />
            <g transform="translate(150 164)">
              <path
                transform="translate(0 0) scale(0.6)"
                d="M0 -10 L2.6 -2.6 L10 0 L2.6 2.6 L0 10 L-2.6 2.6 L-10 0 L-2.6 -2.6Z"
                fill="#fff"
                stroke="#ffb300"
                stroke-width="1.5"
                stroke-linejoin="round"
              />
            </g>
            <path
              transform="translate(30 40) scale(0.6)"
              d="M0 -10 L2.6 -2.6 L10 0 L2.6 2.6 L0 10 L-2.6 2.6 L-10 0 L-2.6 -2.6Z"
              fill="#fff6b0"
              stroke="#ffb300"
              stroke-width="1.5"
              stroke-linejoin="round"
            />
            <path
              transform="translate(210 50) scale(0.7)"
              d="M0 -10 L2.6 -2.6 L10 0 L2.6 2.6 L0 10 L-2.6 2.6 L-10 0 L-2.6 -2.6Z"
              fill="#fff6b0"
              stroke="#ffb300"
              stroke-width="1.5"
              stroke-linejoin="round"
            />
            <path d="M89 102 Q102 92 115 100" stroke="#2a1270" stroke-width="5" stroke-linecap="round" fill="none" />
            <path d="M125 100 Q138 92 151 102" stroke="#2a1270" stroke-width="5" stroke-linecap="round" fill="none" />
            <path
              transform="translate(24 190) scale(0.8)"
              d="M0 -10 L2.6 -2.6 L10 0 L2.6 2.6 L0 10 L-2.6 2.6 L-10 0 L-2.6 -2.6Z"
              fill="#fff6b0"
              stroke="#ffb300"
              stroke-width="1.5"
              stroke-linejoin="round"
            />
            <path
              transform="translate(216 196) scale(0.6)"
              d="M0 -10 L2.6 -2.6 L10 0 L2.6 2.6 L0 10 L-2.6 2.6 L-10 0 L-2.6 -2.6Z"
              fill="#fff6b0"
              stroke="#ffb300"
              stroke-width="1.5"
              stroke-linejoin="round"
            />
          </g>
        </>
      )}
    </g>
  );
}

/** Sparkle Snail → Shimmershell → Glittercrest */
function SparkleSnailArt({ form }: { form: Form }) {
  const { d, u } = useIds('sparklesnail');
  return (
    <g transform="scale(0.5)">
      <defs>
        <radialGradient id={d('iris')} cx=".45" cy=".35" r=".75">
          <stop offset="0" stop-color="#9b6bff" />
          <stop offset="1" stop-color="#2a1263" />
        </radialGradient>
        <linearGradient id={d('body')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#d6f7c2" />
          <stop offset="1" stop-color="#7fcf6a" />
        </linearGradient>
        <radialGradient id={d('shell')} cx=".35" cy=".3" r=".8">
          <stop offset="0" stop-color="#ffe7f1" />
          <stop offset=".55" stop-color="#ffb3d1" />
          <stop offset="1" stop-color="#e07aa8" />
        </radialGradient>
        <radialGradient id={d('shell3')} cx=".35" cy=".3" r=".8">
          <stop offset="0" stop-color="#f3e9ff" />
          <stop offset=".5" stop-color="#c7a6ff" />
          <stop offset="1" stop-color="#7b5ad6" />
        </radialGradient>
        <linearGradient id={d('gold')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#fff2a6" />
          <stop offset="1" stop-color="#f2a900" />
        </linearGradient>
        <radialGradient id={d('aura')} cx=".5" cy=".5" r=".5">
          <stop offset=".55" stop-color="#fff3b0" stop-opacity=".9" />
          <stop offset="1" stop-color="#fff3b0" stop-opacity="0" />
        </radialGradient>
      </defs>
      {form === 1 && (
        <>
          <ellipse cx="124" cy="210" rx="88" ry="9" fill="#0b3a4d" opacity=".15" />
          <path d="M184 86 Q178 64 170 56 M206 84 Q212 62 220 56" stroke="#3f8f3a" stroke-width="5" fill="none" stroke-linecap="round" />
          <circle cx="170" cy="54" r="7" fill="#ffd1e6" stroke="#e07aa8" stroke-width="3" />
          <circle cx="220" cy="54" r="7" fill="#ffd1e6" stroke="#e07aa8" stroke-width="3" />
          <path
            d="M30 196 Q24 170 70 168 L150 166 Q170 150 168 120 Q166 84 196 82 Q226 84 222 124 Q218 168 206 190 Q200 202 170 202 L50 204 Q32 204 30 196Z"
            fill={u('body')}
            stroke="#3f8f3a"
            stroke-width="5"
            stroke-linejoin="round"
          />
          <circle cx="96" cy="128" r="50" fill={u('shell')} stroke="#b8457c" stroke-width="5" />
          <path
            d="M100.0 132.0 L99.7 132.0 L99.4 131.8 L99.1 131.6 L98.9 131.3 L98.7 131.0 L98.7 130.6 L98.7 130.1 L98.8 129.7 L99.0 129.2 L99.3 128.8 L99.7 128.4 L100.2 128.1 L100.8 127.9 L101.5 127.7 L102.2 127.7 L103.0 127.7 L103.7 127.9 L104.5 128.3 L105.2 128.7 L105.9 129.4 L106.6 130.1 L107.1 131.0 L107.5 131.9 L107.7 133.0 L107.8 134.1 L107.8 135.3 L107.6 136.5 L107.1 137.7 L106.5 138.8 L105.7 139.9 L104.8 140.9 L103.6 141.7 L102.3 142.5 L100.9 143.0 L99.4 143.4 L97.8 143.5 L96.2 143.4 L94.5 143.1 L92.9 142.5 L91.3 141.7 L89.8 140.6 L88.5 139.3 L87.3 137.8 L86.3 136.1 L85.6 134.3 L85.1 132.3 L84.8 130.2 L84.9 128.1 L85.3 126.0 L85.9 123.9 L86.9 121.8 L88.2 119.9 L89.7 118.2 L91.5 116.6 L93.6 115.3 L95.8 114.3 L98.3 113.6 L100.8 113.2 L103.4 113.1 L106.0 113.5 L108.6 114.2 L111.2 115.2 L113.5 116.6 L115.7 118.4 L117.7 120.5 L119.4 122.9 L120.8 125.5 L121.8 128.3 L122.4 131.3 L122.6 134.4 L122.4 137.5 L121.8 140.6 L120.7 143.6 L119.2 146.5 L117.2 149.2 L114.9 151.7 L112.3 153.8 L109.3 155.6 L106.1 156.9 L102.7 157.9 L99.2 158.3 L95.6 158.3 L91.9 157.7 L88.4 156.7 L85.0 155.2 L81.7 153.2 L78.8 150.7 L76.2 147.8 L74.0 144.6 L72.2 141.0 L70.9 137.2 L70.1 133.3 L69.9 129.2 L70.3 125.0 L71.2 120.9 L72.7 117.0 L74.7 113.2 L77.2 109.7 L80.3 106.6 L83.8 103.9 L87.6 101.6 L91.8 99.9 L96.2 98.7 L100.7 98.2 L105.3 98.3 L110.0 99.0 L114.5 100.4 L118.8 102.4 L122.9 104.9 L126.6 108.1 L129.8 111.7 L132.6 115.8 L134.8 120.3 L136.4 125.1 L137.3 130.0 L137.6 135.2 L137.1 140.3 L135.9 145.4 L134.1 150.3 L131.6 154.9"
            fill="none"
            stroke="#c95a8d"
            stroke-width="6"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
          <ellipse cx="76" cy="100" rx="13" ry="8" fill="#fff" opacity=".75" transform="rotate(-35 76 100)" />
          <path
            transform="translate(118 104) scale(0.9)"
            d="M0 -10 L2.6 -2.6 L10 0 L2.6 2.6 L0 10 L-2.6 2.6 L-10 0 L-2.6 -2.6Z"
            fill="#fff6b0"
            stroke="#ffb300"
            stroke-width="1.5"
            stroke-linejoin="round"
          />

          <ellipse cx="184" cy="116" rx="14" ry="16" fill="#fff" />
          <ellipse cx="184" cy="116" rx="11" ry="13" fill={u('iris')} />
          <ellipse cx="184" cy="120.55" rx="6.6" ry="3.9" fill="#c7a6ff" opacity=".5" />
          <circle cx="180.48" cy="111.06" r="4.18" fill="#fff" />
          <circle cx="188.4" cy="119.9" r="1.76" fill="#fff" />
          <ellipse cx="212" cy="116" rx="12" ry="15" fill="#fff" />
          <ellipse cx="212" cy="116" rx="9" ry="12" fill={u('iris')} />
          <ellipse cx="212" cy="120.2" rx="5.3999999999999995" ry="3.5999999999999996" fill="#c7a6ff" opacity=".5" />
          <circle cx="209.12" cy="111.44" r="3.42" fill="#fff" />
          <circle cx="215.6" cy="119.6" r="1.44" fill="#fff" />
          <ellipse cx="180" cy="142" rx="8" ry="5" fill="#ff9fbf" opacity=".7" />
          <path d="M190 144 Q200 156 212 144" stroke="#2f6b2b" stroke-width="4" fill="none" stroke-linecap="round" />
          <path d="M196 147 h5 v5 h-5z M202 147 h5 v5 h-5z" fill="#fff" stroke="#cfd8cc" stroke-width="1" />
        </>
      )}
      {form === 2 && (
        <>
          <ellipse cx="124" cy="212" rx="96" ry="10" fill="#0b3a4d" opacity=".15" />
          <path d="M184 86 Q174 52 160 40 M206 84 Q216 50 230 40" stroke="#3f8f3a" stroke-width="5" fill="none" stroke-linecap="round" />
          <path
            transform="translate(158 38) scale(0.8)"
            d="M0 -10 L2.6 -2.6 L10 0 L2.6 2.6 L0 10 L-2.6 2.6 L-10 0 L-2.6 -2.6Z"
            fill="#fff6b0"
            stroke="#ffb300"
            stroke-width="1.5"
            stroke-linejoin="round"
          />
          <path
            transform="translate(232 38) scale(0.8)"
            d="M0 -10 L2.6 -2.6 L10 0 L2.6 2.6 L0 10 L-2.6 2.6 L-10 0 L-2.6 -2.6Z"
            fill="#fff6b0"
            stroke="#ffb300"
            stroke-width="1.5"
            stroke-linejoin="round"
          />
          <path
            d="M30 196 Q24 170 70 168 L150 166 Q170 150 168 120 Q166 84 196 82 Q226 84 222 124 Q218 168 206 190 Q200 202 170 202 L50 204 Q32 204 30 196Z"
            fill={u('body')}
            stroke="#3f8f3a"
            stroke-width="5"
            stroke-linejoin="round"
          />
          <circle cx="92" cy="118" r="62" fill={u('shell')} stroke="#b8457c" stroke-width="6" />
          <path
            d="M96.0 122.0 L95.6 121.9 L95.2 121.8 L94.9 121.5 L94.6 121.2 L94.4 120.7 L94.3 120.2 L94.4 119.7 L94.5 119.1 L94.8 118.6 L95.2 118.1 L95.7 117.6 L96.3 117.2 L97.0 116.9 L97.9 116.7 L98.7 116.6 L99.7 116.7 L100.6 117.0 L101.6 117.4 L102.5 118.0 L103.4 118.7 L104.1 119.6 L104.8 120.7 L105.3 121.9 L105.6 123.2 L105.7 124.6 L105.7 126.1 L105.4 127.5 L104.8 129.0 L104.1 130.4 L103.1 131.8 L101.9 133.0 L100.5 134.1 L98.9 135.0 L97.1 135.7 L95.3 136.1 L93.3 136.3 L91.2 136.1 L89.2 135.7 L87.2 135.0 L85.2 134.0 L83.4 132.7 L81.7 131.1 L80.2 129.2 L79.0 127.1 L78.1 124.8 L77.5 122.4 L77.2 119.8 L77.3 117.2 L77.7 114.5 L78.5 111.9 L79.8 109.4 L81.3 107.0 L83.3 104.9 L85.5 102.9 L88.1 101.3 L90.8 100.0 L93.8 99.1 L97.0 98.6 L100.2 98.6 L103.5 99.0 L106.7 99.9 L109.8 101.2 L112.8 103.0 L115.5 105.1 L118.0 107.7 L120.1 110.7 L121.8 113.9 L123.0 117.4 L123.8 121.1 L124.1 124.9 L123.8 128.8 L123.0 132.7 L121.6 136.4 L119.8 140.0 L117.4 143.4 L114.5 146.4 L111.2 149.0 L107.6 151.2 L103.6 152.9 L99.4 154.1 L95.0 154.6 L90.5 154.6 L86.0 153.9 L81.6 152.6 L77.3 150.7 L73.4 148.2 L69.7 145.2 L66.5 141.6 L63.7 137.6 L61.5 133.2 L59.9 128.5 L59.0 123.6 L58.7 118.5 L59.1 113.3 L60.3 108.3 L62.1 103.4 L64.6 98.7 L67.8 94.4 L71.5 90.5 L75.9 87.1 L80.6 84.3 L85.8 82.2 L91.2 80.8 L96.9 80.1 L102.6 80.2 L108.3 81.1 L114.0 82.8 L119.3 85.3 L124.4 88.4 L128.9 92.3 L133.0 96.9 L136.4 101.9 L139.2 107.5 L141.1 113.4 L142.3 119.6 L142.6 125.9 L142.0 132.3 L140.6 138.6 L138.3 144.7 L135.1 150.4"
            fill="none"
            stroke="#c95a8d"
            stroke-width="7"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
          <ellipse cx="66" cy="80" rx="16" ry="9" fill="#fff" opacity=".75" transform="rotate(-35 66 80)" />
          <path
            transform="translate(54 132) scale(1)"
            d="M0 -8 L7 -2 L4 8 L-4 8 L-7 -2Z"
            fill="#8fe3ff"
            stroke="#3a7bd5"
            stroke-width="2"
            stroke-linejoin="round"
          />
          <path transform="translate(54 132) scale(1)" d="M-3 -3 L0 -6" stroke="#fff" stroke-width="2" stroke-linecap="round" />
          <path
            transform="translate(118 84) scale(0.9)"
            d="M0 -8 L7 -2 L4 8 L-4 8 L-7 -2Z"
            fill="#ffe08a"
            stroke="#c98a00"
            stroke-width="2"
            stroke-linejoin="round"
          />
          <path transform="translate(118 84) scale(0.9)" d="M-3 -3 L0 -6" stroke="#fff" stroke-width="2" stroke-linecap="round" />
          <path
            transform="translate(126 152) scale(0.9)"
            d="M0 -8 L7 -2 L4 8 L-4 8 L-7 -2Z"
            fill="#b7ffcf"
            stroke="#2f9e66"
            stroke-width="2"
            stroke-linejoin="round"
          />
          <path transform="translate(126 152) scale(0.9)" d="M-3 -3 L0 -6" stroke="#fff" stroke-width="2" stroke-linecap="round" />
          <path
            transform="translate(84 168) scale(0.6)"
            d="M0 -10 L2.6 -2.6 L10 0 L2.6 2.6 L0 10 L-2.6 2.6 L-10 0 L-2.6 -2.6Z"
            fill="#fff"
            stroke="#ffb300"
            stroke-width="1.5"
            stroke-linejoin="round"
          />
          <path
            transform="translate(140 112) scale(0.5)"
            d="M0 -10 L2.6 -2.6 L10 0 L2.6 2.6 L0 10 L-2.6 2.6 L-10 0 L-2.6 -2.6Z"
            fill="#fff"
            stroke="#ffb300"
            stroke-width="1.5"
            stroke-linejoin="round"
          />

          <ellipse cx="186" cy="114" rx="15" ry="17" fill="#fff" />
          <ellipse cx="186" cy="114" rx="12" ry="14" fill={u('iris')} />
          <ellipse cx="186" cy="118.9" rx="7.199999999999999" ry="4.2" fill="#c7a6ff" opacity=".5" />
          <circle cx="182.16" cy="108.68" r="4.5600000000000005" fill="#fff" />
          <circle cx="190.8" cy="118.2" r="1.92" fill="#fff" />
          <ellipse cx="214" cy="114" rx="13" ry="16" fill="#fff" />
          <ellipse cx="214" cy="114" rx="10" ry="13" fill={u('iris')} />
          <ellipse cx="214" cy="118.55" rx="6" ry="3.9" fill="#c7a6ff" opacity=".5" />
          <circle cx="210.8" cy="109.06" r="3.8" fill="#fff" />
          <circle cx="218" cy="117.9" r="1.6" fill="#fff" />
          <ellipse cx="180" cy="142" rx="9" ry="5.5" fill="#ff9fbf" opacity=".7" />
          <path d="M186 142 Q200 162 216 142 Z" fill="#3b1846" stroke="#2f6b2b" stroke-width="3.5" stroke-linejoin="round" />
          <path d="M192 143 h20 l-2 5 -4 -3 -4 3 -4 -3 -4 3Z" fill="#fff" />
          <circle cx="24" cy="186" r="4" fill="#fff" stroke="#bfe6ff" stroke-width="2" />
          <circle cx="12" cy="194" r="3" fill="#fff" stroke="#bfe6ff" stroke-width="2" />
        </>
      )}
      {form === 3 && (
        <>
          <circle cx="120" cy="120" r="118" fill={u('aura')} />
          <ellipse cx="124" cy="214" rx="100" ry="10" fill="#0b3a4d" opacity=".15" />
          <path d="M184 86 Q170 46 152 34 M206 84 Q216 46 226 34" stroke="#3f8f3a" stroke-width="5" fill="none" stroke-linecap="round" />
          <circle cx="152" cy="32" r="8" fill={u('gold')} stroke="#c98a00" stroke-width="3" />
          <circle cx="226" cy="32" r="8" fill={u('gold')} stroke="#c98a00" stroke-width="3" />
          <path
            d="M30 196 Q24 170 70 168 L150 166 Q170 150 168 120 Q166 84 196 82 Q226 84 222 124 Q218 168 206 190 Q200 202 170 202 L50 204 Q32 204 30 196Z"
            fill={u('body')}
            stroke="#3f8f3a"
            stroke-width="5"
            stroke-linejoin="round"
          />
          <path
            d="M64 66 L80 22 L96 58 L110 12 L124 58 L138 30 L144 70Z"
            fill="#c7a6ff"
            stroke="#5a3db0"
            stroke-width="4"
            stroke-linejoin="round"
          />
          <path d="M80 28 L86 54 M110 18 L112 50" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".8" />
          <circle cx="92" cy="118" r="66" fill={u('shell3')} stroke="#5a3db0" stroke-width="6" />
          <circle cx="92" cy="118" r="66" fill="none" stroke={u('gold')} stroke-width="5" stroke-dasharray="10 8" opacity=".9" />
          <path
            d="M96.0 122.0 L95.6 121.9 L95.2 121.8 L94.8 121.5 L94.5 121.1 L94.3 120.7 L94.2 120.1 L94.3 119.6 L94.4 119.0 L94.7 118.4 L95.1 117.8 L95.7 117.3 L96.3 116.9 L97.1 116.5 L98.0 116.3 L98.9 116.3 L99.9 116.4 L100.9 116.6 L101.9 117.1 L102.9 117.7 L103.8 118.5 L104.7 119.5 L105.3 120.6 L105.9 121.9 L106.2 123.3 L106.4 124.8 L106.3 126.3 L106.0 127.9 L105.4 129.5 L104.6 131.0 L103.6 132.4 L102.3 133.7 L100.8 134.9 L99.1 135.8 L97.2 136.5 L95.2 137.0 L93.1 137.2 L90.9 137.0 L88.8 136.6 L86.6 135.8 L84.5 134.8 L82.6 133.4 L80.8 131.7 L79.2 129.7 L77.9 127.5 L76.9 125.0 L76.3 122.4 L76.0 119.7 L76.1 116.9 L76.5 114.1 L77.4 111.3 L78.7 108.6 L80.4 106.1 L82.4 103.7 L84.8 101.7 L87.5 100.0 L90.5 98.6 L93.7 97.7 L97.0 97.1 L100.5 97.1 L104.0 97.5 L107.4 98.4 L110.7 99.8 L113.9 101.7 L116.8 104.1 L119.4 106.8 L121.6 109.9 L123.4 113.4 L124.8 117.1 L125.6 121.1 L125.9 125.1 L125.6 129.3 L124.7 133.4 L123.3 137.4 L121.3 141.2 L118.8 144.8 L115.7 148.0 L112.2 150.8 L108.3 153.1 L104.1 154.9 L99.6 156.1 L94.9 156.7 L90.1 156.7 L85.4 156.0 L80.7 154.6 L76.1 152.6 L71.9 149.9 L68.0 146.7 L64.6 142.9 L61.6 138.6 L59.3 133.9 L57.6 128.9 L56.6 123.7 L56.3 118.2 L56.7 112.8 L58.0 107.4 L59.9 102.2 L62.6 97.2 L66.0 92.6 L70.0 88.4 L74.6 84.8 L79.6 81.9 L85.1 79.6 L90.9 78.1 L96.9 77.4 L103.0 77.5 L109.1 78.5 L115.1 80.3 L120.8 82.9 L126.2 86.3 L131.1 90.4 L135.4 95.2 L139.0 100.6 L141.9 106.5 L144.0 112.8 L145.3 119.4 L145.6 126.2 L145.0 132.9 L143.4 139.6 L141.0 146.1 L137.6 152.3"
            fill="none"
            stroke="#7b5ad6"
            stroke-width="7"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
          <ellipse cx="62" cy="80" rx="16" ry="9" fill="#fff" opacity=".75" transform="rotate(-35 62 80)" />
          <path
            transform="translate(52 134) scale(1.1)"
            d="M0 -8 L7 -2 L4 8 L-4 8 L-7 -2Z"
            fill="#ffb3d1"
            stroke="#b8457c"
            stroke-width="2"
            stroke-linejoin="round"
          />
          <path transform="translate(52 134) scale(1.1)" d="M-3 -3 L0 -6" stroke="#fff" stroke-width="2" stroke-linecap="round" />
          <path
            transform="translate(120 82) scale(1)"
            d="M0 -8 L7 -2 L4 8 L-4 8 L-7 -2Z"
            fill="#ffe08a"
            stroke="#c98a00"
            stroke-width="2"
            stroke-linejoin="round"
          />
          <path transform="translate(120 82) scale(1)" d="M-3 -3 L0 -6" stroke="#fff" stroke-width="2" stroke-linecap="round" />
          <path
            transform="translate(130 156) scale(1)"
            d="M0 -8 L7 -2 L4 8 L-4 8 L-7 -2Z"
            fill="#8fe3ff"
            stroke="#3a7bd5"
            stroke-width="2"
            stroke-linejoin="round"
          />
          <path transform="translate(130 156) scale(1)" d="M-3 -3 L0 -6" stroke="#fff" stroke-width="2" stroke-linecap="round" />
          <path
            transform="translate(80 170) scale(0.8)"
            d="M0 -8 L7 -2 L4 8 L-4 8 L-7 -2Z"
            fill="#b7ffcf"
            stroke="#2f9e66"
            stroke-width="2"
            stroke-linejoin="round"
          />
          <path transform="translate(80 170) scale(0.8)" d="M-3 -3 L0 -6" stroke="#fff" stroke-width="2" stroke-linecap="round" />
          <path
            transform="translate(100 120) scale(0.7)"
            d="M0 -10 L2.6 -2.6 L10 0 L2.6 2.6 L0 10 L-2.6 2.6 L-10 0 L-2.6 -2.6Z"
            fill="#fff"
            stroke="#ffb300"
            stroke-width="1.5"
            stroke-linejoin="round"
          />
          <path d="M174 96 Q188 88 200 96 M206 96 Q216 90 226 96" stroke="#2f6b2b" stroke-width="4" fill="none" stroke-linecap="round" />

          <ellipse cx="186" cy="114" rx="15" ry="17" fill="#fff" />
          <ellipse cx="186" cy="114" rx="12" ry="14" fill={u('iris')} />
          <ellipse cx="186" cy="118.9" rx="7.199999999999999" ry="4.2" fill="#c7a6ff" opacity=".5" />
          <circle cx="182.16" cy="108.68" r="4.5600000000000005" fill="#fff" />
          <circle cx="190.8" cy="118.2" r="1.92" fill="#fff" />
          <ellipse cx="214" cy="114" rx="13" ry="16" fill="#fff" />
          <ellipse cx="214" cy="114" rx="10" ry="13" fill={u('iris')} />
          <ellipse cx="214" cy="118.55" rx="6" ry="3.9" fill="#c7a6ff" opacity=".5" />
          <circle cx="210.8" cy="109.06" r="3.8" fill="#fff" />
          <circle cx="218" cy="117.9" r="1.6" fill="#fff" />
          <ellipse cx="180" cy="142" rx="9" ry="5.5" fill="#ff9fbf" opacity=".7" />
          <path d="M186 142 Q200 162 216 142 Z" fill="#3b1846" stroke="#2f6b2b" stroke-width="3.5" stroke-linejoin="round" />
          <path d="M192 143 h20 l-2 5 -4 -3 -4 3 -4 -3 -4 3Z" fill="#fff" />
          <path
            transform="translate(28 40) scale(0.9)"
            d="M0 -10 L2.6 -2.6 L10 0 L2.6 2.6 L0 10 L-2.6 2.6 L-10 0 L-2.6 -2.6Z"
            fill="#fff6b0"
            stroke="#ffb300"
            stroke-width="1.5"
            stroke-linejoin="round"
          />
          <path
            transform="translate(220 200) scale(0.7)"
            d="M0 -10 L2.6 -2.6 L10 0 L2.6 2.6 L0 10 L-2.6 2.6 L-10 0 L-2.6 -2.6Z"
            fill="#fff6b0"
            stroke="#ffb300"
            stroke-width="1.5"
            stroke-linejoin="round"
          />
          <path
            transform="translate(20 150) scale(0.6)"
            d="M0 -10 L2.6 -2.6 L10 0 L2.6 2.6 L0 10 L-2.6 2.6 L-10 0 L-2.6 -2.6Z"
            fill="#fff6b0"
            stroke="#ffb300"
            stroke-width="1.5"
            stroke-linejoin="round"
          />
        </>
      )}
    </g>
  );
}

/** Every friend drawn in the detailed style, by creature id. */
export const DETAILED_ART: Record<string, (form: Form) => ComponentChildren> = {
  bubblebop: (form) => <BubblebopArt form={form} />,
  'minty-moth': (form) => <MintyMothArt form={form} />,
  gleamfin: (form) => <GleamfinArt form={form} />,
  fuzzbeam: (form) => <FuzzbeamArt form={form} />,
  twirlfox: (form) => <TwirlfoxArt form={form} />,
  pebblepup: (form) => <PebblepupArt form={form} />,
  snorkle: (form) => <SnorkleArt form={form} />,
  glimmerbug: (form) => <GlimmerbugArt form={form} />,
  wobblewhale: (form) => <WobblewhaleArt form={form} />,
  starnibble: (form) => <StarnibbleArt form={form} />,
  'sparkle-snail': (form) => <SparkleSnailArt form={form} />,
};

