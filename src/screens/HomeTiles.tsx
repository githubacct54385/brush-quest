import { bathroomSummary, type BathroomEntry } from '../core/bathroom';
import type { Progress } from '../core/rewards';

function ToothIcon() {
  return (
    <svg class="tile-icon" viewBox="0 0 48 48" aria-hidden="true">
      <path
        d="M24 6c-8 0-14 4-14 12 0 6 2 9 3 15 1 4 3 7 5 7 3 0 3-8 6-8s3 8 6 8c2 0 4-3 5-7 1-6 3-9 3-15 0-8-6-12-14-12z"
        fill="#fff"
        stroke="#23407a"
        stroke-width="2.5"
        stroke-linejoin="round"
      />
      <circle cx="19" cy="20" r="1.8" fill="#23407a" />
      <circle cx="29" cy="20" r="1.8" fill="#23407a" />
      <path d="M19 26q5 5 10 0" fill="none" stroke="#23407a" stroke-width="2.5" stroke-linecap="round" />
    </svg>
  );
}

function DropIcon() {
  return (
    <svg class="tile-icon" viewBox="0 0 48 48" aria-hidden="true">
      <path d="M24 5c8 10 14 16 14 24a14 14 0 0 1-28 0c0-8 6-14 14-24z" fill="#cfe6f2" stroke="#35566a" stroke-width="2.5" stroke-linejoin="round" />
      <path d="M17 30a7 7 0 0 0 6 7" fill="none" stroke="#35566a" stroke-width="2.5" stroke-linecap="round" />
    </svg>
  );
}

/** Brush and Bathroom as two equal tiles: siblings, each with its own icon and little summary. */
export function HomeTiles({
  progress,
  bathroom,
  bathroomOn,
  today,
  onBrush,
  onBathroom,
}: {
  progress: Progress;
  bathroom: readonly BathroomEntry[];
  bathroomOn: boolean;
  today: string;
  onBrush: () => void;
  onBathroom: () => void;
}) {
  const b = bathroomSummary(bathroom, today);
  return (
    <div class={bathroomOn ? 'tiles' : 'tiles tiles-one'}>
      <button class="tile tile-brush" onClick={onBrush}>
        <ToothIcon />
        <span class="tile-title">Brush</span>
        <span class="tile-sub">
          Streak: {progress.streak} {progress.streak === 1 ? 'day' : 'days'}
        </span>
      </button>
      {bathroomOn && (
        <button class="tile tile-bathroom" onClick={onBathroom}>
          <DropIcon />
          <span class="tile-title">Bathroom</span>
          <span class="tile-sub">
            {b.last === null
              ? 'Not started yet'
              : `Last: level ${b.last} · ${b.thisWeek} this week`}
          </span>
        </button>
      )}
    </div>
  );
}
