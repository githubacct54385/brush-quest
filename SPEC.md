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
5. **Ease-in**: he currently brushes about 30 seconds total and spits between parts. The session length is configurable (for example 30s, 60s, 90s, 2 min total) so the parent can raise it gradually. The default target is 2 minutes.
6. **Spit step**: a short, separate step after brushing that teaches spitting as a skill (spit, do not rinse with water). Dentists usually advise spit without rinsing, so the fluoride stays on the teeth. **To confirm with his dentist.** Whether the app shows this step is a parent setting.
7. Finishing a session counts as a completed brush.

## Missed brushes
- A parent can mark a brush as missed.
- A parent can also log a brush done without the timer.

## Rewards
- Core loop: brush on schedule to build a streak. Reaching a streak milestone (for example 3, 7, 14, 21 days) unlocks a new creature, which goes straight into the collection.
- Each creature has 2 or 3 simple forms. Continued brushing after unlocking levels it up to the next form (for example after a set number of further completed brushes).
- Completing every brush in a day (morning and evening) counts as a full day and speeds up levelling. Full days are what extend the streak.
- Rare reward for a 7-day streak.
- One grace day: a single missed day does not break the streak.
- Accessories and extra creature variants earned from milestones. A blocky build-your-own world is a possible later idea, not part of the core.
- Milestone unlock: reaching a set milestone unlocks adult toothpaste. This is a real-world reward the parent hands over, and the app shows it as a celebration. The milestone is parent-configurable.

## Creature collection
Original collectible creatures unlocked at streak milestones and levelled up by continued brushing. Concepts below are AI-generated starters, deliberately generic and unlike any existing franchise character. Names and details can change. Art is simple original SVG so it works offline.

1. Chompy: a round, grinning cloud with a tiny toothbrush tail.
2. Sparkle Snail: a snail whose shell glitters like clean teeth.
3. Bubblebop: a bouncy soap-bubble blob that giggles when popped.
4. Minty Moth: a pale green moth with leaf-shaped wings.
5. Gleamfin: a little fish with a shiny silver fin.
6. Fuzzbeam: a fluffy lamp-creature that lights up at bedtime.
7. Pebblepup: a smooth grey stone with puppy ears.
8. Twirlfox: a fox with a spiral tail.
9. Snorkle: a sleepy sea-horse with a snorkel for a nose.
10. Glimmerbug: a firefly beetle with a toothy smile.
11. Wobblewhale: a tiny wobbly whale that sprays foam.
12. Starnibble: a star-shaped critter that munches on sparkles.

Unlock rule (initial): each streak milestone unlocks the next creature in a fixed order, with no duplicates. Each creature has 2 or 3 forms that unlock as the child keeps brushing. Milestones and level-up thresholds are parent-configurable. The grace day protects the streak from a single miss.

Every creature needs original art for each form (see the art issue). Forms are simple, for example small, medium, and grand versions of the same design.

## Parent area
- Hidden behind a simple gate that a 6-year-old cannot easily pass.
- Settings: session length, spit step on/off, music on/off, milestone target, theme.
- Mark missed brush, log a brush, reset data.
- Export and import data as a file, for backup between devices. No cloud.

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
