# Robo Rush

A 32-bit-style endless runner through a stormy factory district. Open `index.html` to play. `js/game.js` draws the low-resolution pixel art, sprites, rain, parallax factories and effects on canvas, and synthesizes the chiptune and sound effects with Web Audio. The game has no backend or image assets. The pixel font (Press Start 2P, SIL OFL) is served from `fonts/`, with a monospace fallback.

## Bosses

Five bosses take turns, and each full rotation raises their level (MK1, MK2, MK3).

| Boss | Style | Attacks |
| --- | --- | --- |
| Foundry Titan | Hovering gunship | Aimed fan, ground wave, hover swarm, missiles |
| Volt Knight | Leaping robot duelist | Hop with aimed buster burst, lunge with ground wave, high jump with arcing bolts, hopper bots |
| Iron Crawler | Heavy tank | Lobbed shells, low vulcan burst, walker squad, ground wave with a high missile |
| Sun Moth | Golden mechanical moth | Rippling purple fans, diving Kites and Prism guards |
| King Clamp | Crowned crab machine | Double-wave landings, accelerating Wheels and bouncing volleys |

The first boss arrives at 650 m, the next ones 700 m after each kill. Below 40% health a boss smokes and attacks faster.

A boss never shares the screen with a transformation. It waits while a Jet, Flip, Mech or Train pickup is still on the track and while a transformation is running, and no transformation pickup spawns during a boss fight.

`b.html` shows the original trio. `b.html?new` shows the two additions.

## Controls

| Action | Keyboard | Touch or mouse |
| --- | --- | --- |
| Start / retry | Space, Up, or W | Tap or click the game |
| Jump / double jump | Space, Up, or W | JUMP, or the left side |
| Title difficulty | Left for Easy, Right for Normal | Select Easy or Normal |
| Mega Blast | Hold Q until full, release to launch | Hold CHARGE until full, release to launch |
| Fire | S, Down, or J (hold to fire repeatedly) | FIRE, or hold the right side |
| Jet Strike | Up or W climbs, Down or S dives, the cannon fires by itself, Q controls Mega Blast | Hold JUMP to climb, let go to sink, CHARGE for Mega Blast |
| Dash | D, Right, or K | DASH |
| Slash | A, Left, or L | CUT |
| Pause / resume | Esc or P | Pause button. The pause panel has a play button; tapping the game does not resume |
| Parent menu | House button in pause panel | Opens the parent path in another tab; no separate game hub is bundled |
| Mute | M | Sound button |

Release jump early for a short hop. Jump near a crane hook to grapple automatically; press jump again to let go when the swing is far enough along. Dash through purple lasers, shields, riot bots, Prisms and purple shots. White chevrons mark dashable obstacles. Slash striped gates or deflect incoming shots. Charge from empty in 1.4 seconds or collect cyan chips. Partial charge is retained; tap Q or CHARGE when already full. Rapid fire never spends the charge. Pink pickups recover energy.

## Runs

- Easy defaults to 14 energy segments. Normal has four. Retries retain the selection. The high score is shared. Turbine Bay appears at 500 m, then repeats every five sectors. The opening encounters introduce common obstacles before the procedural runner ramps up. Every 500 m changes the sector palette and adds 250 points.
- Pickups cycle through Jet Strike (hold jump to climb), Gravity Flip (run on the ceiling), Mech Armor (three armor hits and a heavier cannon), and the Rush Train (jump into the red handle for a six-second ride that smashes obstacles).
- Losing focus or hiding the tab pauses the run, clears held inputs and shows the pause panel until play is pressed. The game reduces full-screen flashes and disables screen shake when the device requests reduced motion.
- A completed run saves its best score under the existing `localStorage` key `roborush_best`, per browser and site origin. The game works even if storage is unavailable.
- The same best score is written as the progress record `dash:robo` (`{best}`). The pause panel can Save it to `robo-progress.json` and Load it back; a loaded score only ever raises the best score. The hub can save and load all games at once. There is no mid-run save.

## Fairness rules

- Two dash-only hazards (lasers, shields) are never closer than the distance the robot covers during one dash cooldown, even after a late dash at low speed. A hazard that would break this becomes a striped gate.
- Boss fights and transformations do not overlap (see Bosses).
- Every hit gives 1.5 s of invulnerability, and every mode change clears the hazards that belong to the old mode.

## Enemies

- **Wheel** accelerates near the robot. Shoot early or cut it.
- **Kite** dives to cannon height. Shoot it as it levels off.
- **Prism** floats over the floor. Dash through its purple shell or shoot it three times.
- **Hornet swarm** (orange flyers, from 180 m): fast waves that weave up and down. Shoot or slash them.
- **Hopper** (green spring bot, from 120 m): jumps toward you when close. Shoot it before it lands, or stomp it.
- **Riot bot** (from 260 m): carries a laser shield in front, so shots bounce off. Dash through to break it, or slash it.
- **Bomber** (flying, from 420 m): drops bombs that explode on the deck. Dodge the blast, then jump up to shoot or slash it.
- **Foundry Titan boss** (first at 650 m): a flying fortress with a health bar. It cycles through a five-shot spread, ground shockwaves (jump them), hornet waves, and missile volleys. Each new Mk is tougher. Beating it heals you and drops a perk.
- The original walkers, drones, barrels, gates, lasers, shields, missiles, gunships and tanks are still here. Every threat can be handled with more than one tool.

## Perks (20 s each, they stack)

- **Dash Strike** (purple): dashes destroy any enemy you can cut, and the cooldown drops from 0.5 s to 0.32 s. A dash kill resets the cooldown.
- **Plasma Blade** (gold): slashes reach farther, hit harder, and throw a piercing energy wave.
- **Spread Shot** (green): every shot adds two angled bullets.
- Perk orbs show up about every 480 m, and the boss drops one too.
- **Combo**: chaining kills raises a score multiplier up to x5. Taking a hit resets it.

## Rendering and performance

The robot runs forward automatically; WASD and arrow keys trigger actions rather than movement. Space and the original J/K/L bindings still work.

`js/backdrop.js` pre-renders, in a dedicated Web Worker using `OffscreenCanvas`, each sector's sky plus the far skyline and mid factory parallax strips. That means about 40 buildings and their windows are no longer redrawn every frame. Only the animated smoke, flares and cranes are drawn live. It transfers them as `ImageBitmap`s and caches them at the current canvas size. Gameplay, input, sound, and the initial sky don't wait on the worker. Unsupported or blocked workers fall back to the same renderer on the main thread; resize invalidates the cache. The fixed-step gameplay loop reuses active object lists and caps the particle count. This is a browser Web Worker, not a service worker or a hosted Cloudflare Worker.

## Art pass

The look aims at late-arcade pixel art rather than flat silhouettes. Everything is still drawn in code; there are no image files.

- **Sky** (`js/backdrop.js`): dithered gradient, sun with glow rings, sparkle stars, clouds lit from below, two mountain ridges and horizon haze. Sectors 1 and 2 use brighter sunset and aurora palettes.
- **Scenery**: three parallax layers with a lit side, a shadow side, glowing windows, flare stacks and two-tone smoke. The deck has bevelled plates, rivets, wet reflections, grates, pipes and rain splashes.
- **Lighting**: additive glows on lamps, lasers, lava, pickups, shots, explosions and the cannon muzzle; contact shadows shrink as the robot or a drone leaves the floor.
- **Robot**: larger shaded head with big eyes, cheeks and a smile, a heart core, a belt, boots, and an antenna that trails behind the motion. The head bobs a beat after the body, the eyes blink, squint during dashes and flips, and cross when hit.
- **Effects**: outlined fireballs that cool into rising smoke, shock rings, sparks and more debris. Panels have gradient fills and coloured frames, and the title letters ride a wave.

The art-pass block near the end of `js/game.js` holds the current `bg`, `ground`, `smoke`, `pose`, `boom` and `panel`. The six earlier copies of those functions never ran, because the later declarations replace them, and they were removed. Enemy sprites, controls, rules and difficulty are unchanged.

## Verification

`t.html` runs a longer automated simulation plus focused browser checks for keyboard and touch input, pause, mute state, attacks, grapple, pickups, transformations, sector changes, game over, and retry. Results appear in the browser console. Use `t.html?fallback` to disable the worker and check the local rendering path. The QA page does not write to the saved score. The main entry is `index.html`.

## Offline

- `sw.js`, `manifest.webmanifest`, `images/` and `fonts/` make the game installable and playable with no connection. The game makes no third-party requests.
- `sw.js` is network-first (4 s timeout) and falls back to its own cache `rr-v7`. It only deletes caches whose names start with `rr-`, so other apps on the same origin keep theirs.
- The game has to be opened once online before it works offline. The service worker is registered only on http(s), not from `file://`.
- The icons are the supplied robot artwork. No public deployment URL is configured. Next: run the updated QA pages and playtest on the child's touch device.

## Change log: hub tabs, real pause, progress
- New `js/dash.js` (also loaded by `t.html` and `b.html`), listed in `ASSETS`; cache name `rr-v5` → `rr-v6`
- The canvas pause text and dim are gone; the shared pause panel replaces them.
