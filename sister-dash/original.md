# Sister Dash!

Fast endless side-scrolling runner for kids, pure SVG + vanilla JS. Three sisters share one run; swap between them to beat each obstacle. There is no game over: running out of hearts knocks the sister down for a moment, then the run continues from the same spot.

## Entry
- `index.html` - page shell: the SVG stage, HUD, sister picker, touch pads and the title screen
- `js/dash.js` - shared pause panel, autosave and hub link (identical in every game folder)
- `js/rig.js` - skeleton rig, `js/kids.js` - character art, `js/moves.js` - animation poses, `js/play.js` - player physics
- `js/worker.js` - scenery paths and level generator (Web Worker with main-thread fallback)
- `js/game.js` - game loop, world rendering, enemies, collisions, HUD, input, audio
- `css/style.css` - layout, UI and lighting overlays
- `manifest.webmanifest`, `sw.js`, `images/` (app icons) - install to the home screen and play offline
- `fonts/` - Bungee (latin) served locally, no external requests

## Performance
- The stage SVG, the glow and the grit overlays each sit on their own GPU layer, so the colour filter and blend modes are composited instead of repainted every frame
- Parallax scenery layers, the ground and the foreground (`.lyr`) are promoted to compositor layers and only translated while scrolling; the hint is re-applied after every resize so they are rastered at the new scale
- The distance haze between scenery layers is drawn inside the layer in front of it instead of as four separate full-screen sheets per biome; it is a purely vertical gradient, so the picture is identical while the compositor blends four fewer full-screen layers (eight fewer during a biome cross-fade)
- The sun rays rotate on their own compositor layer, so the sky is no longer repainted every frame
- The next biome is attached invisibly (opacity 0, `will-change: opacity`) about 1100 px before the switch and scrolled along with the current one, so the browser can raster its layers ahead of the cross-fade instead of during it; the hint is dropped again when the fade ends
- `bench.html` autoplays the game and logs frame times with the layer hints off and then on (`BENCH OFF` / `BENCH ON` in the console)
- Transform and opacity writes go through a per-node cache (`T` in `js/rig.js` and `js/game.js`, `K.op`), so an attribute is only touched when its value actually changes; always set a rig's or the warning sign's opacity through `K.op`, never with `setAttribute`, or the cache goes stale
- Biome backgrounds are built once, cached and pre-built on the title screen, so a biome change no longer rebuilds the scenery mid-run
- Bump `CACHE` in `sw.js` on every release, otherwise installed players keep the previous files for one more visit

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
