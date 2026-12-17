import type { SessionCue } from './session';

/** Friendly messages from the buddy at key moments. Never scolding. */
export function encouragement(cue: SessionCue): string | null {
  switch (cue.type) {
    case 'start':
      return "Let's go! Small circles!";
    case 'quarterChange':
      return ['', 'Nice! Now the other side!', 'Great job! Bottom teeth now!', 'Last part! You can do it!'][cue.quarter] ?? null;
    case 'halfway':
      return 'Halfway there!';
    case 'lastFive':
      return 'Almost done with this part!';
    case 'done':
      return 'You did it!';
  }
}
