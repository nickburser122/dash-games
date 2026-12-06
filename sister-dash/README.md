# Sister Dash!

Fast endless side-scrolling runner for kids, pure SVG + vanilla JS. Three sisters share one run; swap between them to beat each obstacle. There is no game over: running out of hearts knocks the sister down for a moment, then the run continues from the same spot.

## Entry
- `index.html` - page shell: the SVG stage, HUD, sister picker, touch pads and the title screen
- `js/dash.js` - shared pause panel, autosave and hub link (identical in every game folder)
- `js/rig.js` - skeleton rig, `js/kids.js` - character art, `js/moves.js` - animation poses, `js/play.js` - player physics
- `js/worker.js` - scenery paths and level generator (Web Worker with main-thread fallback)
- `js/game.js` - game loop, world rendering, enemies, collisions, HUD, input, audio
- `css/style.css` - layout, UI and lighting overlays
- `manifest.webmanifest`, `sw.js`, `icons/` - install to the home screen and play offline
- `fonts/` - Bungee (latin) served locally, no external requests

## Controls
- Jump: green button, tap the scene, left click, Space / Up / W
- Action (hover, smash, grab/throw, slide): coloured button, right click (hold), Down / S / X / Shift
- Pick a sister: portraits on the left, or 1 2 3 / J K L; next / previous with Right / D, Left / A or the mouse wheel
- Pause: II button, `P` or `Esc`; the shared pause panel has the play button, the house button (opens the hub in its own tab) and Save, Load and New
- Mute: note button or `M`
- Key badges show on portraits and buttons only when a mouse or keyboard is present

## How it runs
- The world is drawn as SVG (parallax layers, four biomes with eased cross-fades, lighting, particles); the level stream is generated in `js/worker.js`, with a main-thread fallback if workers are unavailable
- Bungee is self-hosted (`fonts/bungee-latin.woff2`, font-display swap) and all scripts are `defer`, so the title screen paints before the game code executes; the page makes no third-party requests
- `sw.js` serves same-origin assets from the cache first and revalidates in the background, so repeat visits paint instantly and updates land on the next load; registered on http(s) only
- Pause, tab hide and window blur freeze the run and show the shared panel until play is pressed; held actions are released on blur
- Progress lives in `localStorage` under `dash:sister` as `{best, snd}` and is written when pausing, hiding, closing and every 8 s while playing. The old `sd-best` / `sd-snd` keys are migrated once on first load and removed

## Done
- Three playable sisters, switchable any time: Flutter (double jump, hover, coin magnet), Mighty (smash, ground pound, rock throw), Zippy (turbo tackle, slide, swim)
- Combo chain for smashes, turbo star, hearts that knock a sister down instead of ending the run
- Obstacles: spike strips and beds, bouncing tires, drones and swarms, bot gangs, rockets, crates, barrels, walls, pipes, pits, pools, launch springs
- Best coin count shown on the title screen; sound setting remembered
- Installable (PWA), offline after the first visit, no network dependencies
