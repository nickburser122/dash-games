# Munch Party

Offline, dependency-free, native JavaScript party game pack for small kids (ages 4–6). Five silly two-button mini games, pink team against blue team, 1 player vs CPU or 2 players on one keyboard, playable one by one or as a five-game Party Cup.

## Run
Offline once opened over http(s): `sw.js` is network first with a 4 s timeout and a cache fallback, cache name `munch-v4`. The only thing stored in `localStorage` is the progress record `dash:munch` (see Storage).

Open `index.html` in any modern browser. No network, CDN, images or fonts are loaded: all sprites, fields, text and sound are generated in code. Text is drawn from a built-in 5x7 pixel font (letters, digits and a few signs) and no pixel is read back from the canvas, so browsers that limit font measuring or canvas readback, such as Brave with fingerprinting protection, show the same screens as any other.
`index.html#0` … `index.html#6` opens the menu with that card already selected (0–4 games, 5–6 cups).

## Files
- `index.html` – page, canvas, CRT scanline overlay, service worker registration
- `js/dash.js` – shared pause panel, autosave and hub link (identical in every game folder)
- `js/game.js` – everything else
- `sw.js`, `manifest.webmanifest`, `icons/` – offline cache and install support
- `t.html` – two games side by side for a visual check (development only)

## Games
- MUNCH BALL – two animals per team bash a gumball into the other side's hungry monster. First to 5.
- ZOOMY RACE – Kitty and Foxy auto-run to the finish line. Jump logs, bounce on mushrooms, wade through mud, hit flashing speed strips for a rocket boost, grab mystery boxes, Zoom into the rival to bonk them or land on their head to squish them. Trees scroll by in the background. First to 3 races.
- BEAR BUMP – each rider sits on a bear on a slippery ice floe that drifts, tips like a seesaw and keeps shrinking. Zoom to ram, Jump to dodge and stomp, and hop over the penguin that slides across the ice and sends bears flying. Whoever splashes loses the round. First to 3.
- BALLOON POP – both animals float above the clouds on two balloons. Jump flaps upward (hold to keep flapping), Zoom dashes straight at the rival's balloons. Bump into their balloons to pop one; lose both and you tumble into the clouds. The grumpy thunder cloud near the top zaps anyone who hides up there. First to 3.
- SPLAT DASH – runners paint the floor in their colour just by running. Landing from a Jump makes a big splat, Zoom paints a long stripe and bonks the rival, landing on their head squishes them. A rain cloud washes paint away. After 20 seconds the team with more floor wins the round (a tie keeps going until someone leads). First to 3.

## Party Cup (tournament)
Plays all five games in a row.
- CUP: WIN 3 GAMES – the first team to win three games takes the cup (it can end after three games).
- CUP: MOST POINTS – all five games are played and every point is added up. The last game counts triple to keep a comeback possible. A tie goes to the winner of the last game.
- The running cup score is shown next to the MENU button. After each game any button (or an 8 second wait) starts the next one.

## Mystery boxes (race, bears, balloons, paint)
BIG (giant and heavy, wider paint), TINY (small and light), ZOOM (rocket), BRRR (frozen in an ice cube), SWAP (trade places). In the race the leader gets more bad surprises and the one behind more good ones.

## Controls (same in every game)
| | Jump | Zoom |
|---|---|---|
| Pink | A or W | S or D |
| Blue | K, Up or Left | L, Down or Right |
| Mouse | Left click | Right click |

- In 2 players the mouse plays Blue. In 1 player the mouse and every key play Pink.
- Menu: A = next choice (five games, then the two cups), K = 1 or 2 players, S / L / Enter / Space = start, 1 or 2 = start with that many players, or click a card and then a player panel.
- Pause: `P`, `Esc`, or the PAUSE button at the top centre. The game freezes and the pause panel shows a play button, a house button and Save, Load and New buttons. Play, `P`, `Esc`, `Enter` or `Space` resume; other keys and taps do nothing.
- A game also pauses by itself when the tab is hidden or the window loses focus, and stays paused until play is pressed. The menu does not pause.
- Leave a match for the menu at any time: Backspace, or click / tap the MENU button below PAUSE. The match is abandoned.
- Open the Dash Games hub: the house button in the pause panel, or the HUB button at the top left of the menu. The hub opens in its own tab and this tab keeps the match. If the browser blocks the pop-up, the pause panel opens instead.
- M: mute, F: fullscreen.
- Touch: left half of the screen is Pink, right half is Blue; lower half jumps, upper half zooms.
- After a match or a cup any button returns to the menu.

## Look and feel
- Soft multi-tone shading on every sprite, squash and stretch on jumps and landings, head wiggles when cheering, drooping heads when losing.
- Ghost trails on Zoom, sparkle particles, shock rings on big hits, fluttering confetti, bouncy pop-in titles, a squashing gumball.
- Birds, fireflies and snow in the background, animated waves under the ice floe, a bouncy cloud floor, paint splashes and rain, iris wipe between scenes, golden trophy for the cup winner.

## Kid-friendly design
- Characters move on their own; buttons only trigger the fun moves and can be held down.
- The menu shows a live CPU vs CPU demo of the selected game (the cups cycle through all five).
- Race: the runner behind speeds up and is never left off screen.
- Bears: bears step back from the edge by themselves; only bumps, slides, the penguin and tilting throw them off.
- Balloons: the cloud floor bounces you back up as long as one balloon is left.
- Paint: runners head for unpainted or rival floor by themselves.
- The CPU eases off when it is ahead.

## Storage
- `localStorage` key `dash:munch` holds a checkpoint of a match in progress: game, one or two players, round, score and Party Cup standings. It is written on pause, when the tab is hidden or closed, and every 8 s while playing, and removed when the match ends or you leave to the menu.
- On a reload the match is back on a fresh kickoff with the same score, paused. Positions, items and the clock are not kept. Between rounds of a Party Cup the checkpoint is the start of the next round.
- Pause panel: Save writes `munch-progress.json`, Load reads one, New (two taps) deletes the record and reloads to the menu. The hub can save and load all games at once.

## Not implemented
- Character selection, difficulty setting, best scores. A match is saved only as a checkpoint, not frame by frame.
- The Most Points cup no longer guarantees that the last game alone can overturn any lead.

## Change log: hub tabs, real pause, progress
- New `js/dash.js`, listed in `ASSETS`; cache name `munch-v3` → `munch-v4`
- Real pause: `P` / `Esc` and a PAUSE button; `Esc` no longer leaves the match
- The canvas PAUSED screen is removed; the shared panel replaces it
