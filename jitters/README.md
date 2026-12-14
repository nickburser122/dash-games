# Jitters!

A caffeine-fuelled cartoon auto-runner and the eighth game of the collection. Native JavaScript + Canvas 2D. No libraries, no image assets: every character, enemy and background is drawn and animated procedurally.

Mocha runs on an empty stomach and a full mug. The caffeine bar drains constantly, so the run only lasts as long as the coffee does: empty bar means she falls asleep where she stands. Six looping scenes, one script-predictable world, and every cup is placed just past the safe line on purpose.

| | |
| --- | --- |
| [Open the game](./) | One tap starts the run, one tap retries |
| Storage | `dash:jitters` progress record, `jitters_best` best distance, `jt_mute` sound setting |
| Network / install | No external requests. Installable (PWA); works offline after the first visit |

## Controls

- Jump: `Space` / `↑` / `W` / click / tap right side (also hops off walls)
- Slide / dive-bomb in air: `↓` / `S` / right-click / hold left third of the screen
- Mute: `M` or the speaker button
- Pause: `P` / `Esc` or the pause button

## Coffee (scarce on purpose)

- The bar drains constantly (about 25 s from full, 17 s late in a run). Empty bar = asleep = game over.
- A cup is +20%, a golden mega cup +50%, and almost every one sits where the safe line misses it:
  - floating just past the lip of a gap, or hugging the front of an obstacle/goon → only a late jump grabs it
  - under the bobbing Decaf Drone → slide under instead of jumping over
  - on the tiny island between two pits (mega) → land short and re-jump instead of clearing both
  - in front of the last goon of a three-goon mob
  - occasionally just past a wall fan (the one cup that only asks you to survive)
- Many patterns (drops, stairs, plain ducks) carry no coffee at all.
- Below 56% caffeine the generator schedules one clear runway with a high cup. Jump about a third of a second before reaching the cup. When approaching, the cup is gold below 40%, regular up to 62%, and omitted above 62%. Missing it can still cause a crash.
- Decaf Drone hits also drain 12% of the bar.

## Powers and damage

- A goon with a speech bubble mutates her for 10 s when it hits her (costs 1 ouch of 10).
- While mutated, everything she can destroy trembles, sweats and waves a white flag. Flag = safe to wreck. No flag = still hurts.
- Every power destroys goons; each wrecked goon drops +10% coffee (not the one that just hit her). The HUD line under the power name states its attack.

| Goon | Power | Movement | Attack |
|---|---|---|---|
| 🔨 Mallet goon | PANCAKED | double jump, fits under hangers | touch or landing shockwave (visible ring) wrecks goons + ground junk |
| 🔪 Cleaver chef | HALF OFF | auto-ducks hangers | touch slices goons |
| 🔥 Chili | EXTRA ROAST | — | touch smashes everything |
| ⚡ Eel jar | WIRED | faster, coffee magnet | lightning bolt fries goons ahead before contact |
| 🧊 Snow cone | BRAIN FREEZE | caffeine bar stops draining | touch shatters goons |
| 🍬 Gum blob | BUBBLEGUM | floaty falls | touch pops goons, airborne hits bounce her up |

- New non-power enemy: Decaf Drone, bobs up and down; jump over when low, slide under when high.

## World

- Six looping scenes, 1,500 m each: Kitchen Kerfuffle, Noodle Alley, Rooftop Rush Hour, Midnight Mega-Mart, Sugar Rush Pier and Deep Sea Diner.
- At 6,000 m: Sugar Rush Pier has a Ferris wheel, popping popcorn goons (BUBBLEGUM), bumper cars and RIDE signs.
- At 7,500 m: Deep Sea Diner has a submarine, electric jellyfish (WIRED), crabs and DIVE signs.
- Scripted opening: hop → gap → first goon → goon mob, so a hit on the first goon turns the mob into a coffee buffet
- A goon pattern is often followed by a mob for the same reason
- Patterns: hop, duck (+trailing obstacle), gap, goon, mob, drone, combo, island pits, wall run with fans, cliff drop, stairs

## Pause and progress

- Pause shows the shared panel: big play button, house button, Save, Load. The game freezes behind it; the tab losing focus or hiding pauses it too, and it stays paused until play is pressed.
- The progress record holds the best distance. `jitters_best` stays the source of truth: a loaded value (from file or hub backup) only ever raises it. Written on pause, on hide/close, on the house button and every 8 s while playing.
- Save downloads `jitters-progress.json`; Load reads such a file and ignores anything else. There is no New button: the only record is a best score that a lower run can never lower.
- The sound setting lives in `jt_mute` on the same origin.
- The house button reuses the hub tab named `dash-hub` or opens one; the game tab keeps its run.

## Files

- `index.html` — page shell, buttons, PWA links
- `css/style.css` — layout, local `@font-face` rules, sound and pause buttons
- `js/core.js` — canvas, drawing helpers, input, WebAudio sfx and music, particles
- `js/girl.js` — character rig and all poses
- `js/world.js` — powers table, track generation, backgrounds, blocks, obstacles, enemies, cups
- `js/scenes.js` — pier and reef art, local goons and hazards
- `js/worker.js` — renders backgrounds and scene wipes using OffscreenCanvas. Serve over HTTP(S). One frame can be pending; unsupported browsers and stale frames use the same drawing functions on the main thread
- `js/game.js` — physics, abilities, camera, HUD, screens, worker coordination, loop, `Dash.init`
- `js/dash.js` — the collection's shared pause/progress panel (identical copy)
- `fonts/` — Bangers and Fredoka Bold woff2 with their SIL OFL licenses
- `icons/` — favicon.svg, icon-192.png, icon-512.png (also maskable), apple-touch-icon.png

## Storage keys

- `dash:jitters` — progress record for the hub and pause panel
- `jitters_best` — best distance in metres (kept from the standalone original; it is the source)
- `jt_mute` — `1` when muted

## Offline

- No external requests: fonts are bundled (Bangers, Fredoka Bold, both SIL OFL), music and sfx are synthesised, every picture is drawn by code.
- The service worker (`jt-` cache prefix) caches the game on the first online visit and serves it with a network-first, 4 s timeout policy like most games here.
- Registering needs http(s). Opened from `file://` the game still runs, without caching and with the house button pointing at `../index.html`.

## Not done yet

- Play-test recovery timing across all six scenes and compare worker performance on desktop and mobile; these changes have not been benchmarked.
- No variable jump height. Portrait phones get a letterboxed view; landscape is the intended layout.
- Firefox for Android draws canvases on the CPU and may run slowly; no resolution fallback was added here yet.
