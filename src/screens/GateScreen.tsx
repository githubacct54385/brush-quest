import { useState } from 'preact/hooks';
import { checkGate, makeGate } from '../core/gate';

export function GateScreen({ onPass, onBack }: { onPass: () => void; onBack: () => void }) {
  const [gate, setGate] = useState(() => makeGate());
  const [answer, setAnswer] = useState('');
  const [wrong, setWrong] = useState(false);

  const submit = (e: Event) => {
    e.preventDefault();
    if (checkGate(gate, answer)) {
      onPass();
    } else {
      setWrong(true);
      setAnswer('');
      setGate(makeGate());
    }
  };

  return (
    <section class="phone">
      <h1>Grown-ups only</h1>
      <form onSubmit={submit}>
        <label>
          {gate.question}
          <input
            class="answer"
            inputMode="numeric"
            autocomplete="off"
            value={answer}
            onInput={(e) => setAnswer((e.target as HTMLInputElement).value)}
          />
        </label>
        {wrong && <p role="status">Not quite. Try this one.</p>}
        <button class="big" type="submit">
          Continue
        </button>
        <button class="big secondary" type="button" onClick={onBack}>
          Back
        </button>
      </form>
    </section>
  );
}
