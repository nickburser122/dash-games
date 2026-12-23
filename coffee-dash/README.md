# Coffee Dash

Slapstick cartoon endless runner for children aged 4 to 6, in plain JavaScript and Canvas 2D. No libraries, build step or external requests. Copied from the `coffee-dash` folder of `nickburser122/dash-games` and expanded here as a standalone game.

Entry page: `index.html`

## Controls
- Jump: Space, Up, W, Enter, click or tap. On a double wall the same button flips sides.
- Slide: Down, S, swipe down, or the on-screen button on touch devices
- Rocket: hold jump to rise, let go to sink
- Free fall: Left and Right (or A and D), move the mouse, or drag a finger. Jump swaps sides.
- Pause: P, Escape or the pause button. Sound: M.

## Rules
- 15 hearts for the whole run. Nothing gives hearts back.
- Coffee always drains and cups are scarce. At zero, Wanda has about 3 seconds to find a cup.
- For roughly the first 600 m, a cup is placed on the path when coffee runs low. After that the help is smaller and rarer.
- 25 coffee beans, or a gift box, give a random boost.

## Worlds
The Kitchen, Coffee Works, Sunny Mesa, Teacup Town, Midnight Woods, Pancake Peaks, Snooze Clouds. They repeat. Each has its own enemies, scenery and music key.

## Set pieces
| Event | What happens |
| --- | --- |
| Rocket flight | Fly past geese and winged alarm clocks |
| Free fall | Steer down a pipe between shelves and swinging clocks |
| Alarm clock chase | A giant clock runs after Wanda until it slips on a banana |
| Coffee surf | Ride a biscuit board over sharks and croutons |
| Bounce springs | Three huge springs in a row |
| Double wall climb | From the original game |

## Enemies
| Enemy | Effect |
| --- | --- |
| Matchstick, toaster | Toasted: fires at things ahead |
| Mallet mole | Bonked: scurries low and bowls enemies over |
| Clapping crab | Squeezed: double jump |
| Pufferfish | Puffed up: float, then rocket |
| Storm cloud | Zapped: attracts coffee, zaps enemies |
| Rolling pin chef | Pancaked: very low, hold jump to glide |
| Sliding penguin | Frozen: fast sliding ice block that smashes things |
| Chicken | Runs ahead laying eggs. Touching it turns Wanda into a flapping chicken |
| Bat, sheep | Steal coffee and fly off. Jump into them to get it back |

## Boosts
Bubble (blocks one hit), Magnet, Giant Wanda, Mini Wandas

## Files
- `js/game.js`: loop, physics, set piece logic, collisions, camera, input
- `js/world.js`: level generator, difficulty, coffee supply
- `js/foes.js`: new enemies, obstacles and pickups. `js/actors.js`: original ones.
- `js/sets.js`: rocket, board, giant clock, bubble, ice
- `js/scenery.js`: seven worlds and terrain
- `js/wanda.js`: character rig, poses, faces, transformations
- `js/fx.js`, `js/hud.js`, `js/audio.js`: effects, interface, synthesized sound
- `js/dash.js`: pause panel and save files. The hub button is hidden through `solo: true` in `Dash.init`.
- `sw.js`: offline cache. Add new files to `ASSETS` and raise the cache version.

## Storage
`localStorage` only: `wanda.best`, `wanda.muted`, `dash:coffee`. Same keys as the original.

## Status
- Not deployed.
- Scripted bots played nine runs per test round through every set piece without script errors after the last fix.
- Not played by a child, and not tested on real phones or in Safari.
- Tuning: `speedAt`, `hardAt`, `drainAt` and the `owed` line in `next()`, all in `js/world.js`.
