import type { ComponentChildren } from 'preact';
import { CREATURES, creatureName } from '../core/creatures';
import { ChompyArt } from './ChompyArt';
import type { AccessoryKind } from '../core/collectibles';
import { AccessoryIcon } from './Collectibles';

/**
 * Original creature art, drawn as simple SVG so it works offline and stays tiny.
 * Each creature is a function of its form (1 to 3). Later forms add cheeks, a
 * badge and a golden glow, so growing is easy to see.
 */

type Form = 1 | 2 | 3;
const INK = '#23407a';

function Eyes({ x1 = 46, x2 = 74, y = 58, r = 5 }: { x1?: number; x2?: number; y?: number; r?: number }) {
  return (
    <>
      <circle cx={x1} cy={y} r={r} fill={INK} />
      <circle cx={x2} cy={y} r={r} fill={INK} />
      <circle cx={x1 + 1.5} cy={y - 1.5} r={r / 3} fill="#fff" />
      <circle cx={x2 + 1.5} cy={y - 1.5} r={r / 3} fill="#fff" />
    </>
  );
}

function Smile({ x = 60, y = 70, w = 12 }: { x?: number; y?: number; w?: number }) {
  return <path d={`M${x - w} ${y} Q${x} ${y + w} ${x + w} ${y}`} fill="none" stroke={INK} stroke-width="3.5" stroke-linecap="round" />;
}

function Decor({ form }: { form: Form }) {
  return (
    <>
      {form >= 2 && (
        <>
          <circle cx="36" cy="68" r="5" fill="#ff9fb2" opacity="0.7" />
          <circle cx="84" cy="68" r="5" fill="#ff9fb2" opacity="0.7" />
          <path d="M96 20 l3 7 7 1 -5 5 1 8 -6 -4 -6 4 1 -8 -5 -5 7 -1z" fill="#ffd54a" stroke="#e0a800" stroke-width="1.5" />
        </>
      )}
      {form === 3 && (
        <>
          <path d="M42 16 l6 -9 6 7 6 -7 6 9 -6 4z" fill="#ffd54a" stroke="#e0a800" stroke-width="1.5" />
          <circle cx="20" cy="30" r="3" fill="#fff" stroke="#ffb300" />
          <circle cx="102" cy="90" r="3" fill="#fff" stroke="#ffb300" />
        </>
      )}
    </>
  );
}

const BODIES: Record<string, (form: Form) => ComponentChildren> = {
  // A snail whose shell glitters.
  'sparkle-snail': () => (
    <>
      <path d="M16 96 Q60 76 108 96 Q108 104 60 104 Q16 104 16 96z" fill="#b9e8a3" />
      <path d="M96 94 Q104 60 100 46" fill="none" stroke="#b9e8a3" stroke-width="7" stroke-linecap="round" />
      <circle cx="100" cy="44" r="6" fill="#b9e8a3" />
      <circle cx="101" cy="43" r="2.5" fill={INK} />
      <circle cx="52" cy="62" r="34" fill="#ffd9a8" />
      <path d="M52 62 m-4 0 a4 4 0 1 1 8 0 a12 12 0 1 1 -16 0 a20 20 0 1 1 28 0" fill="none" stroke="#e59b4d" stroke-width="4" stroke-linecap="round" />
      <path d="M38 36 l2 5 5 2 -5 2 -2 5 -2 -5 -5 -2 5 -2z" fill="#fff" />
      <circle cx="96" cy="94" r="2.5" fill={INK} opacity="0" />
    </>
  ),
  // A bouncy soap bubble.
  bubblebop: () => (
    <>
      <circle cx="60" cy="62" r="44" fill="#bfeaff" opacity="0.85" stroke="#7cc8ee" stroke-width="3" />
      <path d="M32 44 Q38 30 52 26" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" />
      <Eyes y={62} />
      <Smile y={76} />
    </>
  ),
  // A pale green moth with leaf-shaped wings.
  'minty-moth': () => (
    <>
      <path d="M60 60 Q10 20 14 78 Q30 100 60 70z" fill="#bff0d4" stroke="#6cc79a" stroke-width="2.5" />
      <path d="M60 60 Q110 20 106 78 Q90 100 60 70z" fill="#bff0d4" stroke="#6cc79a" stroke-width="2.5" />
      <ellipse cx="60" cy="68" rx="13" ry="28" fill="#e9fff2" />
      <path d="M54 40 Q48 24 40 22 M66 40 Q72 24 80 22" fill="none" stroke={INK} stroke-width="3" stroke-linecap="round" />
      <Eyes x1={55} x2={65} y={58} r={3.5} />
    </>
  ),
  // A little fish with a shiny silver fin.
  gleamfin: () => (
    <>
      <path d="M92 60 L116 38 L116 82z" fill="#c9d6e8" stroke="#8fa3c2" stroke-width="2" />
      <ellipse cx="54" cy="60" rx="42" ry="28" fill="#9bd3ff" />
      <path d="M42 34 Q54 14 70 34z" fill="#e6eefc" stroke="#8fa3c2" stroke-width="2" />
      <path d="M62 48 q6 12 0 24 M74 50 q6 10 0 20" fill="none" stroke="#6fb3e8" stroke-width="3" stroke-linecap="round" />
      <circle cx="30" cy="54" r="5" fill={INK} />
      <circle cx="31.5" cy="52.5" r="1.7" fill="#fff" />
      <path d="M20 68 Q28 74 36 68" fill="none" stroke={INK} stroke-width="3" stroke-linecap="round" />
    </>
  ),
  // A fluffy lamp that lights up at bedtime.
  fuzzbeam: () => (
    <>
      <circle cx="60" cy="52" r="46" fill="#fff3b0" opacity="0.55" />
      <path d="M34 28 Q60 6 86 28 L98 74 L22 74z" fill="#ffd54a" stroke="#e0a800" stroke-width="2.5" />
      <rect x="54" y="74" width="12" height="22" fill="#b9a6e8" />
      <ellipse cx="60" cy="100" rx="24" ry="8" fill="#9d89d8" />
      <Eyes y={52} />
      <Smile y={62} w={9} />
    </>
  ),
  // A fox with a spiral tail.
  twirlfox: () => (
    <>
      <path d="M88 96 Q122 96 112 66 Q102 46 90 62 Q84 72 96 74" fill="none" stroke="#ff9a3c" stroke-width="12" stroke-linecap="round" />
      <ellipse cx="56" cy="82" rx="30" ry="22" fill="#ff9a3c" />
      <path d="M28 40 L36 12 L54 34z M92 40 L84 12 L66 34z" fill="#ff9a3c" />
      <ellipse cx="60" cy="52" rx="32" ry="26" fill="#ff9a3c" />
      <path d="M36 58 Q60 92 84 58 Q60 70 36 58z" fill="#fff6ea" />
      <Eyes x1={47} x2={73} y={50} />
      <ellipse cx="60" cy="62" rx="4" ry="3" fill={INK} />
    </>
  ),
  // A smooth grey stone with puppy ears.
  pebblepup: () => (
    <>
      <ellipse cx="60" cy="68" rx="44" ry="34" fill="#b9c2cf" />
      <path d="M22 44 Q8 52 14 78 Q30 76 34 52z" fill="#8f9bad" />
      <path d="M98 44 Q112 52 106 78 Q90 76 86 52z" fill="#8f9bad" />
      <ellipse cx="48" cy="46" rx="14" ry="6" fill="#dfe5ee" opacity="0.7" />
      <Eyes y={64} />
      <ellipse cx="60" cy="74" rx="5" ry="4" fill={INK} />
      <path d="M56 80 Q60 88 64 80" fill="#ff8fa3" />
    </>
  ),
  // A sleepy seahorse with a snorkel for a nose.
  snorkle: () => (
    <>
      <path d="M66 100 Q96 96 88 70 Q80 54 66 58 Q60 78 70 90 Q74 98 64 102" fill="none" stroke="#7fd6c4" stroke-width="14" stroke-linecap="round" />
      <ellipse cx="56" cy="46" rx="22" ry="26" fill="#7fd6c4" />
      <path d="M36 46 L12 50 L12 58 L38 58z" fill="#7fd6c4" />
      <path d="M12 50 L6 28 L16 26" fill="none" stroke="#ff9a3c" stroke-width="5" stroke-linecap="round" />
      <path d="M60 22 Q70 8 80 14 Q74 24 66 26z" fill="#4fb8a2" />
      <path d="M46 44 q5 -4 10 0" fill="none" stroke={INK} stroke-width="3.5" stroke-linecap="round" />
      <path d="M62 44 q5 -4 10 0" fill="none" stroke={INK} stroke-width="3.5" stroke-linecap="round" />
    </>
  ),
  // A firefly beetle with a toothy smile.
  glimmerbug: () => (
    <>
      <circle cx="94" cy="86" r="16" fill="#fff3b0" opacity="0.7" />
      <circle cx="94" cy="86" r="9" fill="#ffd54a" />
      <ellipse cx="58" cy="72" rx="38" ry="28" fill="#7d6bd6" />
      <path d="M58 46 L58 98" stroke="#5a49b0" stroke-width="3" />
      <circle cx="44" cy="66" r="4" fill="#a898f0" />
      <circle cx="74" cy="78" r="4" fill="#a898f0" />
      <path d="M26 54 Q20 36 12 32 M42 48 Q40 30 32 24" fill="none" stroke={INK} stroke-width="3" stroke-linecap="round" />
      <circle cx="26" cy="62" r="11" fill="#9a8af0" />
      <circle cx="24" cy="60" r="3" fill={INK} />
      <path d="M18 68 q6 6 12 0" fill="#fff" stroke={INK} stroke-width="2" />
    </>
  ),
  // A tiny wobbly whale that sprays foam.
  wobblewhale: () => (
    <>
      <circle cx="50" cy="22" r="6" fill="#e7f6ff" />
      <circle cx="62" cy="14" r="5" fill="#e7f6ff" />
      <circle cx="40" cy="12" r="4" fill="#e7f6ff" />
      <path d="M96 66 Q112 50 116 62 Q106 66 108 80 Q98 78 96 66z" fill="#6fa8ff" />
      <ellipse cx="56" cy="70" rx="44" ry="30" fill="#6fa8ff" />
      <path d="M20 86 Q56 110 92 86 Q56 96 20 86z" fill="#e7f6ff" />
      <Eyes x1={36} x2={58} y={64} />
      <Smile x={47} y={78} w={9} />
    </>
  ),
  // A star-shaped critter that munches on sparkles.
  starnibble: () => (
    <>
      <path d="M60 8 L73 44 L111 46 L81 70 L92 107 L60 86 L28 107 L39 70 L9 46 L47 44z" fill="#ffd54a" stroke="#e0a800" stroke-width="3" stroke-linejoin="round" />
      <Eyes x1={50} x2={70} y={56} r={4.5} />
      <ellipse cx="60" cy="72" rx="9" ry="7" fill={INK} />
      <ellipse cx="60" cy="74" rx="5" ry="3" fill="#ff8fa3" />
      <circle cx="94" cy="30" r="3" fill="#fff" stroke="#ffb300" />
    </>
  ),
};

/** Ids that have art. Tested against the creature list so none is missed. */
/** Where each accessory sits on a creature (in its 120 x 120 box): hats on top, glasses at the eyes, scarf at the neck. */
const ACCESSORY_SPOT: Record<AccessoryKind, { x: number; y: number; width: number; height: number; viewBox: string }> = {
  hat: { x: 34, y: 8, width: 52, height: 52, viewBox: '0 0 60 60' },
  bow: { x: 72, y: 12, width: 30, height: 30, viewBox: '0 0 60 60' },
  glasses: { x: 28, y: 28, width: 64, height: 64, viewBox: '0 0 60 60' },
  scarf: { x: 30, y: 66, width: 60, height: 60, viewBox: '0 0 60 60' },
  crown: { x: 38, y: 4, width: 44, height: 44, viewBox: '0 0 60 60' },
};

/** Creatures whose shape needs accessories somewhere else (the fish's eyes and mouth sit lower and its head is wider). */
const SPOT_OVERRIDES: Record<string, Partial<typeof ACCESSORY_SPOT>> = {
  chompy: {
    hat: { x: 31, y: 0, width: 52, height: 52, viewBox: '0 0 60 60' },
    bow: { x: 70, y: 14, width: 30, height: 30, viewBox: '0 0 60 60' },
    glasses: { x: 25, y: 22, width: 64, height: 64, viewBox: '0 0 60 60' },
    scarf: { x: 27, y: 72, width: 60, height: 60, viewBox: '0 0 60 60' },
    crown: { x: 35, y: -2, width: 44, height: 44, viewBox: '0 0 60 60' },
  },
};

/** Creatures redrawn in the detailed style, with a different drawing for each form. */
const FULL_ART: Record<string, (form: Form) => ComponentChildren> = {
  chompy: (form) => <ChompyArt form={form} />,
};

export const ART_IDS = [...Object.keys(FULL_ART), ...Object.keys(BODIES)];

export function CreatureArt({
  id,
  form,
  silhouette = false,
  label,
  accessory,
}: {
  id: string;
  form: Form;
  silhouette?: boolean;
  label?: string;
  /** An accessory the creature is wearing. */
  accessory?: { kind: AccessoryKind; hex: string } | null;
}) {
  const body = BODIES[id];
  const def = CREATURES.find((c) => c.id === id);
  const name = def ? creatureName(def, form) : 'Creature';
  // Creatures with their own drawing for each form show it as is, without the shared extras.
  const full = FULL_ART[id];
  const scale = form === 1 ? 0.86 : form === 2 ? 0.94 : 1;
  return (
    <svg
      class={silhouette ? 'creature creature-silhouette' : 'creature'}
      viewBox="0 0 120 120"
      role="img"
      aria-label={label ?? (silhouette ? 'A friend you have not met yet' : `${name}, form ${form}`)}
    >
      {full ? (
        full(form)
      ) : (
        <>
          {form === 3 && !silhouette && <circle cx="60" cy="60" r="56" fill="#fff3b0" opacity="0.5" />}
          <g transform={`translate(${60 - 60 * scale} ${66 - 60 * scale}) scale(${scale})`}>{body?.(form)}</g>
          {!silhouette && <Decor form={form} />}
        </>
      )}
      {!silhouette && accessory && (
        <svg {...(SPOT_OVERRIDES[id]?.[accessory.kind] ?? ACCESSORY_SPOT[accessory.kind])} aria-hidden="true">
          <AccessoryIcon kind={accessory.kind} hex={accessory.hex} label="" bare />
        </svg>
      )}
    </svg>
  );
}
