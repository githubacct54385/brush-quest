/** A small in-memory log of what the audio is doing, shown in Grown-ups to find why sound may drop on a phone. Never stored or sent. */

const MAX = 200;
const lines: string[] = [];
let start = Date.now();

export function logAudio(message: string): void {
  const secs = ((Date.now() - start) / 1000).toFixed(1);
  lines.push(`${secs}s ${message}`);
  if (lines.length > MAX) lines.shift();
}

export function audioLog(): string[] {
  return [...lines];
}

export function clearAudioLog(): void {
  lines.length = 0;
  start = Date.now();
}
