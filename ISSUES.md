# Planned issues

1. Scaffold Vite + TypeScript PWA with phone-width layout, lint, typecheck, Vitest; add CI workflow
2. Add GitHub Pages deploy workflow and base path config
3. PWA: manifest, icons, service worker, full offline support
4. Brushing session timer: four quarters, 30s each, cues, pause
5. Configurable session length for gradual ease-in (30s to 2 min)
6. Spit-step screen and parent toggle (confirm guidance with dentist)
7. Music during brushing: licensed or generated loops, mute control
8. Local data layer: brush log, settings, export/import
9. Rewards engine: starter creature on first brush, per-brush levelling, streak-milestone unlocks, daily sticker and accessory, gentle misses (with unit tests)
10. Creature unlock celebration and level-up (form change) animations
11. Daily stickers and accessories: pool of 40+ stickers and 25+ accessories, with collection and dress-up
12. Optional parent-controlled graduation milestone (adult toothpaste), off by default; confirm timing with dentist
13. Parent area with gate: settings, mark missed brush, log a brush
14. Kid-friendly UI polish: big targets, icon-first, sound cues
15. Docs: README, licences for audio and art, contributing
16. Original art and naming guidelines: no Minecraft, Pokemon or Lego names or assets; create original creature art
17. Creature collection: unlock rules and collection screen for the starter set of ~12 original creatures, each with 2 or 3 forms
18. Create original SVG art for the starter creatures, 2 or 3 forms each (simple, offline-friendly, no resemblance to existing characters)
19. Brushing experience: per-quarter stage visuals, mouth diagram, countdown ring, creature animation, encouragement messages
20. Sound cues and voice cues (generated or royalty-free), music energy per quarter, ducking
21. Creature reveal screen: silhouette, drumroll, flash, pop-in with name and cheer; longer reveal for rare creatures; short version for level-ups
22. Bathroom mode: home screen with Brush and Bathroom, checklist, five-level helper ladder with rewards and level-up bonus, parent settings, privacy defaults
23. Security hardening (CSP, pinned deps, locked-down CI, CodeQL, Dependabot, owner checklist)

## Added 2026-12-22
- Bath and shower tile (own home button, status at a glance, night covers next morning, no rewards): done.
- Add the bath and shower log to the backup export/import file.
- Spit step: optional only, off by default. He currently pauses halfway and has his son spit, so it is not mandatory. Confirm with the dentist.
- Music: original loops that get more energetic each quarter, with a mute button. Waiting for Alexander to review ideas.
- Form-change celebration (glow, crossfade, name banner, cheer). Waiting for Alexander to review ideas.
- Adult-toothpaste milestone: optional, off by default, parent sets the day count.
- Merge or close Dependabot PRs #32, #35, #37 (TypeScript 7 needs a build check).
- Close finished stale issues: #14, #46, and check #43, #15, #17, #11.
