import { useEffect, useRef, useState } from 'preact/hooks';
import type { Sound } from '../audio';
import type { AccessoryKind, StickerShape } from '../core/collectibles';
import { MouthScene } from '../art/MouthScene';
import { CountdownRing, MouthDiagram } from '../components';
import { encouragement } from '../core/encouragement';
import {
  DEFAULT_TOTAL_SECONDS,
  QUARTERS,
  createSession,
  currentQuarter,
  pauseSession,
  quarterProgress,
  quarterSecondsLeft,
  resumeSession,
  startSession,
  tickSession,
  type Session,
} from '../core/session';

const TICK_MS = 100;
/** How long the big quarter banner stays up. */
const BANNER_MS = 2200;

export function BrushScreen({
  sound,
  buddy,
  buddyAccessory,
  buddySticker,
  onVoice,
  onExit,
  onComplete,
  totalSeconds = DEFAULT_TOTAL_SECONDS,
}: {
  sound: Sound;
  buddy?: { id: string; form: 1 | 2 | 3 };
  /** What the buddy wears while brushing. */
  buddyAccessory?: { kind: AccessoryKind; hex: string } | null;
  /** The sticker the buddy wears while brushing. */
  buddySticker?: { shape: StickerShape; hex: string } | null;
  onVoice: (voice: boolean) => void;
  onExit: () => void;
  onComplete: () => void;
  totalSeconds?: number;
}) {
  const [session, setSession] = useState<Session>(() => startSession(createSession(totalSeconds)));
  const [message, setMessage] = useState('');
  const [muted, setMuted] = useState(sound.muted);
  const [audio, setAudio] = useState(sound.state());
  const [voiceOn, setVoiceOn] = useState(sound.voiceOn);
  const [banner, setBanner] = useState(true);
  const live = useRef(session);
  const last = useRef(performance.now());

  const update = (s: Session) => {
    live.current = s;
    setSession(s);
  };

  const running = session.status === 'running';
  useEffect(() => {
    if (!running) return;
    last.current = performance.now();
    const id = setInterval(() => {
      const now = performance.now();
      const delta = now - last.current;
      last.current = now;
      const r = tickSession(live.current, delta);
      update(r.session);
      sound.setQuarter(currentQuarter(r.session));
      for (const cue of r.cues) {
        sound.cue(cue);
        const text = encouragement(cue);
        if (text) setMessage(text);
      }
    }, TICK_MS);
    return () => clearInterval(id);
  }, [running]);

  // A big banner names the part of the mouth for a moment each time it changes, so no sound is needed.
  const quarterNow = currentQuarter(session);
  useEffect(() => {
    setBanner(true);
    const id = setTimeout(() => setBanner(false), BANNER_MS);
    return () => clearTimeout(id);
  }, [quarterNow]);

  // Phones sometimes keep audio blocked until another tap, so watch for it and offer a button.
  useEffect(() => {
    const id = setInterval(() => setAudio(sound.state()), 500);
    return () => clearInterval(id);
  }, []);

  const finished = useRef(false);
  useEffect(() => {
    sound.startMusic();
    // Leaving after the brush finished must not cut off the final chime and spoken cheer.
    return () => (finished.current ? sound.finish() : sound.close());
  }, []);

  const done = session.status === 'done';
  useEffect(() => {
    if (done) {
      finished.current = true;
      sound.stopMusic();
      onComplete();
    }
  }, [done]);
  if (done) return null;

  const pause = () => {
    update(pauseSession(live.current));
    sound.suspend();
  };
  const resume = () => {
    update(resumeSession(live.current));
    sound.resume();
  };
  const toggleMute = () => {
    sound.setMuted(!sound.muted);
    setMuted(sound.muted);
  };

  const quarter = currentQuarter(session);
  const paused = session.status === 'paused';
  // His newest creature does the scrubbing. Before he has one, the starter helps out.
  const helper = buddy ?? { id: 'chompy', form: 1 as const };
  return (
    <section class="phone dive">
      {banner && (
        <div class="quarter-banner" role="status" aria-live="polite">
          <small>
            Part {quarter + 1} of {QUARTERS.length}
          </small>
          <span>{QUARTERS[quarter].label}</span>
        </div>
      )}
      <div class="bubbles" aria-hidden="true">
        <span class="bubble b1" />
        <span class="bubble b2" />
        <span class="bubble b3" />
      </div>
      <div class="dive-top">
        <div class="hud-quarter">
          <span class="hud-step" aria-hidden="true">
            {quarter + 1}/{QUARTERS.length}
          </span>
          <h2 class="quarter-label">{QUARTERS[quarter].label}</h2>
        </div>
        <div class="hud-toggles">
          <button class="mute" aria-pressed={muted} onClick={toggleMute}>
            {muted ? 'Sound off' : audio === 'running' ? 'Sound on' : 'Sound blocked'}
          </button>
          <button
            class="mute"
            aria-pressed={voiceOn}
            onClick={() => {
              const next = !voiceOn;
              sound.setVoice(next);
              setVoiceOn(next);
              onVoice(next);
            }}
          >
            {voiceOn ? 'Voice on' : 'Voice off'}
          </button>
        </div>
      </div>
      {!muted && audio !== 'running' && (
        <div class="sound-help" role="status">
          {audio === 'none' ? (
            <p>This browser cannot play sound.</p>
          ) : (
            <>
              <button class="chip" onClick={() => { sound.unlock(); setAudio(sound.state()); }}>
                Tap to turn sound on
              </button>
              <p>Still silent? Turn the volume up and check the silent switch on the side of the phone.</p>
            </>
          )}
        </div>
      )}
      <MouthScene creature={helper} accessory={buddyAccessory} sticker={buddySticker} progress={quarterProgress(session)} paused={paused} quarter={quarter} />
      <div class="dive-dock">
      <div class="dive-row">
        <div class="mouth-card">
          <MouthDiagram active={quarter} />
          <p class="dots" aria-label={`Part ${quarter + 1} of ${QUARTERS.length}`}>
            {QUARTERS.map((q, i) => (
              <span key={q.id} class={i <= quarter ? 'dot dot-on' : 'dot'} />
            ))}
          </p>
        </div>
        <CountdownRing progress={quarterProgress(session)} seconds={quarterSecondsLeft(session)} />
      </div>
      <p class="buddy-says" role="status" aria-live="polite">
        {paused ? 'Take your time!' : message || "Let's go!"}
      </p>
      {paused ? (
        <div class="pause-panel">
          <button class="big" onClick={resume}>
            Resume
          </button>
          <button class="big secondary" onClick={onExit}>
            Stop
          </button>
        </div>
      ) : (
        <button class="big pause" onClick={pause}>
          Pause
        </button>
      )}
      </div>
    </section>
  );
}
