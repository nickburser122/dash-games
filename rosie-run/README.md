# Rosie Run – The Great Escape

Open `index.html` without parameters. Original 480×270 canvas auto-runner, scaled with hard pixels. No external libraries, fonts, audio downloads or backend. No public deployment URL configured.

## Arcade edition

`js/art.js` draws the animated title portrait, lettering, tropical scenery and raster primitives. `js/game.js` runs the existing runner, procedural platforms, character rigs, synthesized audio, scoring, collisions, effects and stage transitions. `js/dash.js` supplies the shared pause and progress panel. The illustrated title replaces the automated attract run. The game-over Menu returns to the title. The pause panel's house link expects a parent games hub, not included in this standalone copy.

The route cycles every four locations, changing every 12 chunks with a crossfade. Pirate Cove has a bright sea, galleons, swaying palms and timber docks. Emerald Jungle has a layered canopy, vines, ruins and flowering moss. Burning Château has ember-lit masonry, smoke and bats. Frostline Station has snowy rooftops, a mountain skyline, falling snow, lights and an elevated train.

Red spring bots bounce close to the ground. Yellow hornets dive and accelerate on approach. Both share the drone targeting, damage and score rules, with increased frequency at Frostline. The original troopers, drones, hazards, helicopter, jeep, boulder, earthquake and air raid sequences remain.

## Controls

- Click, tap, Space, Enter, Up or W: play, jump, double jump, climb boost or release a hook or zipline.
- Down or S, lower-left touch: slide or fast fall.
- X, J, K, Z, Ctrl, Shift, right click or upper-left touch: auto-aim shoot.
- P, Escape or pause icon: pause and manage progress. M: mute. F: fullscreen. Sound and fullscreen also have title buttons.

## Storage and offline use

Best score persists in localStorage as `rosieBest` and `dash:rosie` (`data.best`). JSON save/load only raises the best score. No mid-run saves. `manifest.webmanifest` uses the supplied icons under `images/`. `sw.js` uses the `rosie-v7` cache with network-first requests and a 4-second fallback.

## Remaining checks

Play through all four stages to tune enemy pacing and verify touch controls, fullscreen and offline behavior on devices.
