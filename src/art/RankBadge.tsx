import { RANKS } from '../core/track';

const TIERS = ['#c98a4b', '#c98a4b', '#b8c4d0', '#b8c4d0', '#ffc83d', '#ffc83d', '#6fe3ff', '#ff8be0'] as const;

/** A shield badge for a rank. More stars for higher ranks; colour goes bronze, silver, gold, then shiny. Placeholder art. */
export function RankBadge({ index, label }: { index: number; label?: string }) {
  const i = Math.max(0, Math.min(RANKS.length - 1, index));
  const stars = i + 1;
  return (
    <svg class="rank-badge" viewBox="0 0 60 70" role="img" aria-label={label ?? RANKS[i]?.name}>
      <path d="M30 4 L54 12 V34 C54 50 42 62 30 67 C18 62 6 50 6 34 V12 Z" fill={TIERS[i]} stroke="#23407a" stroke-width="3" stroke-linejoin="round" />
      <path d="M30 12 L47 18 V34 C47 46 39 55 30 60 C21 55 13 46 13 34 V18 Z" fill="#fff" opacity="0.35" />
      <text x="30" y="43" text-anchor="middle" font-size="22" font-weight="800" fill="#23407a">
        {stars}
      </text>
    </svg>
  );
}
