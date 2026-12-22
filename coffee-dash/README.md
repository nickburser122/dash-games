# Coffee Dash

Slapstick cartoon endless runner for children aged 4 to 6, in plain JavaScript and Canvas 2D. No libraries, build step or image files. This folder is the copy wired into the Dash Games hub. It was added from an outside upload ("Wide Awake Wanda") and integrated rather than dropped in, the same way Jitters was.

Entry page: `index.html`

## Controls
- Jump: Space, Up, W, Enter, click or tap. On a double wall, the same button flips to the other side.
- Slide: Down, S, swipe down, or the on-screen button on touch devices
- Pause: P or Escape, the round pause button, or the shared Dash Games panel. Sound: M.
- Pause shows the shared Dash Games panel (play, hub, Save, Load); the game also pauses when the tab is hidden or the window loses focus

## Rules
- 15 hearts. Donuts give back 2.
- Coffee always drains. At zero, Wanda has about 3 seconds to find a cup before she falls asleep.
- Below 22: slow, heavy eyelids, floaty falls. Above 76: faster, higher jumps, cup magnet, quicker drain. At 96: Coffee Frenzy, invincible for 5.5 seconds.
- Stomping an enemy costs nothing. Running into one costs a heart and gives its power.

| Enemy | Power |
| --- | --- |
| Matchstick | Toasted: automatically fires at anything ahead |
| Mallet mole | Bonked: scurries on all fours, stays low, bowls enemies over |
| Clapping crab | Squeezed: spring body with a double jump |
| Pufferfish | Puffed up: tap repeatedly to float, then deflate as an invincible rocket |
| Storm cloud | Zapped: pulls in coffee and zaps nearby enemies |

## Files
- `js/game.js`: loop, physics, collisions, camera, input, and the `Dash.init` wiring
- `js/wanda.js`: character rig, poses, faces, transformations
- `js/world.js`: level generator, difficulty, coffee supply
- `js/actors.js`: enemies, hazards, pickups
- `js/scenery.js`: four parallax zones, terrain
- `js/fx.js`, `js/hud.js`, `js/audio.js`: effects, interface, synthesized sound and music
- `js/dash.js`: the shared hub copy (pause panel, progress record, tab naming), identical to the other games

## Integration
- The Google Fonts links of the upload were replaced with bundled Baloo 2 and Luckiest Guy (`fonts/`, licences in `fonts/OFL-baloo2.txt` and `fonts/LICENSE-luckiest-guy.txt`), so the collection stays free of external requests. Baloo 2 is one variable file covering weights 600 to 800.
- Own service worker `sw.js` and `manifest.webmanifest`, cache prefix `cd-`
- Icons (`icons/`) are new drawings in the game's own palette: ink `#2b1823`, cream `#fff3d6`, tomato `#f0482e`, yolk `#ffc93c`
- The pause screen of the upload was replaced by the shared Dash Games pause panel; the game's own pause key, pause button and auto-pause on hidden tab all go through it
- The hub card lists it with the save id `coffee`

## Storage
- `localStorage` key `wanda.best` holds the best distance and stays the source, as uploaded; the hub progress record lives under `dash:coffee` and only ever raises the best
- The sound setting is kept in `wanda.muted`

## Status
Not deployed and not yet playtested. Next step: tune `speedAt`, `hardAt` and `drainAt` in `js/world.js` with real children. Checked in headless Chromium over http: the game boots, the panel and hub flow work, and no request leaves the origin. Not play-tested by a human, and not tested on Safari, iOS or real phones.
