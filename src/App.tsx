import { useEffect, useMemo, useRef, useState } from 'preact/hooks';
import { APP_NAME } from './appInfo';
import { Sound } from './audio';
import { SIDE_OPTIONS, effectiveSideSeconds, totalSeconds } from './core/length';
import { computeProgress, type RewardEvent } from './core/rewards';
import {
  addBrush,
  daySummaries,
  loadData,
  localDateKey,
  nextFreeSlot,
  saveData,
  type BrushData,
} from './core/store';
import { BrushScreen } from './screens/BrushScreen';
import { RewardsScreen } from './screens/RewardsScreen';
import { DressUpScreen } from './screens/DressUpScreen';
import { BuddyScreen } from './screens/BuddyScreen';
import { loadBuddy, pickBuddy, saveBuddy } from './core/buddy';
import { InventoryScreen } from './screens/InventoryScreen';
import { buildInventory } from './core/inventory';
import { CollectionScreen } from './screens/CollectionScreen';
import { GateScreen } from './screens/GateScreen';
import { ParentScreen } from './screens/ParentScreen';
import type { LengthSettings } from './core/length';
import { formatSide } from './settings';
import { HomeTiles } from './screens/HomeTiles';
import { trackState, type TrackState } from './core/track';
import { loadStreakCutoff } from './core/trackSince';
import { HomeSummary } from './screens/HomeSummary';
import { BathroomScreen } from './screens/BathroomScreen';
import { addEntry, loadBathroom, saveBathroom, totalBathroomStickers, type BathroomData } from './core/bathroom';
import { loadWorn, saveWorn, wearExclusive, wornDecoration, loadWornStickers, saveWornStickers, type Worn } from './core/dressup';
import { loadMotion, reduceMotion, saveMotion, type MotionSetting } from './core/motion';
import { wipeEverything } from './core/wipe';
import { WashScreen } from './screens/WashScreen';
import { loadWash, needsWashToday, saveWash, type WashEntry } from './core/wash';
import { RevealScreen } from './screens/RevealScreen';
import { revealsFor } from './core/reveal';
import { ResultScreen } from './screens/ResultScreen';
import {
  loadLength,
  loadSound,
  saveLength,
  saveSound,
} from './settings';

type Screen = 'home' | 'bathroom' | 'brush' | 'reveal' | 'result' | 'collection' | 'rewards' | 'inventory' | 'dressup' | 'buddy' | 'gate' | 'parent' | 'wash';

interface Result {
  events: RewardEvent[];
  saved: boolean;
  /** True when two brushes already counted today, so this one earns nothing. */
  alreadyDone: boolean;
  /** His place on the track after this brush, and where the token was before it. */
  track: TrackState;
  movedFrom: number;
}

export function App() {
  const [screen, setScreen] = useState<Screen>('home');
  const [length, setLength] = useState(loadLength);
  const [data, setData] = useState(loadData);
  const [result, setResult] = useState<Result | null>(null);
  const [soundOpts, setSoundOpts] = useState(loadSound);
  const [motion, setMotion] = useState<MotionSetting>(loadMotion);
  const [phoneReduces, setPhoneReduces] = useState(() => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false);
  const [updateReady, setUpdateReady] = useState(false);
  const changeMotion = (next: MotionSetting) => {
    setMotion(next);
    saveMotion(next);
  };
  // Animations follow the phone's Reduce Motion setting unless a grown-up turns them on.
  useEffect(() => {
    const mq = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    const update = () => setPhoneReduces(mq?.matches ?? false);
    mq?.addEventListener('change', update);
    return () => mq?.removeEventListener('change', update);
  }, []);
  useEffect(() => {
    document.documentElement.dataset.motion = reduceMotion(motion, phoneReduces) ? 'reduce' : 'full';
  }, [motion, phoneReduces]);
  // A new version has been downloaded in the background; offer a refresh on the home screen.
  useEffect(() => {
    const on = () => setUpdateReady(true);
    window.addEventListener('bq-update-ready', on);
    return () => window.removeEventListener('bq-update-ready', on);
  }, []);
  const [worn, setWorn] = useState<Worn>(loadWorn);
  const changeWorn = (next: Worn) => {
    setWorn(next);
    saveWorn(next);
  };
  const [wornStickers, setWornStickers] = useState<Worn>(loadWornStickers);
  const changeWornStickers = (next: Worn) => {
    setWornStickers(next);
    saveWornStickers(next);
  };
  const [buddyId, setBuddyId] = useState<string | null>(loadBuddy);
  const changeBuddy = (id: string | null) => {
    setBuddyId(id);
    saveBuddy(id);
  };
  const [bathroom, setBathroom] = useState<BathroomData>(loadBathroom);
  const changeBathroom = (next: BathroomData) => {
    setBathroom(next);
    saveBathroom(next);
  };
  const [wash, setWash] = useState<WashEntry[]>(loadWash);
  const changeWash = (next: WashEntry[]) => {
    setWash(next);
    saveWash(next);
  };
  // Where the grown-ups gate leads: the settings, or straight to the bath and shower log.
  const [gateTo, setGateTo] = useState<'parent' | 'wash'>('parent');
  const sound = useRef<Sound | null>(null);

  // Created from the Brush tap, because phones only allow audio after a tap.
  const startBrush = () => {
    sound.current = new Sound(soundOpts);
    sound.current.unlock();
    setScreen('brush');
  };

  const today = localDateKey(new Date());
  const [streakCutoff, setStreakCutoff] = useState(() => loadStreakCutoff(loadData().log, today));
  const side = useMemo(() => effectiveSideSeconds(length, daySummaries(data)), [length, data]);
  const changeLength = (next: LengthSettings) => {
    setLength(next);
    saveLength(next);
  };
  const progress = useMemo(() => computeProgress(data.log, today, { streakUnlocksUntil: streakCutoff }), [data, today, streakCutoff]);

  const inventory = useMemo(() => buildInventory(progress, totalBathroomStickers(bathroom.entries)), [progress, bathroom]);
  const buddySticker = (id: string) => {
    const d = wornDecoration(wornStickers, id, inventory.stickers);
    return d ? { shape: d.kind, hex: d.hex } : null;
  };
  const buddyDecoration = (id: string) => wornDecoration(worn, id, inventory.decorations);
  const track = useMemo(() => trackState(data.log), [data]);
  const brushesToday = useMemo(() => data.log.filter((e) => e.date === today).length, [data, today]);

  const completeBrush = () => {
    const now = new Date();
    const entry = nextFreeSlot(data, now);
    if (!entry) {
      setResult({ events: [], saved: true, alreadyDone: true, track, movedFrom: track.steps });
      setScreen('result');
      return;
    }
    const before = computeProgress(data.log, entry.date, { streakUnlocksUntil: streakCutoff });
    const next = addBrush(data, entry);
    const after = computeProgress(next.log, entry.date, { streakUnlocksUntil: streakCutoff });
    const saved = saveData(next);
    setData(next);
    const events = after.events.slice(before.events.length);
    setResult({ events, saved, alreadyDone: false, track: trackState(next.log), movedFrom: track.steps });
    setScreen(revealsFor(events).length > 0 ? 'reveal' : 'result');
  };

  // Deletes everything on the device, then reloads the defaults.
  const wipeAll = () => {
    wipeEverything();
    setData(loadData());
    setStreakCutoff(loadStreakCutoff([], today));
    setBathroom(loadBathroom());
    setWash(loadWash());
    setWorn(loadWorn());
    setWornStickers(loadWornStickers());
    setBuddyId(loadBuddy());
    setLength(loadLength());
    setSoundOpts(loadSound());
    setMotion(loadMotion());
  };

  const changeData = (next: BrushData) => {
    setData(next);
    saveData(next);
  };

  if (screen === 'brush' && sound.current) {
    const buddy = pickBuddy(progress.creatures, buddyId);
    return <BrushScreen sound={sound.current} buddy={buddy && { id: buddy.id, form: buddy.form }} buddyAccessory={buddy ? buddyDecoration(buddy.id) : null} buddySticker={buddy ? buddySticker(buddy.id) : null} totalSeconds={totalSeconds(side)} onVoice={(voice) => { const next = { ...soundOpts, voice }; setSoundOpts(next); saveSound(next); }} onExit={() => setScreen('home')} onComplete={completeBrush} />;
  }
  if (screen === 'bathroom') {
    return (
      <BathroomScreen
        data={bathroom}
        onSave={(level) => changeBathroom(addEntry(bathroom, level, new Date()))}
        onBack={() => setScreen('home')}
      />
    );
  }
  if (screen === 'wash') return <WashScreen entries={wash} today={today} onChange={changeWash} onBack={() => setScreen('home')} />;
  if (screen === 'gate') return <GateScreen onPass={() => setScreen(gateTo)} onBack={() => setScreen('home')} />;
  if (screen === 'parent') {
    return (
      <ParentScreen
        data={data}
        length={length}
        side={side}
        sound={soundOpts}
        bathroom={bathroom}
        onBathroom={changeBathroom}
        motion={motion}
        onMotion={changeMotion}
        onLength={changeLength}
        onSound={(s) => {
          setSoundOpts(s);
          saveSound(s);
        }}
        onData={changeData}
        onWipe={wipeAll}
        onBack={() => setScreen('home')}
      />
    );
  }
  if (screen === 'buddy') return <BuddyScreen inventory={inventory} worn={worn} chosen={buddyId} onChoose={changeBuddy} onBack={() => setScreen('home')} />;
  if (screen === 'dressup') return <DressUpScreen inventory={inventory} worn={worn} wornStickers={wornStickers} onWear={(id, i) => changeWorn(wearExclusive(worn, id, i))} onWearSticker={(id, i) => changeWornStickers(wearExclusive(wornStickers, id, i))} onBack={() => setScreen('inventory')} />;
  if (screen === 'inventory') return <InventoryScreen inventory={inventory} onDressUp={() => setScreen('dressup')} onBack={() => setScreen('home')} />;
  if (screen === 'rewards') return <RewardsScreen progress={progress} track={track} brushesToday={brushesToday} onBack={() => setScreen('home')} />;
  if (screen === 'collection') return <CollectionScreen progress={progress} worn={worn} onWear={(id, i) => changeWorn(wearExclusive(worn, id, i))} bonusStickers={totalBathroomStickers(bathroom.entries)} onBack={() => setScreen('home')} />;
  if (screen === 'reveal' && result) {
    return <RevealScreen reveals={revealsFor(result.events)} sound={soundOpts.music} onDone={() => setScreen('result')} />;
  }
  if (screen === 'result' && result) {
    return <ResultScreen {...result} onDone={() => setScreen('home')} />;
  }

  return (
    <main class="phone">
      <h1>{APP_NAME}</h1>
      <p>Brush your teeth. Grow your creatures.</p>
      {updateReady && (
        <p class="notice" role="status">
          A new version is ready.{' '}
          <button class="chip" onClick={() => window.location.reload()}>
            Refresh
          </button>
        </p>
      )}
      {phoneReduces && motion === 'auto' && (
        <p class="notice" role="status">
          Animations are off because this phone has Reduce Motion turned on.{' '}
          <button class="chip" onClick={() => changeMotion('on')}>
            Turn animations on
          </button>
        </p>
      )}
      <HomeTiles
        progress={progress}
        bathroom={bathroom.entries}
        bathroomOn={bathroom.enabled}
        today={today}
        onBrush={startBrush}
        onBathroom={() => setScreen('bathroom')}
      />
      <div class="side-pick">
        <p>
          {side} seconds each side · {totalSeconds(side)} seconds in all
        </p>
        <div class="row">
          {SIDE_OPTIONS.map((s) => (
            <button
              key={s}
              class={s === side ? 'chip chip-on' : 'chip'}
              aria-pressed={s === side}
              onClick={() => changeLength({ ...length, sideSeconds: s, rampStart: length.ramp ? today : null })}
            >
              {formatSide(s)}
            </button>
          ))}
        </div>
      </div>
      <HomeSummary progress={progress} track={track} onCollection={() => setScreen('collection')} onRewards={() => setScreen('rewards')} onInventory={() => setScreen('inventory')} onBuddy={() => setScreen('buddy')} />
      {needsWashToday(wash, today) && (
        <p class="notice" role="status">
          Grown-ups: no bath or shower logged for last night or this morning.{' '}
          <button class="chip" onClick={() => { setGateTo('wash'); setScreen('gate'); }}>
            Open log
          </button>
        </p>
      )}
      <button class="link" onClick={() => { setGateTo('wash'); setScreen('gate'); }}>
        Bath and shower log
      </button>
      <button class="link" onClick={() => { setGateTo('parent'); setScreen('gate'); }}>
        Grown-ups
      </button>
    </main>
  );
}
