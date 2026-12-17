/**
 * Parent gate: a multiplication question a 6-year-old cannot answer yet.
 * It keeps accidental taps out of the grown-up area. It is not a security
 * boundary, because all data lives on the device anyway.
 */
export interface Gate {
  question: string;
  answer: number;
}

/** `rand` returns a number in [0, 1). Injected so tests are deterministic. */
export function makeGate(rand: () => number = Math.random): Gate {
  const pick = () => 6 + Math.floor(rand() * 4); // 6 to 9
  const a = pick();
  const b = pick();
  return { question: `What is ${a} × ${b}?`, answer: a * b };
}

export function checkGate(gate: Gate, input: string): boolean {
  const trimmed = input.trim();
  return /^\d{1,3}$/.test(trimmed) && Number(trimmed) === gate.answer;
}
