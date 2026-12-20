# Plan: the rewards track and dressing up friends

Status: proposal for Alexander to read. Nothing here is built yet.

## What we are building, in one minute

A long path that scrolls left to right, like a battle pass. It never resets. Every day he brushes, his token moves one stop along the path. The path is split into chapters. Each chapter has a theme, small prizes along the way, and a big prize at the end (usually a new friend) with a celebration. Rank badges ("Plaque Rookie" up to "Cavity Crusher") sit on top of that. Separately, he can dress up a friend with an accessory and a sticker, and that friend shows up wearing them while he brushes.

## What the app already does (checked in the code on main)

- **Rewards screen** (#80): shows progress bars for the next friend, sticker, accessory and growing up. There is no track yet.
- **Dress up** exists, but only inside the Collection screen. Open a friend, pick an accessory, and it is saved on the device (`src/core/dressup.ts`, `CollectionScreen.tsx`). It shows in the Collection grid.
- **Brushing screen does not use it.** `BrushScreen.tsx` always shows his newest friend, and `MouthScene.tsx` draws that friend with no accessory. So the answer to "do they show up wearing it while I brush?" is: not yet. This is a small fix (PR 1 below).
- **Stickers can't be worn.** He earns them (a count, shown in Collection) but they are not placed on anything.
- **I could not find** the "My stuff" inventory or the friend picker on main. Main's last merged change is #80, so #81 to #83 may be on another branch or not merged yet. Please check; the plan below assumes the friend picker does not exist and says where it would slot in.

## The track

### How a step works (made for brushing once a day)

- **One step per day that he brushes at least once.** That is the whole pace. A once-a-day brusher and a twice-a-day brusher move at the same speed, so nobody is stuck waiting.
- **The second brush of the day is a bonus star.** Stars do not move the token. They add to his rank (see below) and make the rank badges come faster for twice-a-day brushing. Both brushes are rewarded, but the second is never required.
- **Missing a day never moves him back and never breaks the track.** He just stops at the same stop until the next brush. (The streak still exists for the week chest. The track does not need it.)
- Everything is worked out from the brush log, like creatures are today. No new saved progress, so deleting a day in the Grown-ups area just moves the token.

### Chapters

Early chapters are short so he gets a hook, then they stretch out to about 15 days. Chapter 1 is only 3 days, so a friend lands almost at once.

| Chapter | Days | Length | Ends with |
|---|---|---|---|
| 1: Tide Pool | 1 to 3 | 3 | Sparkle Snail |
| 2 | 4 to 10 | 7 | Bubblebop |
| 3 | 11 to 20 | 10 | Minty Moth |
| 4 | 21 to 32 | 12 | Gleamfin |
| 5 | 33 to 46 | 14 | Fuzzbeam |
| 6 | 47 to 61 | 15 | Twirlfox |
| 7 | 62 to 76 | 15 | Pebblepup |
| 8 | 77 to 91 | 15 | Snorkle |
| 9 | 92 to 106 | 15 | Glimmerbug |
| 10 | 107 to 121 | 15 | Wobblewhale |
| 11 | 122 to 136 | 15 | Starnibble |
| After that | 15 days each, forever | 15 | A themed sticker pack and accessory, no new friend |

Chompy still joins after the very first brush, as today. Each chapter has a theme (tide pool, sunken ship, kelp forest, and so on) that changes the track's background colours, with a banner at the start.

### Stops along the way

- Small stops that start frequent and spread out: something on every day in chapter 1, every day or two in chapter 2, every 2 days in chapter 3, then every 2 to 3 days from chapter 4 on. They alternate sticker and accessory.
- The chapter end is a big stop: the new friend, or the pack in later chapters. It gets the full reveal screen and a bigger celebration (confetti, fanfare), reusing what we have.
- Stops he has not reached yet show a "?" shape so he can see something is coming, like the empty slots in Collection. The next big prize is always visible at the right edge.
- These are in addition to today's daily sticker and full-day accessory, which stay as they are. The track prizes are special, chapter-themed items, so nothing existing gets taken away or has to be converted.

### Ranks

Rank comes from his total counted brushes (so the second brush helps here). Badges are drawn like the creatures, with a bronze, silver and gold look.

| Rank | Brushes |
|---|---|
| Plaque Rookie | 0 |
| Bubble Scrubber | 10 |
| Sparkle Scout | 30 |
| Gum Guardian | 60 |
| Enamel Knight | 100 |
| Tooth Champion | 160 |
| Plaque Slayer | 240 |
| Cavity Crusher | 365 |

A rank-up gets a short badge reveal. Ranks never go down. The current rank is shown at the top of the track.

### What it looks like

- Home gets a one-line mini track under the streak: current rank, token, next prize.
- The Rewards screen becomes the full track: one wide strip that scrolls sideways and snaps to the current stop when opened. Stops are big and easy to tap on a phone.
- After a brush, the Result screen slides the token to its new stop. If it lands on a prize, the prize pops out.
- It respects the reduced-motion setting and works with a keyboard and screen reader (each stop is a labelled list item).

## Dressing up a friend

### Pick who helps

Add a setting for "my brushing buddy" (default: his newest friend, as today). Pick it from the friend picker and from a button on the start screen. This is the thing that makes the next two features useful, so it comes first.

### Wear an accessory and a sticker

- **Accessory**: already works per friend and already has per-friend positions (hat, bow, glasses, scarf, crown). We just draw it in the brushing scene too.
- **Sticker**: add one sticker slot per friend. The sticker is a small badge (star, heart and so on, in its colour) stuck on the friend's belly or cheek. It gets per-friend positions the same way accessories do.
- The saved dress-up changes from "accessory number per friend" to "accessory and sticker per friend". Old saves keep working: a plain number is read as the accessory.
- Dressing up happens in three places that all share one picker: the Collection detail (today), the friend picker, and a "Dress up" button on the brushing start screen.
- Wardrobe tidy-ups to decide later: a "surprise me" button, and "wear the new thing" offered right after he earns something.

## How to break it into PRs

Each one is small enough to review on its own, and each leaves the app working.

1. **Show the worn accessory while brushing.** Pass his friend's accessory into the brushing scene. About one screen's worth of change, plus a test. This is the quick answer to his question.
2. **Brushing buddy.** Setting plus the picker, used by the brushing scene and the result screen. (Skip if #81 to #83 already do this.)
3. **Wear a sticker.** The sticker slot, the new save format with old-save upgrade, sticker positions per friend, and the shared dress-up picker. Dress-up is also added to the delete-all list and its test.
4. **The track brain.** A pure function that turns the brush log into the token position, chapter, next stops and rank, with a unit test for each rule (misses, deleted days, two brushes a day, endless chapters). No screen yet.
5. **Track screen.** The scrolling track using placeholder art (existing shapes in new colours), replacing the Rewards screen's body, with the mini track on Home.
6. **Prizes and ranks.** Give the stops their prizes, move friend unlocks to the chapter ends (see the questions below), chapter celebrations, the rank-up reveal, and the token slide on the Result screen.
7. **Chapter art, in batches.** Themed backgrounds, new accessories and stickers, rank badges. Like the friends redraw, show concepts first. This is the biggest chunk of work and can be done over several PRs and shipped after the earlier ones.

PRs 1 to 3 can go first and ship the dress-up part quickly. PRs 4 to 7 are the track.

## Questions for Alexander

1. **Friends move from streaks to chapter ends.** Today friends unlock at streak milestones, which a miss can delay. On the track they unlock at fixed days (table above), so a miss never costs him a friend. Any friend he already has stays. This makes the spec's day table out of date, and I would update it. OK to switch?
2. **Decided:** chapter 1 is 3 days as a hook, with small rewards close together early, then chapters stretch out.
3. **Second brush gives stars toward rank, not track steps.** Right balance, or should the evening brush also give a small prize?
4. **How much art now?** Placeholder shapes first (faster), or wait for themed art before shipping the track?
