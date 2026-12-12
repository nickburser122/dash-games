# Zombie Dash

One-button endless runner for a small child. A cute zombie girl auto-runs through a dusk city, turns everyone she touches into zombies and grows a horde. No shooting, no game over.

## Current build
Open `index.html` at the project root. No deployment or public URL configured here. Saves remain in localStorage (`dash:zombie`, data fields bi, n, pts); sound uses `zd_mute`. No server data.

The top-left location button cycles the starting area. The eight-stage loop is Zombie City → Old Victorian → Robot Future → Desert Dunes → Fun Fair → Scrap Factory → Snowy Ruins → Vampire Town. The new areas have IDs 6 and 7, preserving earlier save IDs. The first orb in either new world favors its matching transformation if not already seen this session. Vampire flaps on every tap and recruits with orbiting bats. Cyborg pulses on tap with a short recharge. The other six powers remain available. A late tap just before landing after a flip queues the next jump.

The animated title parade previews the selected skyline. Tap the play button, the scene, or press Space. The title does not advance progress. New effects include trails, landing rings and transformation sounds. Remaining checks: mobile and desktop playtesting, offline installation and the complete world loop. Older release notes below describe earlier versions.

## Entry
- `index.html` - page shell: the canvas and the sound button
- `js/main.js` - main thread: input, WebAudio sound and music, worker start-up, resize, font handoff, fallback
- `js/worker.js` - worker bridge: receives taps, resizes, pause/resume and loaded progress, sends sound events, state and progress back
- `js/dash.js` - shared pause panel, autosave and hub link (identical in every game folder)
- `js/game.js` - the game itself (logic and drawing); runs inside the worker, or on the main thread when the browser has no OffscreenCanvas
- `manifest.webmanifest`, `sw.js`, `images/` - install to the home screen and play offline
- `fonts/` - Fredoka Bold (latin) served locally, with its SIL Open Font License
- Development previews and smoke harness are omitted from this build.

## Controls
- Tap / click / Space / Arrow Up: jump (tap again in the air for a flip double jump)
- During Pounce: tap to slam down
- Speaker button (top right) or `M`: sound on/off (remembered in `localStorage` key `zd_mute`)
- Pause button (left of the speaker), `P` or `Esc`: freezes game and music and shows the pause panel: a big green play button, a round blue house button that opens the game list in its own tab (this tab keeps the run), and Save, Load and New buttons. Tapping anywhere else while paused does nothing. A pause tap within 350 ms of a jump tap is ignored, so frantic tapping cannot pause by accident
- Jump into the pink bird to shoo it away

## How it runs
- The canvas is handed to a Web Worker (`transferControlToOffscreen`), so the game loop and all drawing stay off the main thread and a busy page or slow input handling cannot make it stutter
- Taps are posted to the worker the moment they happen; sound stays on the main thread (WebAudio is not available in workers) and is driven by small events the worker posts each frame
- Music is scheduled from a main-thread timer using the worker's mirrored state (started, horde tier, power active)
- The Fredoka font is served from `fonts/fredoka-700.woff2`. The main thread fetches it and passes it to the worker as bytes, the page `@font-face` covers the main-thread fallback, and if loading fails the game uses the system font. The game makes no third-party requests
- Audio is unlocked on both `pointerdown` and `pointerup`, because iOS Safari only accepts touch release as a gesture that can start sound; where supported the audio session is set to `playback` so the iPhone silent switch does not mute the game
- Installable and offline: `sw.js` is network-first (4 s timeout, always revalidated) and falls back to its cache, so updates arrive on the next load and the game still opens with no connection. It is only registered on http(s). Cache cleanup only deletes caches whose names start with `zd-`, so other apps on the same origin keep theirs. Added to the home screen it opens fullscreen with no browser bar
- No OffscreenCanvas, worker blocked (for example opened from `file://`) or worker failed to start: the same `game.js` runs on the main thread with a fresh canvas
- Frame pacing watches for sustained slow frames and lowers the render resolution step by step (down to 60%) on weak devices; game coordinates and gameplay do not change
- Game and music pause when the tab is hidden, and the panel is shown until play is pressed

## Done
- Self-playing title screen, first tap starts
- People on the ground and hanging from balloons join the horde with a hop
- Obstacles: road barrier (-2), police officer with stop sign (-3), police car (-5); a hit flings zombies away, never ends the run
- Horde size raises speed and tiers: 5 rainbow trail, 15 crown and sparkles, 30 barriers get smashed for free; bigger horde = power orbs come more often
- Power orbs: Pounce (bouncing shockwaves), Giant (earth-shaking stomps), Tornado (sucks everything in), Party (rainbow rings, confetti, pulls everyone into the horde); powers convert police too
- Parallax city, particles, screen shake, squash and stretch
- Synthesized music and effects (WebAudio, no audio files)
- Game loop and rendering moved into a Web Worker with an opaque offscreen canvas
- Main-thread fallback, adaptive resolution, pause when hidden
- Dino ride: a purple dinosaur waits on the road about every 20 s; touching it starts a 9 s stampede that smashes every obstacle, shakes the ground and ends with a flip dismount
- Smashable street clutter (crate stacks, fire hydrants with a water fountain), denser obstacle waves during powers and rides, short slow-motion on big impacts
- Water pits: a missed jump bounces the leader back out (no fail state) and costs up to a quarter of the horde (max 4, never the last one); the lost zombies stay bobbing in the water. A clean jump makes the whole horde hop across
- Scaffold platforms over long pools with balloon kids above; one-way, with a small ledge assist, and the pool bounces the leader up onto them
- Bird that swoops down and carries off the last zombie unless the leader jumps into it
- Pause button and resume overlay, built on `setRunning` and the visibility handling; pausing also suspends the AudioContext
- `smoke.html`: mock-canvas test that drives about 18,000 frames, then renders two real frames (dino ride, pit bounce)
- Self-hosted font, iOS audio unlock, manifest, service worker, icons, favicon, share and description tags, `<noscript>` message, reduced-motion handling for the resume button

## Polish pass (power fantasy, enemies, climbing)
- Enemies: robots, witches, penguins, vampires and yetis join the cops. They arrive as gangs of 3 to 4 that run at the horde (sometimes with a bigger captain), as a giant boss (-4 on a hit, +3 zombies when beaten), and as spiky hoppers that bounce high (run under or jump over). The police car now drives at the player. Every danger shows a bouncing red `!`
- Landing on an enemy's head stomps it: it joins the horde (or gets smashed) and the leader bounces. Nothing ends the run
- Buildings: longer ramp with rainbow stripes and arrows, `WALL RUN!` call-out, short slow-motion, sparks and after-images; the horde now runs up the wall and over the roof instead of through it; windows turn into zombie faces as the leader passes, the roof flag turns green, and jumping off the roof ends in a `SUPER LANDING!` shockwave. A gang always waits behind a building, so the landing knocks it over
- Leader: dress, shoes, eye shine, a hero cape from horde size 5; after-images on flips; hearts pop out of everyone who joins; drifting clouds; bow on the counter icon
- New sounds `climb` and `gang` in `js/main.js`
- Not in the upload, so replaced: `fonts/fredoka-700.woff2` (Fredoka Bold from Fontsource, same OFL) and `manifest.webmanifest` (rewritten). `icons/favicon.svg` was not uploaded; the page uses the PNG icons

## Visual pass (sprites, action, funny losses)
- Characters: ink outline on head and body, bent knees, head bob, swinging ponytail, blinking, googly zombie pupils, two teeth, sweat drops on fleeing people, knocked-out face (X eyes, tongue, circling stars, flailing arms)
- Losing zombies is now a show, in four rotating styles: bounced forward and landing as a dizzy person who gets caught again a moment later (`GOTCHA!`), rocket into the sky with a twinkle, balloon that floats up and pops, and a zombie thrown at the screen that sticks and slides down (`SPLAT!`). About half of the lost zombies come back, so the counter swings down and up
- A hit knocks the leader into a tumble with a knocked-out face, the whole horde jumps in shock, the counter turns pink, with an impact star, short slow motion and a call-out
- Action feel: camera follows high jumps and rooftops, comic speed lines on powers, rides, impacts and hits, fast foreground bushes, glowing road edge, additive sparkle and ring particles, combo counter (`x7`) with praise words every 5 in a row
- Sky: moon with a blinking face, shooting stars
- `fonts/fredoka-700.woff2` and `manifest.webmanifest` were not in the upload and were added again; the three uploaded icons are in `images/`

## Factory, train and stakes pass
- New area `SCRAP FACTORY!` (fourth biome, now the second one you reach, about 26 s in): sawtooth factories, chimneys with smoke, cranes, barrels, sandbags, a giant gear, warm sunset palette, drifting embers, hazard-stripe road edge, molten pits. Its enemies are helmeted soldiers and hard-hat workers, a cartoon tank (replaces the car), barrel stacks with a flame (replace the barrier) and a small helicopter that grabs zombies (replaces the bird)
- Zombie Train (third ride, comes first in the rotation train, dino, unicorn): a locomotive with a zombie face lays its own rails, the horde rides in up to 4 wagons that follow the jump arc, the leader stands on the cab. Every tap also blows the horn (`CHOO CHOO!`), which pulls everything on screen into the train. Everyone caught during the ride counts as a passenger, and when the ride ends up to 15 bonus zombies join (`ALL ABOARD! +N`). No other power pays out at the end
- Stakes without a fail state: a star score under the horde counter (+10 per zombie, +25 per smashed enemy, times the multiplier). Every 8 catches without a mistake raise the multiplier, up to x9. A hit, a missed pit or a stolen zombie spills stars, takes about 12% of the score and resets the multiplier to x1. A hit now costs at least 12% of the horde (max 10) and a missed pit up to 8. The run still never ends
- Threat feel: the screen edge pulses red while an enemy is close and flashes on a hit; cops, soldiers and gang members break into a charge when the horde gets near
- Visuals for all areas: ink outlines on the new vehicles, haze between the skyline layers, ground shading
- New sound `horn` in `js/main.js`; offline cache renamed to `zd-v4`
- Checked: `smoke.html` ran its three long runs without errors (horn fired, new biome reached) and one desktop frame of `preview.html` was inspected. The horn pull, the score loss and the end-of-ride payout were not watched frame by frame, and nothing was tried on a real phone

## Depth and smoothness pass
- Shading instead of flat fills: every head and body gets a soft light from the top right and a shadow underneath, hair has a shine, and cars, crates, the dino and the train carry the same light. Hands on every character, shoes instead of dots (the leader's are pink), and zombies sway as they run
- Ink outlines added to the police car, road barrier, crates, spiky hoppers, building windows, roofs and scaffolds, so they match the characters
- Sky: horizon glow, slowly turning moon rays, a shaded moon, fuller clouds and small flocks of flapping birds
- Ground: a pre-drawn strip with drips, highlights, seams and pebbles scrolls along the road edge in each area; skyline layers are lit from above and fade into the haze; every horde member has its own ground shadow; dust puffs and foreground bushes have highlights; all text has a drop outline
- Smoothness: particles are recycled instead of created and thrown away (fewer memory pauses), the gradients that were rebuilt every frame are now built once per resize, frame time is averaged so small timer jitter no longer shows as stutter, and one failed frame can no longer stop the game loop
- On weak devices, once the adaptive resolution has stepped down, the per-character shading and moon rays switch off and the earlier flat look is used
- `manifest.webmanifest` and `fonts/fredoka-700.woff2` were again missing from the upload and were added (the font is Fredoka Bold from Fontsource, same OFL); offline cache renamed to `zd-v5`
- Checked: `smoke.html` printed OK for its three long runs, then the page hit the tool's 30 s load limit, so its two real rendered frames were not seen. One desktop frame of `preview.html` and one phone-size frame of the title screen were inspected. Frame rate was not measured and nothing was tried on a real phone

## Desert, Fun Fair and Big Belly pass
- Two new areas, six in total. Order is now City, Desert Dunes, Fun Fair, Scrap Factory, Snowy Ruins, Vampire Town, 30 s each (the first change comes about 26 s in)
- `DESERT DUNES!`: sunset sky, pyramids, mesas and rolling dunes, palms, cactus and torches in front, blowing sand, sandstone buildings, turquoise oasis pits. Enemies: mummies and cowboys, a grumpy cactus (replaces the barrier), a scorpion (replaces the car), green spiky hoppers, the vulture bird
- `FUN FAIR!`: night sky with fireworks, Ferris wheels and roller coasters, striped tents, a carousel, drop towers, balloons, stalls and lollipops, a string of blinking bulbs along the road, striped tent buildings, pink slush pits. Enemies: clowns and ringmasters, a popcorn box (barrier), a clown in a bumper car (car), pink hoppers
- New power orb `BIG BELLY!` (orange): the leader swallows her whole horde one by one and swells into a big wobbling ball, then sucks in and eats everything in front of her (people, enemies, obstacles, crates) with `NOM!` call-outs, crumbs and suction lines. Every bite makes the belly bigger. Jumping ends in a belly-flop shockwave. When the power ends she burps (`BUUURP!`) and the whole horde, plus everyone eaten, pops back out. The horde counter never drops, nothing is lost
- Power orbs are now picked at random instead of in a fixed order. The same kind never comes twice in a row, and all six kinds are guaranteed to appear within the first 10 orbs of a session (the counter restarts when the page is reloaded)
- New sounds `nom` and `burp` in `js/main.js`
- `preview.html` now opens the desert with Big Belly, `preview2.html` the Fun Fair with the train. Both are development only. `game.dev(area, power)` picks the area (0 to 5) and an optional power

## Pixel density on Firefox for Android
Everywhere else the game draws at up to 2 pixels per CSS pixel. On Firefox for Android (detected from the user agent) it draws at 1, because that browser draws canvases on the CPU and the full-resolution frame was too heavy. The picture is softer on those phones. Desktop browsers, Chrome and Brave on Android, iOS, and Firefox in "desktop site" mode are not affected.

## Storage
- No tables, no backend. In `localStorage`: the mute preference (`zd_mute`) and the progress record `dash:zombie` with `{bi, n, pts}`: area, horde size and star score. The offline file cache is `zd-v9`, created by `sw.js`.
- The record is written on pause, when the tab is hidden or closed, and every 8 s while playing. On a reload the game opens paused with that area and horde and the run already started. Power-ups, the obstacles in view and the distance run are not kept.
- Pause panel: Save writes `zombie-progress.json`, Load reads one, New (two taps) deletes the record and reloads. The hub can save and load all games at once.
- Progress comes from the game running in the worker; the main thread keeps the last value it received, so a record written at the moment of pausing can be up to a second behind and is written again 0.5 s later.

## Fixed in the last pass
- Crash on the first frame whenever the horde had fewer than 3 zombies (the game never ran)
- An obstacle took zombies away on every frame of contact instead of once
- People caught by the tornado were left floating when the power ended

## Not done / ideas
- Tapped play, sound, the pause button, the iOS audio unlock and home-screen install have not been tested on a real device yet
- Zombies can still pass through barriers when the leader gets hit
- No best-horde or best-score record; the progress record holds the current values
- More environments (forest, beach), best-horde and best-score record, a factory boss
- Not deployed yet, see Publishing

## Publishing
- Any static host works (GitHub Pages, Netlify, Cloudflare Pages). Upload everything except `smoke.html` and `preview.html`
- Use https: the service worker and installing only work on https or localhost. Paths are relative, so a sub-folder such as `user.github.io/zombie-dash/` is fine
- Optional strict headers, since nothing is loaded from other sites: `Content-Security-Policy: default-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; worker-src 'self'`
- Files change by simply overwriting them; the service worker picks up the new version on the next online load. Add new files to `ASSETS` in `sw.js` so they are available offline

## Note on game.js
- `js/game.js` was edited in the polish pass, so the earlier frozen checksum no longer applies. Record a new `sha256sum js/game.js` if you want to freeze it again

## Change log: hub tabs, real pause, progress
- New `js/dash.js`, loaded before `js/main.js`; the old `#ov` overlay and `#hm` link in `index.html` are gone, the panel replaces them
- `js/game.js`: `restore()`, `still()` and a throttled `prog` callback; `js/worker.js` handles `load`
- Cache name `zd-v8` → `zd-v9`
