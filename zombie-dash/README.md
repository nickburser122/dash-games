# Zombie Dash

One-button endless runner for a small child. A zombie girl runs through eleven worlds, turns people into her army and wrecks everything in the way. Copied from `nickburser122/dash-games` (`zombie-dash/`) as a single standalone game.

## Rules
- The girl can never be hurt and the run never ends.
- The army takes the hits. Enemies bounce off the girl, then plough through the zombies behind her.
- Many lost zombies come back as dizzy people who can be caught again.

## Controls
- Tap, click, Space or Arrow Up: jump, tap again in the air for a flip
- During powers, bosses and the giant boot: tap for the special action
- `P` or `Esc`: pause. `M`: sound

## Set pieces
- Tower: smash through the ground floor and it drops floor by floor
- Bowling ball: rolls through the army for a strike. Land on it from a high jump to break it
- Stampede: a crowd of 30 people runs from the army
- Big Boot: stomps the army flat. Tap when `TAP!` shows to kick it over
- Party Bus: crumples against the girl and its passengers join the army
- Shops and houses along the road can be smashed, plus fruit carts, lamp posts, phone boxes and gumball machines

## Animation
- People flip through the air and turn into zombies halfway
- Lost zombies: bounce, rocket, balloon, thrown at the screen, backwards tumble, squashed flat, parachute
- Big Belly: springy inflation, jiggle, swallowed lumps, stretching mouth, puffed cheeks, wobble before the burp

## Files
- `index.html`: page and buttons
- `js/game.js`: game logic and drawing
- `js/main.js`: input, sound, music, worker start
- `js/worker.js`: runs the game off the main thread
- `js/dash.js`: pause panel and saves
- `sw.js`, `manifest.webmanifest`, `images/`, `fonts/`: install, offline, icons, font

`game.stage(name)` starts a set piece (`tower`, `bowl`, `parade`, `boot`, `bus`), `game.dev(world, power)` starts a power, `game.sim(frames, tapChance)` runs the game without a screen. They are for testing only.

## Storage
`localStorage` only: `dash:zombie` (world, army size, stars) and `zd_mute`. No server data.

## Status
- Not deployed, no public URL
- Not tried on a real phone, and sound was not listened to
- Ideas: best-army record, more set pieces, a kick animation for the girl
