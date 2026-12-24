# Brush Quest: Spec

A phone-first, fully offline PWA that helps a 6-year-old brush his teeth well, twice a day, and grow into doing it on his own.

## Goals
- A parent is present at first. The long-term goal is an independent habit.
- Brush properly: 2 minutes total, 30 seconds per quarter of the mouth.
- Make it fun: music, and original creatures to collect and grow with every brush.
- Zero accounts, zero cloud. All data stays on the device.

## Trademarks and IP
- Do not use the names, logos, art, sounds or assets of Minecraft, Pokemon, Lego or any other brand, in the app, repo, docs or store listing.
- The core theme is original creatures to collect and grow. Do not imitate a brand's distinctive characters or look.
- Name this out clearly in the README so contributors follow it.

## Non-goals
- No accounts, sync, analytics, ads or backend.
- No custom domain and no infrastructure as code.
- Not medical advice. Dental guidance is a default the parent can change.

## Brushing session
1. Four quarters (upper left, upper right, lower left, lower right), 30 seconds each, about 2 minutes total.
2. Clear on-screen cue for the current quarter, a countdown, and a cue when switching.
3. Music plays during brushing. The parent can mute it.
4. **Pause** button at any time. Pausing stops the timer and the music.
5. **Ease-in**: he currently brushes about 30 seconds total and will find 30 seconds a side hard at first. The parent picks seconds per side (8, 10, 12, 15, 20, 25 or 30; four sides, so 30 each is the full 2 minutes). The default is 15. A quick picker on the start screen and the Grown-ups area both set it. Optional **grow longer automatically**: one step up after every 3 full days (both brushes) since it was turned on, never past 30. A missed day only slows it down, and nothing is lost.
6. **Spit step** (revised 2026-12-22: at home the parent pauses halfway and he spits, so this is NOT a mandatory step; if built, it is an optional parent-set, off by default): a short, separate step after brushing that teaches spitting as a skill (spit, do not rinse with water). Dentists usually advise spit without rinsing, so the fluoride stays on the teeth. **To confirm with his dentist.** Whether the app shows this step is a parent setting.
7. Finishing a session counts as a completed brush.

## Missed brushes
- A parent can mark a brush as missed.
- A parent can also log a brush done without the timer.

## Rewards track
See PLAN-rewards-track.md for the full design. In short: one long path with no resets. He moves one step for every day he brushes at least once, and a miss never moves him back. The path is split into chapters (3, 7, 10, 12, 14, then 15 days each, forever). Each chapter has a theme, small stops (a sticker or an accessory) and a big stop at the end: a new friend, or in later chapters a sticker and an accessory. Both brushes count towards his rank (Plaque Rookie up to Cavity Crusher), so brushing twice a day ranks up faster without changing the pace of the track. He can dress a friend with an accessory and a sticker, and the friend wears them while he brushes.

**The whole track is visible.** The Rewards screen draws every designed chapter, from day 1 to day 136 where the last friend arrives, then one pack chapter and a "And it keeps going" note (a pack every 15 days, forever). Friends he has not reached show as silhouettes and other stops as "?", so he can see what is coming. "Where I am" and "Last friend" buttons jump along the strip. Once he is past the designed chapters, the strip always stays a couple of chapters ahead of him. Adding a friend or designed chapter extends the strip by itself.

**This replaces the streak milestones for new friends.** Friends arrive at the end of chapters, so a missed day never costs one. Anyone who already earned a friend by streak keeps it. Where the table below and the track disagree, the track wins; the streak still drives week chests, and the daily sticker and full-day accessory still apply on top of the track prizes.

## Rewards
Design goal: a 6-year-old gets something fun after every brush, not after days of waiting.

- **First brush ever:** the starter creature (Chompy) joins his collection straight away.
- **Two brushes a day count.** At most two brushes per calendar day count for rewards, creature points and streaks: the first two, at any time of day. Two counted brushes make a full day. Ideally one is in the morning and one at night, but the app does not enforce when. He can still run extra brushes whenever he likes (no lockout), but they are not logged, earn nothing, and the result screen says so kindly. Internally the two counted brushes of a day are stored as the 'morning' and 'evening' slots, in order.
- **Every brush feeds his creatures.** Each completed brush gives 1 point to every creature he owns. Creatures change form after a handful of brushes (see the table), not after streak days.
- **Every day:** a sticker for the first brush of the day. Completing both brushes (a full day) also gives an accessory for his creatures.
- **Track chapters** unlock a new creature at each chapter end (see the Rewards track section). Unlocked creatures start at form 1 and then level up as above. The old streak milestones no longer unlock friends.
- **Collection screen** shows every creature slot, with empty slots for creatures not yet unlocked, so he can see what is coming.
- **Misses are gentle.** One grace day per week: a single missed day does not break the streak. After that, a missed day pauses the streak and drops it by 3 days, never to zero. Creatures, forms, stickers and accessories are never lost. A miss only slows the next milestone.
- **Optional "graduation" milestone (adult toothpaste):** off by default and never required. The parent can turn it on and choose the milestone, or trigger it manually. It is not tied to a fixed day. Kid toothpaste can continue indefinitely, and all creature and sticker rewards are identical either way. The app does not push either choice. When to switch is to be confirmed with his dentist.
- Possible later idea: a blocky build-your-own world. Not part of the core.

### Level-up thresholds
Brushes counted from the brush after the creature unlocks (the starter counts from brush 1).
- Common creature: form 2 after 4 brushes, form 3 after 12 brushes.
- Rare creature (day 30 and later): form 2 after 8 brushes, form 3 after 24 brushes.

### Progression table: a perfect streak (2 brushes a day)
Tracks what he gets by the end of each day. "Brushes" is the running total.

| Day | Brushes | New today | Collection after the day |
|-----|---------|-----------|--------------------------|
| 1 | 2 | Chompy joins after the very first brush. Sticker + accessory | Chompy F1 |
| 2 | 4 | Chompy evolves to form 2 on the 4th brush. Sticker + accessory | Chompy F2 |
| 3 | 6 | Streak 3: Sparkle Snail unlocks. Sticker + accessory | Chompy F2, Snail F1 |
| 5 | 10 | Snail evolves to form 2. Sticker + accessory | Chompy F2, Snail F2 |
| 7 | 14 | Streak 7: Bubblebop unlocks, plus a bonus week chest of stickers. Chompy reached form 3 on day 6 | Chompy F3, Snail F2, Bubblebop F1 |
| 10 | 20 | Snail reached form 3 on day 9. Bubblebop reached form 2 on day 9 | Chompy F3, Snail F3, Bubblebop F2 |
| 14 | 28 | Streak 14: Minty Moth unlocks. Bubblebop reached form 3 on day 13 | Chompy F3, Snail F3, Bubblebop F3, Moth F1 |
| 21 | 42 | Streak 21: Gleamfin unlocks. Moth reached form 3 on day 20 | 4 creatures at F3, Gleamfin F1 |
| 30 | 60 | Streak 30: Fuzzbeam (rare) unlocks. Gleamfin reached form 3 on day 27 | 5 creatures at F3, Fuzzbeam F1 |
| 50 | 100 | Streak 50: Twirlfox (rare) unlocks. Fuzzbeam reached form 3 on day 42 | 6 creatures at F3, Twirlfox F1 |

Every day in the table also gives a sticker and (with both brushes) an accessory. By day 50 that is 50 stickers and 50 accessories, so the art issue needs a large enough pool (target at least 40 stickers and 25 accessories, with duplicates shown as recolours).

Later milestones fill the remaining slots (for example day 75, 100, 150, 200 and 365). The 12 starter creatures below are assigned to milestones in this order: Chompy, Sparkle Snail, Bubblebop, Minty Moth, Gleamfin, Fuzzbeam, Twirlfox, then the rest.

## Brushing experience
Goal: two minutes should feel like a short game, not a chore. Everything works offline, and all audio is original, generated in the app, or royalty-free with the licence recorded (no copyrighted songs).

- **Music:** a few upbeat original loops (about 2 minutes each, or seamless loops) that pick up in energy for each quarter. The parent picks a track or lets it rotate. Music ducks briefly under sound cues.
- **Stage per quarter:** each of the four quarters of the mouth is a short "stage". The screen is an underwater scene: a big tooth with his creature scrubbing it with a toothbrush, and eight little plaque bugs on the tooth. The bugs vanish one at a time as the quarter's countdown runs, and sparkles appear where the tooth is clean. A small mouth diagram shows which quarter is active. The whole screen fits a phone so Pause is always visible, and the reef and water show through behind the controls.
- **Visible countdown:** a large ring or bar for the 30 seconds of the current quarter, and four progress dots for the whole brush. A big number shows in the last 5 seconds.
- **Animation:** the creature bounces, sparkles appear on the highlighted teeth, and bubbles float up while the timer runs. Animations use CSS/SVG so they run smoothly offline, and respect the device's reduced-motion setting.
- **Sound cues:** short cheerful sounds for starting, switching quarter ("switch!" chime), halfway, the last 5 seconds, and finishing. Optional recorded or synthesised voice cues ("top left!") so he does not need to read. Cues are original or generated with the Web Audio API.
- **Encouragement:** friendly messages from the creature at key moments. No scolding.
- **Pause:** a big, obvious pause button. Pausing freezes the timer, music and animation and shows a calm screen with Resume and Stop. Resuming continues from the same second.
- **Finish:** a short celebration, a rewards summary (sticker, accessory, level-up or unlock), then the spit step if enabled.
- **Offline:** audio and art are precached by the service worker. Audio starts after a tap, so mobile autoplay rules are met.
- **Parent controls:** volume, music on/off, voice cues on/off, reduced motion.

## Creature reveal screen
Shown whenever a new creature unlocks, including the starter on the first brush.
1. Dark silhouette of the creature on a glowing background.
2. A short drumroll (about 2 seconds).
3. A bright flash.
4. The creature pops in with its name and a cheer.
5. Rarer creatures get a longer, fancier reveal: a longer drumroll, more flashes, confetti and a bigger fanfare.
Level-ups to a new form use a shorter version of the same reveal. The reveal can be skipped with a tap after the first second, and respects reduced motion.

## Bathroom mode
A second routine beside brushing. The home screen shows **Brush** and **Bathroom** as two equal tiles side by side, siblings of each other. Each has its own icon, title and small summary (Brush: streak; Bathroom: last helper level and how many times this week, in calm colours). If the parent turns Bathroom off, Brush takes the full width. Both feed the same creature collection.

Brushing is active: he watches the screen and gets motivated while he brushes. Bathroom mode is the opposite: a quiet, low-pressure screen that answers "did you do it or not". It has no timer, and no animations or sounds on the screen. It stays quiet and plain. The only fun moment is a short, low-key reward reveal at the end (sticker or creature progress), which can be skipped with a tap.

- **One choice, no checklist:** the screen shows only the five helper levels and one Done button, so logging takes a tap or two. There are no separate steps to tick.
- **Helper ladder (parent picks each time):** five levels of parent involvement.
  1. Grown-up wipes, he watches.
  2. Grown-up guides step by step while he wipes.
  3. He wipes, the grown-up checks and finishes if needed.
  4. He wipes, the grown-up checks, and it is clean with no touch-up.
  5. Fully on his own: he just tells the grown-up when he is done.
  The app tracks the level over time so the parent can see growing independence. It is a log, not a grade, and a level can go up or down from one day to the next.
- **Rewards:** every level earns rewards: a sticker and a point for his creatures, same as any check-in. Higher levels add a bonus: a sparkle and an extra sticker at level 4, and a bigger one at level 5. Moving up a level for the first time gives a small extra bonus. A lower level never loses anything. No scoring, no shaming, no negative language, ever.
- **Streaks:** either routine can count toward streaks. Which one counts (brush, bathroom, or either) is parent-configurable. Default: brushing only, so bathroom use never creates pressure.
- **Look and feel:** visually separate from brushing (calm colours, no countdown, no music, no sound effects, no animation on the screen), so it feels like a different thing. The end reveal is brief and skippable, and is not the full creature reveal used for unlocks.
- **Privacy:** local only, like everything else. Bathroom entries are hidden from the collection and export unless the parent chooses to include them, and the parent can turn the mode off completely.
- **Health note:** the app is a habit helper, not medical advice. A parent with any concern should talk to the pediatrician.

## Bath and shower
Its own tile on the home screen, next to Brush and Bathroom. A record for the parent to tap through. No rewards, it is a basic routine.
- The tile shows at a glance: green "All up to date", amber "Bath or shower needed", pale "Planned for later", or "Tap to log" before anything is logged.
- Tapping it shows the status and "Just had one" (pick bath or shower, saved to the current half of the day; a link saves it to last night or this morning instead). "He'll do it tomorrow" shows only when one is needed right now.
- **A night bath or shower covers the next morning.** If he skipped the night and nothing is logged for the morning, the tile shows that one is needed.
- A "later" choice stops the tile saying "needed" for today and shows "planned for later". It does not cover the next morning.
- Below the choices: the last 7 days in one row, each with a morning and an evening icon (tub, showerhead, or empty). Tap a day to see its entries and remove a mistake. The page fits a phone screen, so Back is in reach without a long scroll.
- Not behind the Grown-ups gate. Stored on the device only (`brush-quest:wash`), removed by "Delete all data". Not part of the brushing backup file yet.

## Creature collection
Original collectible creatures unlocked at streak milestones and levelled up by continued brushing. Concepts below are AI-generated starters, deliberately generic and unlike any existing franchise character. Names and details can change. Art is simple original SVG so it works offline.

1. Chompy → Chompfin → Chompadon: a bubbly little fish with a toothbrush tail and a toothy grin.
2. Sparkle Snail → Shimmershell → Glittercrest: a snail whose swirl shell gains gems, then turns to crystal.
3. Bubblebop → Popplebop → Bubblaroo: a bouncy, rainbow-sheened soap bubble.
4. Minty Moth → Mintwing → Frostmint: a fuzzy mint moth whose leaf wings grow and turn frosty.
5. Gleamfin → Glintfin → Silverglide: a shiny silver fish.
6. Fuzzbeam → Glowfuzz → Moonbeam: a fluffy lamp creature with a glowing bulb, later a moon.
7. Pebblepup → Cobblepup → Bouldog: a stone puppy that grows moss, then crystals.
8. Twirlfox → Swirltail → Tempestail: a fox with a spiral tail, purple when grown.
9. Snorkle → Snoozle → Deepsnorkel: a sleepy sea horse with a snorkel, awake and crowned when grown.
10. Glimmerbug → Glintbeetle → Lumiscarab: a glowing beetle whose shell turns gold.
11. Wobblewhale → Foamspout → Tidalwobble: a round whale with a growing foam spout.
12. Starnibble → Starmunch → Cosmonibble: a star critter that becomes a purple cosmic star with a ring.

Unlock order, forms and thresholds are defined in the Rewards section. Every creature has its own detailed original SVG drawing and name for each form (baby, grown, and a grand form with a golden glow).

## Parent area
- Hidden behind a simple gate that a 6-year-old cannot easily pass.
- Settings: session length, spit step on/off, music on/off, milestone target, theme.
- Mark missed brush, log a brush, reset data.
- **Deleting data:** the parent can delete one day, several days (multi-select) or everything. Each delete asks for a confirmation step and says it cannot be undone. Streaks, levels and creatures are recomputed from the brushes that remain: removing the latest days rolls progress back, removing a middle day makes it a missed day (grace day first), and deleting everything starts fresh. Nothing is stored apart from the brush log, so there is no leftover state. Deleting a day also deletes any bathroom entries on that day. **Delete all data** wipes everything stored on the device: the brush log, the bathroom log and its on/off setting, dress-up choices, and the length, sound and voice settings. A test checks that every storage key in the code is covered, so a new key cannot be left behind. The backup file covers brushing only.
- **Gate:** a times-table question (for example 7 × 8) that a 6-year-old cannot answer, shown each time the Grown-ups area opens. It stops accidental taps. It is not a security boundary, since all data is on the device.
- **Add a brush:** the parent can add a brush (morning or evening) for today or an earlier day, for a brush done without the timer. A missed brush is simply a day without one.
- Export and import data as a file, for backup between devices. No cloud.

## Look and feel
- Theme: an original underwater coral reef. A water gradient (bright shallows to deeper blue) fills the phone column, with a reef of coral, seaweed, a starfish and a little fish along the bottom. Everything is CSS and inline SVG, with no external images, fonts or files.
- Text always sits on a soft white sheet over the water, so contrast stays good. Key text and button colours are checked against WCAG AA in tests.
- Seaweed sways and the fish swims. These animations stop when the device asks for reduced motion.
- The creatures are ocean-friendly and fit the reef.

## Platform
- Phone-first. On desktop, show a centered phone-width column.
- PWA: installable, works fully offline after first load (service worker, manifest, icons).
- All data in local storage (IndexedDB or localStorage). No network calls after install.
- Large tap targets, readable by a 6-year-old, minimal reading needed (icons, voice or sound cues).

## Tech
- Vite, TypeScript, and a small UI layer (Preact or vanilla). Chosen to stay small and fast offline.
- Unit tests for the session timer, streak and grace-day logic, and reward rules (Vitest).
- Music and sounds must be freely licensed or generated. Record the licence in the repo.
- Creature and accessory art must be original or freely licensed.

## Security
The site must be safe to host publicly: no one can use it to mine crypto, run unwanted code, or take over the site or repo. See SECURITY.md for the owner checklist.

- **Content Security Policy** via a meta tag (GitHub Pages cannot set headers): scripts and styles from the site only, no inline or eval scripts, no third-party scripts, fonts or analytics, no form posts, no base tag. The build fails if this regresses (`npm run check:security`).
- **No third-party code at runtime.** Anything external would need Subresource Integrity and a CSP change, and is avoided.
- **Dependencies:** as few as possible (Preact only at runtime), pinned exactly, lockfile committed, install scripts disabled, `npm audit` in CI, Dependabot for npm and Actions.
- **CI and deploy:** GitHub Actions pinned to commit SHAs, least-privilege permissions per job, no stored git credentials, CodeQL scanning. Deploys only from `main`.
- **Repository:** branch protection on `main` (pull request and passing checks required, no force pushes), two-factor authentication, secret scanning with push protection. These are owner settings, listed in SECURITY.md.
- **Service worker** (issue for offline support): narrow scope (the app path only), cache only the app's own same-origin files, versioned caches that are cleaned on update, never cache or serve anything cross-origin.
- **Local data:** everything is read from localStorage or IndexedDB as untrusted input: validate and fall back to defaults on corrupt data, never use `innerHTML` with stored values, and cap sizes on import. Exported files are validated the same way on import.

## CI/CD
- Public repo. GitHub Actions only.
- **CI** on every pull request and push to main: install, lint, type-check, test, build.
- **CD** on push to main: build and deploy to GitHub Pages at `https://githubacct54385.github.io/brush-quest/` via the official `actions/deploy-pages`. No custom domain.
- Vite `base` set to `/brush-quest/`. The service worker scope and manifest use that base.
- Pages source set to "GitHub Actions" in repo settings (a one-time manual step).
- Drafts of both workflows are in `.github/workflows/`.

## Open questions
- Confirm with his dentist: spit only, or rinse as well? What session length is right for his age?
- Which music? Original loops, or tracks supplied by the family?
- Should the parent gate be a math question, a long-press, or a PIN?
- One device only, or shared by parents and child on several devices (affects export/import)?

## Delivery
All work lands by pull request. Remaining work is tracked in GitHub issues (see `ISSUES.md` for the planned list).
