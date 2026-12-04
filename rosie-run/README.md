# Rosie Run - The Great Escape

Pixel-art auto-runner. You jump, slide and shoot through three locations and escape chases (air raid, helicopter, jeep, earthquake, boulder). Two code files (`index.html`, `js/game.js`) plus a service worker and icons. No CDN, no libraries, no sound files, no fonts. Internal resolution 480x270, scaled with hard pixels.

## Entry
- `index.html` loads `js/dash.js` (shared pause panel, autosave and hub link, identical in every game folder) and `js/game.js`. No URL parameters.
- Storage: `localStorage` key `rosieBest` (best score), mirrored in the progress record `dash:rosie` (`{best}`). The pause panel can Save it to `rosie-progress.json` and Load it back; a loaded score only ever raises the best score. The hub can save and load all games at once. There is no mid-run save.
- `sw.js`: network first with a 4 s timeout, cache fallback. Cache name `rosie-v6`; bump the suffix when files are removed.
- `icons/` and `manifest.webmanifest` make the game installable.

## Controls
- Space / Up / W / Enter / tap / click: jump, double jump, climb boost, leave zipline or hook
- Down / S (touch: lower left): slide, fast fall
- X / J / K / Z / Ctrl / Shift / right click (touch: upper left): shoot (auto aim)
- P / Esc / pause icon: pause and show the pause panel (play, house, Save, Load). Auto-pauses when the tab is hidden or the window loses focus, and stays paused until play is pressed.
- M mute, F fullscreen
- MENU button (title and game over), and the house button in the pause panel: open the game list in its own tab. This tab keeps its state. If the browser blocks the pop-up, the pause panel opens and its house button works as a normal link.
- Before the first tap the game plays itself behind the title and changes location every 5 chunks, so the title screen shows all three.

## Locations (`TH`, in order, looping)
1. **Pirate cove at dawn**: banded dawn sky, half-risen sun, sea with a sun path and moving glints, islands and headlands, galleons (`ship`) that bob with billowing sails and a waving black flag, palms and ruins, sandstone walls with a plank walkway.
2. **Jungle, early morning**: misty peaks, canopy hills, war wreckage, trees with vines, ziggurat, mossy stone with grass and hanging vines.
3. **Château on fire at dusk**: night sky going to ember orange, moon, the château (`chateau`) with towers, cone roofs, a great hall, burning windows and roofs (`flame`), smoke columns, burning firs, rising embers, grey stone with crimson creeper.

Location changes cross-fade over about 4.5 s: the old background is drawn to an offscreen canvas and blended with a smoothstep curve, and the fog and foreground layer fade with it. The fade starts before the first platform of the new location so its midpoint lands on the seam. In play a change comes every 12 chunks.

## Lighting
- Removed: the moving sun shafts, the soft-light colour grade, the one pixel rim light and core shadow that shimmered on every animated sprite, the sky flak flashes and distant explosion flashes, the sun rays and striped sun.
- Kept, toned down: vertical light to shadow tint per location on lit sprites (`lit`), outline, glows at 60 %, vignette at .3, bottom fog at .55, screen flash capped at .3, slower and fainter low-health pulse, fainter speed lines and searchlights.
- Sky is a banded gradient with checker-dithered band edges instead of full-screen Bayer noise.

## Sprites and animation
- Hero rig, troopers, tank, helicopter, crates and hazards are the same sprites as before; they now read through their own three-tone palettes plus the location tint. Troopers breathe when idle.
- Ambient motion: ship bob, sails, flags, sea glints, flames, smoke, embers, palms, torches.

## Set pieces and hazards
Air raid, helicopter gunship, jeep chase with tank, earthquake, rolling boulder; troopers (rifle, sabre, bazooka, gun nest), drones, spikes, barrier, rocks, crates, barrels; zipline and grapple hook. Unchanged.

## Not done / next steps
- Hero and enemy sprites were not redrawn; only their shading pipeline changed.
- The cove still uses the brick wall routine (sandstone) rather than ship hull planks.
- Not play tested on a phone.
- `canvas[data-th]` holds the index of the location currently shown, used for screenshots.

## Change log: hub tabs, real pause, progress
- New `js/dash.js`, listed in `ASSETS`; the canvas PAUSED screen is removed, the shared panel replaces it
- Cache name `rosie-v5` → `rosie-v6`
