import type { AccessoryKind, StickerShape } from '../core/collectibles';

const INK = '#23407a';

/** With `bare`, returns just the shapes so it can sit inside another svg. */
export function StickerIcon({ shape, hex, label, bare = false }: { shape: StickerShape; hex: string; label: string; bare?: boolean }) {
  const common = { fill: hex, stroke: INK, 'stroke-width': 3, 'stroke-linejoin': 'round' as const };
  let body;
  switch (shape) {
    case 'star':
      body = <path d="M30 6 L37 22 L54 24 L41 36 L45 53 L30 44 L15 53 L19 36 L6 24 L23 22z" {...common} />;
      break;
    case 'heart':
      body = <path d="M30 52 C6 34 8 12 24 14 C28 15 30 18 30 20 C30 18 32 15 36 14 C52 12 54 34 30 52z" {...common} />;
      break;
    case 'circle':
      body = <circle cx="30" cy="30" r="22" {...common} />;
      break;
    case 'diamond':
      body = <path d="M30 6 L52 30 L30 54 L8 30z" {...common} />;
      break;
    case 'moon':
      body = <path d="M40 8 A24 24 0 1 0 52 40 A18 18 0 0 1 40 8z" {...common} />;
      break;
    case 'drop':
      body = <path d="M30 6 C44 24 50 32 50 38 A20 20 0 0 1 10 38 C10 32 16 24 30 6z" {...common} />;
      break;
    case 'bolt':
      body = <path d="M34 4 L12 34 L28 34 L24 56 L48 24 L32 24z" {...common} />;
      break;
    default:
      body = (
        <>
          <circle cx="30" cy="12" r="10" {...common} />
          <circle cx="48" cy="30" r="10" {...common} />
          <circle cx="30" cy="48" r="10" {...common} />
          <circle cx="12" cy="30" r="10" {...common} />
          <circle cx="30" cy="30" r="8" fill="#fff" stroke={INK} stroke-width="3" />
        </>
      );
  }
  if (bare) return <>{body}</>;
  return (
    <svg class="sticker" viewBox="0 0 60 60" role="img" aria-label={label}>
      {body}
    </svg>
  );
}

/** With `bare`, returns just the shapes so it can sit inside another svg. */
export function AccessoryIcon({ kind, hex, label, bare = false }: { kind: AccessoryKind; hex: string; label: string; bare?: boolean }) {
  const common = { fill: hex, stroke: INK, 'stroke-width': 3, 'stroke-linejoin': 'round' as const };
  let body;
  switch (kind) {
    case 'hat':
      body = (
        <>
          <path d="M10 40 H50 L44 38 C44 20 16 20 16 38z" {...common} />
          <rect x="6" y="38" width="48" height="8" rx="4" {...common} />
        </>
      );
      break;
    case 'bow':
      body = (
        <>
          <path d="M30 30 L8 16 V44z" {...common} />
          <path d="M30 30 L52 16 V44z" {...common} />
          <circle cx="30" cy="30" r="6" {...common} />
        </>
      );
      break;
    case 'glasses':
      body = (
        <>
          <circle cx="18" cy="30" r="12" {...common} fill="none" />
          <circle cx="42" cy="30" r="12" {...common} fill="none" />
          <path d="M30 30 H30" stroke={INK} stroke-width="3" />
        </>
      );
      break;
    case 'scarf':
      body = (
        <>
          <rect x="6" y="16" width="48" height="14" rx="7" {...common} />
          <rect x="34" y="26" width="12" height="26" rx="4" {...common} />
        </>
      );
      break;
    default:
      body = <path d="M8 46 L12 16 L24 30 L30 12 L36 30 L48 16 L52 46z" {...common} />;
  }
  if (bare) return <>{body}</>;
  return (
    <svg class="sticker" viewBox="0 0 60 60" role="img" aria-label={label}>
      {body}
    </svg>
  );
}
