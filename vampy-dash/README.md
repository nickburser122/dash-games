# Vampy Dash

One-button endless vampire runner for little kids. This folder is the copy wired into the Dash Games hub.

Endless one-button vampire game in native JavaScript and Canvas, with no libraries and no image assets. Made for a small child: goofy, colourful, no fail screen.

## Entry
- `index.html` loads `js/main.js` (page side: input, Web Audio, best-score storage, worker boot) plus `js/dash.js` (shared hub integration: pause panel, save/load)
- `js/worker.js` is the engine (simulation and all canvas drawing), run in a dedicated Worker on an OffscreenCanvas
- Without OffscreenCanvas, or with `?nw` in the URL, `js/main.js` loads the same `js/worker.js` on the page, so the game is identical either way

## Controls
- Space, Arrow Up, Enter, click or tap
- Pause: round button top right, or P / Escape; opens the shared Dash Games pause panel (play, hub, Save, Load, New); auto-pauses when the tab is hidden
- Mute button top right, like the other games
- The Creepster font is bundled in `fonts/creepster.woff2` (SIL OFL, licence in `fonts/OFL-creepster.txt`); nothing is fetched from Google Fonts, so the game works offline
- Own service worker `sw.js` and `manifest.webmanifest`, cache prefix `vd-`

## Features
- Four motion states that blend into each other: RUN (jump / double jump), ROLL (gravity flip, smashes enemies), FALL (switch sides), FLY (flap through beam gaps)
- CHASE: a goofy mob (zombies and a wolf) runs behind you down a gas-lit Victorian street. Jump crates and stay low under hanging TEA signs; the mob slams into whatever you dodged. Hitting something lets them close in, two quick hits and they catch you
- MIST: you float as smoke along the same street. Tap to smoke-dash and smash doors (marked with !). Do nothing to drift through webs with a sleeping spider; dashing into a web destroys the smoke
- The title screen demo starts on CHASE, then MIST, then the older modes
- Power-ups: fire (smash everything) and lightning (heart magnet, double hearts)
- Score, streak multiplier, best score

## Look (arcade run-and-gun style)
- Thick ink outlines on every sprite and limb, drawn by the shared shape helpers
- Grit texture on ground, tower walls and a film-grain pass over the whole screen
- Layered ground with grass lip, bones and stones, rim-lit skyline, moon with a blinking face
- Cartoon fireball explosions with smoke, shock ring and coloured debris; outlined POW / BAM text; star bursts on hearts

## Light and shading (polish pass)
- One light direction, upper left, shared by everything: the moon now sits on the left to match
- Sprites get a two-tone shade crescent and a small highlight from the shared shape helpers; it stays correct on flipped, mirrored and tumbling sprites
- Ground shadows are a soft outer and a dark core, cast away from the light; the hero's shadow shrinks and fades with height
- Street lamps throw a light cone, a pool on the cobbles and a wet reflection streak
- Skylines fade into haze at the base, roofs and house fronts have a lit side, clouds have a moonlit rim, the moon has a banded halo
- Near layer: dark weeds passing at the bottom edge and drifting glow motes

## Interaction animation (polish pass)
- Obstacles flinch as the hero gets close; tomb and crate eyes follow her; zombies blink; TEA signs swing harder as she passes
- Dust kicks on jump and landing, a ring on the double jump, dust behind the chasing mob
- Smashed things throw chips in their own colour (wood, stone, pumpkin and so on)
- Collected hearts fly up into the score; hearts twinkle; a web shivers when she drifts through it

## Animation
- Zombies walk with swinging legs, hands, coloured shirts, patches and torn hems
- Tombstones have eyes; zombies, pumpkins, tombs, garlic and spiders squash and wobble
- Hero has a run bob, blinking eyes and a springy squash and stretch
- Hit-stop on smashes and crashes, smoothed frame time, soft camera follow, smooth shake

## Sound (Web Audio, all synthesised)
- Looping tune with kick, snare, hat, bass and lead; key and tempo change per mode, faster during fire
- Separate sounds for jump, double jump, landing, flip, side switch, flap, smash, crash, power-ups and mode change
- Hearts climb a scale when collected in a row
- Sound starts on the first tap or key press

## Performance
- Simulation and drawing run off the main thread; the page only handles taps, sound and storage
- Page and engine talk through small messages: `i` init, `p` press, `q` pause, `z` resize in; `ok`, `s` sound, `m` mode, `b` best out
- Resizes are applied at the start of the next frame, so the canvas never shows a cleared frame; repeated same-size resize events are skipped
- Best score is posted only when it changes; entity lists are compacted in place instead of reallocated each frame
- Resolution is capped at 2x device pixels and steps down only if frames stay slow (unchanged from before)

## Storage
- `localStorage` key `vampBest` holds the best score; the hub progress record lives under `dash:vampy` and is written through `js/dash.js` like every other game in the collection
- The sound setting is kept in `vd_mute`

## Not done
- The cartoon "walk on air, then drop" mode was requested and deliberately skipped
- Hub integration was smoke-tested in a headless browser: hub card, pause panel, Save/Load/New, offline load after the service worker, and the `?nw` main-thread fallback; the RUN, ROLL, FALL and FLY modes were not played through by hand
- Not deployed
