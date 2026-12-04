# Princess Dash

One-button, unlosable endless **platformer** for a 4-year-old: real gaps you must spin across, baddies that actually bump you backwards, and a princess who constantly blows bubbles that trap enemies. Pure native JavaScript on one canvas — no libraries, no image assets, no comments.

## Entry
- `index.html` → `js/world.js` (level generator) → `js/game.js` (render + logic)
- `js/dash.js` - shared pause panel, autosave and hub link (identical in every game folder)
- `sw.js`, `manifest.webmanifest`, `icons/` - install to the home screen and play offline
- `fonts/` - Fredoka Bold (latin) served locally, with its SIL Open Font License
- `js/game.js` spawns `js/sim-worker.js` for off-thread particle physics, falling back to the main thread if workers are unavailable

## Controls (tap, click, or any key)
| Gesture | Result |
|---|---|
| Tap while a baddie shows **`NOW!`** | **Perfect Twirl** — biggest launch, +3 bonus gems, +extra combo |
| Tap while a baddie shows **`SPIN!`** | Twirl — launches it for +5 gems |
| Tap while a gap guardian shows **`TWIRL!`** | Spin-leap clear across the gap (arc, fully on screen) |
| Tap on ground | Jump |
| Tap in air (2×) | Hover on the flared dress — how you cross medium gaps |
| Tap again | Ground stomp |
| `♪` top-right | Mute / unmute |
| Pause button (left of `♪`), `P` or `Esc` | Pause. The pause panel has a big **PLAY** button, a house button that opens the game list in its own tab (this tab keeps the run), and Save, Load and New buttons. `P` or `Esc` also resume. The game also pauses when the tab is hidden and stays paused until play is pressed |

## Spin mechanic (timed, and it matters)
Every baddie in front of her grows a shrinking reticle. The ring turns **gold with a pink tension arc and the label flips to `NOW!`** in the sweet spot. Twirl too early or too late and you simply *don't* twirl — you bump into the baddie instead.

## Enemies now actually hit you
Nothing is auto-stomped. Walking or falling into a baddie while not spinning **bumps her backwards and pops her into the air** with dizzy stars, a stun and a unique reaction per enemy. She never loses health — only momentum. A short per-enemy cooldown stops repeat bumps.

| # | Enemy | Bump reaction |
|---|---|---|
| 0 | Sneezy Jelly | `ACHOO!` airborne sneeze + bubble spray |
| 1 | Boingy Mushroom | `BOING!` huge trampoline launch |
| 2 | Bumble Bee | `BUZZ OFF!` hard sideways shove |
| 3 | Silly Frog | `RIBBIT!` tongue flick, twirl = crowned prince `SMOOCH!` |
| 4 | Sleepy Snail | `BONK!`; twirl = shell bowls through others `BOWL STRIKE!` |
| 6 | Hiccup Ghost | `HIC-GUST!` pushes her back with a puff |
| 7 | Jelly Bell | `DING-DONG!` bounces her high |
| 8 | Spiky Cactus | `OUCHY SPIKES!` strongest shove |
| 9 | Snappy Crab | `SNIP SNAP!` shove |
| 5 | Bubble Guardian (in gaps) | `TWIRL!` = spin-leap; touch = `BOUNCE!` |

Only `giant` or an intentional stomp still flattens anything.

## Gaps
Three sizes: small hop, medium (jump + hover), and **big** gaps that carry a Bubble Guardian — tap its `TWIRL!` ring for a spinning leap that arcs up and over, landing safely on the far platform. Missing entirely triggers **`OOPS! TWIRL RESCUE!`**: she spins up out of the pit, gets pushed back and lands dizzy — a consequence, but never a game over.

## Bubble blower (always on)
She auto-fires a soap bubble every ~1.45s. Bubbles drift ahead and **trap any baddie they touch**, floating it away for +4 gems. No aiming required. *(No shield power-up — bubbles are offense only.)*

## Power-ups
- **Rainbow Zoom** — speed, rainbow trail, auto-collect
- **Crown Magnet** — pulls all stars/hearts/diamonds
- **Giant Princess** — 2× size, shaking footsteps, stomps flatten
- **Cake Princess** — she *becomes* a layered cake with frosting, cherry and sprinkles, and **everything she touches turns into a cake** for 8.5s (`CAKE-IFIED!`, +6 gems each)

## Art & audio
Hand-drawn ink outlines, three blending palettes (meadow → candy sunset → starry night), fairytale castles, butterflies and fireflies, expressive princess faces (giggle, dizzy, oops), grounded contact shadows, generated Web Audio comedic SFX and music.

## Tuning for small children
The first version was too fast and too busy for a four-year-old, so these values were lowered (they are plain numbers in `js/game.js` and `js/world.js`):

- Scroll speed starts at 600 and tops out at 770 (it was 660 up to 960), and the twirl speed boost is smaller.
- Platforms are longer (640 to 1,740 wide instead of 540 to 1,640) and carry fewer baddies, about one per 320 units of platform instead of one per 225, with a minimum of one.
- Big gaps with a Bubble Guardian are 22% of gaps instead of 32%. Small hops are 42% and medium gaps 36%.
- The twirl windows are wider: a baddie can be twirled from 340 units away (was 300), the perfect window is 60 to 250 (was 80 to 215), and a Bubble Guardian can be tapped from 500 units away (was 440).
- A bump stuns for 0.3 s and leaves her dizzy for 0.6 s (was 0.45 s and 0.9 s), the rescue from a missed gap is shorter, and the same baddie waits 1.5 s before it can bump again (was 1.15 s).

- Only one power-up is active at a time. Picking up a new one replaces the old one, and power-ups are placed roughly 12 to 18 s apart instead of 3 to 4 s, so they no longer stack and there are quiet stretches in between. Rainbow Zoom multiplies the speed by 1.3 (was 1.55).
- The active power-up shows as one label with a countdown bar under the gem counter.

These numbers were set from scripted test runs and have not been played by a child. If it still feels too fast, lower `600` and `170` in `upd()`; if it feels too empty, lower the `320` in `world.js`.

## Pixel density on Firefox for Android
Everywhere else the game draws at up to 2 pixels per CSS pixel. On Firefox for Android (detected from the user agent) it draws at 1, because that browser draws canvases on the CPU and the full-resolution frame was too heavy. In a throttled phone emulation in Chromium this took Princess Dash from 8 to 21 frames per second. The picture is softer on those phones. Desktop browsers, Chrome and Brave on Android, iOS, and Firefox in "desktop site" mode are not affected.

## Storage
- `localStorage` key `dash:princess` holds `{gems, bopped}`: the heart and star counters shown top left and top right. Nothing else persists. The record is written on pause, when the tab is hidden or closed, and every 8 s while playing.
- The pause panel can Save it to `princess-progress.json`, Load such a file, or start over with New (two taps; it deletes the record and reloads). The hub can save and load all games at once. The run itself (position, power-ups) is not saved.

## Offline
- The game makes no third-party requests. Fredoka Bold is loaded from `fonts/fredoka-700.woff2`, with Comic Sans MS and then the system sans-serif as fallbacks.
- `sw.js` is network-first (4 s timeout) and falls back to its own cache `pd-v5`. It only deletes caches whose names start with `pd-`, so other apps on the same origin keep theirs.
- The game has to be opened once online before it works offline. The service worker is registered only on http(s), not from `file://`.
- The icons are simple generated placeholders.

## Change log: hub tabs, real pause, progress
- New `js/dash.js`, loaded before `js/game.js`; the canvas pause screen and its MENU button are removed, the shared panel replaces them
- Cache name `pd-v4` → `pd-v5`
