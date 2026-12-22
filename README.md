# Dash Games

Nine small browser games made for children. They are demos, not finished products. They were tuned by reading code and running scripted tests, not by watching children play.

| Game | What it does, and what it does not | Network / install |
| --- | --- | --- |
| [Zombie Dash](zombie-dash/) | One-button endless runner. You grow a zombie horde through six areas and pick up random power-ups. There is no game over. Saves the area, horde size and star score, plus the sound setting. | No external requests. Installable (PWA); works offline after the first visit. |
| [Robo Rush](robot-dash/) | 32-bit-style runner with jump, dash, slash and fire, three rotating bosses and vehicle transformations. It has a crash screen and keeps a best score, which is also what a progress file holds. | No external requests. Installable (PWA); works offline after the first visit. |
| [Princess Dash](princess-dash/) | Endless platformer. Tap to jump, fly and twirl past baddies and over gaps; bubbles fire by themselves. There is no game over. Saves the heart and star counters. Speed and baddie count were lowered for young children. | No external requests. Installable (PWA); works offline after the first visit. |
| [Rosie Run](rosie-run/) | Pixel-art auto-runner. You jump, slide and shoot through three locations and escape chases. It has a game over screen and keeps a best score, which is also what a progress file holds. | No external requests. Installable (PWA); works offline after the first visit. |
| [Munch Party](munch-party/) | Five two-button mini games, pink team against blue team, against the computer or two players on one keyboard, one by one or as a Party Cup. Has a real pause. Saves the score and round of a match in progress. | No external requests. Installable (PWA); works offline after the first visit. |
| [Vampy Dash](vampy-dash/) | One-button endless vampire runner with six motion modes (run, roll, fall, fly, chase, mist), a chasing mob, power-ups and synthesised music. There is no fail screen; crashing only costs the score. Keeps a best score, which is also what a progress file holds, plus the sound setting. | No external requests. Installable (PWA); works offline after the first visit. |
| [Sister Dash](sister-dash/) | Fast SVG endless runner with three sisters sharing one run (Flutter double-jumps and hovers, Mighty smashes and throws, Zippy tackles and slides). Smashing quickly builds a combo. No game over: empty hearts knock the sister down, then the run goes on. Keeps the best coin count, which is also what a progress file holds, plus the sound setting. | No external requests. Installable (PWA); works offline after the first visit. |
| [Jitters](jitters/) | Caffeine-fuelled cartoon auto-runner and the fastest of the set. The coffee bar drains constantly; empty bar means she falls asleep and the run ends, and ten ouches end it too. Cups are placed just past the safe line on purpose, and a hit from a speech-bubble goon mutates her for ten seconds into a power. Has a game over screen. Keeps the best distance, which is also what a progress file holds, plus the sound setting. | No external requests. Installable (PWA); works offline after the first visit. |
| [Coffee Dash](coffee-dash/) | Slapstick cartoon endless runner for ages 4 to 6. The coffee meter drains constantly; at zero Wanda has about 3 seconds to find a cup before she falls asleep, and 15 hearts, with donuts giving 2 back. Running into an enemy costs a heart but grants its power (toast, bonk, squeeze, puff, zap), and at 96 coffee she goes invincible for a Coffee Frenzy. Has a game over screen. Keeps the best distance, which is also what a progress file holds, plus the sound setting. | No external requests. Installable (PWA); works offline after the first visit. |

`index.html` at the root is a hub with one illustrated button per game. Each folder has its own README.

The hub uses `arcade.css`, `stars.svg` and `skyline.svg`. Cards wrap into centred rows, with reduced-motion support. To add a game, duplicate a `.door` in `index.html`, update its folder, unique `data-g` save ID, `.tag`, illustration and unique SVG IDs, and provide game icons. The hub reads its progress list from those cards.

## Hub, tabs and pause

The hub and the games live in separate tabs, so leaving a game does not end it.

- A card on the hub opens its game in a new tab (`window.open` with the name `dash-<game>`). The hub tab stays as it is.
- If that game is already open in a tab the hub opened, the hub does not load it again. It asks the browser to show that tab, and the game keeps its state and score. If the tab did not come to the front, the hub says that the game is already open in its own tab.
- A card shows an OPEN tag while its game is open in any tab of the same browser. This uses the Web Locks API, so it needs http(s) and is not shown on `file://`.
- Pausing, in every game, shows one panel: a big play button, a house button and the Save, Load and New buttons. The game is frozen behind it. A game also pauses and shows the panel when its tab is hidden or the window loses focus, and stays paused until play is pressed.
- The house button is a link to the hub with the target `dash-hub`. If the hub tab is still open it is reused (it reloads, it keeps no state); otherwise a new hub tab opens. The game tab is not touched, so the run is still there when you come back. The hub names its own tab `dash-hub`.
- Pause keys: `P` or `Esc` in every game, and each game's pause button. In Munch Party `Esc` used to leave the match. It now pauses; `Backspace` or the MENU button leaves the match, as before.
- Munch Party had no pause button and no pause key before. It now has a PAUSE button above MENU, plus `P` and `Esc`.
- Opened from `file://`, links use `../index.html` and the hub's cards point at each game's `index.html`, because a browser would otherwise show a folder listing.
- If the browser blocks the pop-up that the in-game buttons use (the MENU or HUB button drawn on the canvas of Rosie Run and Munch Party), the pause panel opens instead, and its house button works as a normal link click.

## Progress

Each game keeps a small progress record in `localStorage` under `dash:<id>` (`zombie`, `robo`, `princess`, `rosie`, `munch`, `vampy`, `sister`, `jitters`, `coffee`) and writes it when you pause, when the tab is hidden or closed, when you press the house button, and every 8 s while you play. It is a checkpoint, not a copy of the running frame.

| Game | What the record holds | After a reload |
| --- | --- | --- |
| Zombie Dash | area, horde size, star score | Opens paused with the run started at that area and horde. Power-ups, obstacles in view and the distance are not kept |
| Robo Rush | best score | The existing `roborush_best` is the source; a loaded value only ever raises it |
| Princess Dash | heart and star counters | Counters continue |
| Rosie Run | best score | The existing `rosieBest` is the source; a loaded value only ever raises it |
| Munch Party | game, players, round, score, Party Cup standings | Opens paused on a fresh kickoff of the same game with the same score. Cleared when the match ends or you leave to the menu |
| Vampy Dash | best score | The existing `vampBest` is the source; a loaded value only ever raises it |
| Sister Dash | best coin count, sound setting | The old `sd-best` / `sd-snd` keys are migrated once into the record; a loaded best only ever raises it |
| Jitters | best distance | The existing `jitters_best` is the source; a loaded value only ever raises it |
| Coffee Dash | best distance | The existing `wanda.best` is the source; a loaded value only ever raises it |

- Pause panel, Save: downloads `<id>-progress.json`. Load: reads such a file, ignores anything else, clamps the numbers and applies it. New (Zombie Dash, Vampy Dash, Princess Dash, Munch Party, Sister Dash; two taps): deletes the record and reloads the game.
- Hub, disk button at the top right: lists which games have progress, saves all of them into `dash-games-progress.json` and loads such a file. Only game ids listed on the hub are read. A game tab that is open applies a loaded file at once and pauses.
- Files are JSON, up to 64 KB, with `app: "dash-games"`, `v: 1` and a `saves` object per game id. They are plain text and can be edited by hand.
- Records live in one browser profile on one origin. Nothing is sent anywhere. Clearing site data removes them; the file is the backup.
- Two tabs of the same game both write to the same record; the last write wins. The hub avoids opening a second copy, but a game opened from a bookmark can still be a second copy.

## Layout

```
index.html  sw.js  manifest.webmanifest  fonts/  icons/    hub
zombie-dash/  robot-dash/  princess-dash/  rosie-run/  munch-party/  vampy-dash/  sister-dash/  jitters/  coffee-dash/   one game each
vercel.json  .vercelignore
```

## Independence

- Plain static files. No build step, no framework, no shared code, no libraries.
- A game loads only files from its own folder. Fonts, and `js/dash.js`, are duplicated per folder on purpose. The `dash.js` copies of the hub-linked games (Zombie Dash, Robo Rush, Princess Dash, Munch Party, Vampy Dash, Sister Dash, Jitters and Coffee Dash) are identical; Rosie Run's copy differs slightly. If you change one, copy it to the others.
- Each game has its own service worker, scoped to its folder, and its own cache prefix: `hub-`, `zd-`, `rr-`, `pd-`, `rosie-`, `munch-`, `vd-`, `sd-`, `jt-`, `cd-`. A worker only deletes its own caches.
- `localStorage` keys are prefixed per game: `zd_mute`, `vd_mute`, `roborush_best`, `rosieBest`, `vampBest`, `jt_mute`, `jitters_best`, `wanda.best`, `wanda.muted`, and `dash:<id>` for progress (see Progress).
- Games and hub share one origin, so keep any new keys prefixed.

## Offline

- No external requests: no CDN, no Google Fonts, no analytics. Fredoka Bold (hub, Zombie Dash, Princess Dash, Vampy Dash buttons, Jitters), Press Start 2P (Robo Rush), Creepster (Vampy Dash), Bungee (Sister Dash), Bangers (Jitters) and Baloo 2 with Luckiest Guy (Coffee Dash) are bundled with their licenses (SIL OFL, Apache 2.0 for Luckiest Guy) in each `fonts/`. Rosie Run and Munch Party draw all of their text with built-in pixel fonts, so they need no font file.
- Each game, and the hub, caches itself on its first online visit. A game never opened online is not available offline.
- The hub and Sister Dash service workers serve same-origin assets from the cache first and revalidate in the background, so repeat visits paint at once and updates land on the next load. The other games are network-first with a 4 s timeout, so updates arrive on the next online load.
- They register only on http(s). Opened from `file://` the games still run, without caching.
- Safari can clear site data after a while without use. Adding the game to the Home Screen helps.

## Run locally

```
python3 -m http.server 8000
```

Open `http://localhost:8000/`.

## Deploy on Vercel

- One project, Framework Preset "Other", no build command, output directory left at root.
- `vercel.json` sets `trailingSlash`. Without it `/zombie-dash` would resolve `js/game.js` to `/js/game.js`.
- `.vercelignore` lists the test pages `robot-dash/b.html`, `robot-dash/t.html`, `zombie-dash/preview.html`, `zombie-dash/preview2.html`, `zombie-dash/smoke.html` and `munch-party/t.html`. With Git deploys they may still be published. They are harmless.
- For a separate domain per game, make one Vercel project per game from this repo with a different Root Directory each.

## Updating a game

- Replace the files in its folder. Keep `sw.js`, `manifest.webmanifest`, `icons/` and `fonts/`.
- Keep `js/dash.js` and its line in `ASSETS`. Add any new file to `ASSETS` in that `sw.js`, so it is cached on the first visit. Bump the version suffix of the cache name when files are removed.
- Do not add external URLs.

## Tested and not tested

- Tested in headless Chromium: all five pages load, service workers activate, a reload with the network off works, and no third-party request is made.
- `robot-dash/t.html` (the Robo Rush QA page) passes all checks in headless Chromium.
- Tab flow, in headless Chromium over http: the Zombie Dash, Robo Rush and Munch Party cards open their games in new tabs; the pause panel's house button reaches the hub without opening an extra tab and without reloading or navigating the game tab (a marker set in the game page survived); clicking the card of an open game opens no new tab and does not reload it; the canvas HUB button of Munch Party and the MENU button of Rosie Run do the same; a game opened directly gets a hub tab from its house button; the OPEN tag appears, and clears when the tab is closed. Over `file://` the Munch Party card, its house button and a second click on the card were checked the same way.
- Pause, in all five games: the pause key opens the panel, two screenshots 0.9 s apart are identical while paused and differ while running, the same key and the play button resume, and a simulated hidden tab (`document.hidden` overridden) pauses and stays paused when shown again.
- Progress: Save downloaded a valid file in all five games. Load applied a file in Zombie Dash, Robo Rush and Rosie Run; in Zombie Dash a malformed file and another game's file were rejected; a lower best score did not replace a higher one and junk values were ignored in Robo Rush and Rosie Run. Stored records were restored on load in Zombie Dash, Princess Dash and Munch Party (single game and Party Cup, both opening paused), and junk values in a Munch Party record were clamped. A hub backup loaded in the hub reached Zombie Dash and Munch Party tabs that were open; the hub wrote only the five known game ids. New removed the record in Princess Dash. Each game's pages and `dash.js` loaded offline from the service worker.
- Layout: the pause panel fits a 390x780 and a 740x360 touch viewport.
- Not observed: whether Chrome, Brave or Firefox bring the existing tab to the front when the hub or the house button asks. Headless Chromium has no tab bar. The pop-up call is the standard one, but this is browser behaviour.
- Not tested: Safari, iOS, Firefox, installed (standalone) windows, and Firefox for Android with these changes.
- Rosie Run was also run for two simulated minutes through every set piece (air raid, helicopter, jeep chase, earthquake, boulder) with no script errors, and loaded offline from its service worker.
- Robo Rush's `manifest.webmanifest` was linked and cached but missing from the upload. It was added.
- Rosie Run's air raid was played by a script over 12 seeded runs (see its README). It was not played by a human.
- Not tested on real iOS or Android devices, nor on Vercel itself.
- Hub, Robo Rush and Princess Dash icons are simple generated placeholders. Rosie Run's icon is cropped from its hub art. Jitters' icon and hub card art are new drawings in its own palette.
- Rosie Run was added with its own README. Its service worker was replaced to isolate its cache, and the manifest and icons were added. Two changes to its code: the HUD (score, panels, pixel-font numbers) and the air raid, where a bomb falling through you in mid-air no longer counts as a hit, because that made jumping useless against aimed bombs. Rate, aim and blast radius of the bombs are as in the upload. Its README says it was not play-tested by a human on a phone.
- Zombie Dash has two new areas (Desert Dunes, Fun Fair) and the Big Belly power. Robo Rush and Rosie Run were replaced by newer versions. Their READMEs list the changes.
- Munch Party draws its text from a built-in pixel font instead of the browser's fonts and no longer reads pixels back from the canvas. This was checked in headless Chromium with font measuring returning zero and canvas readback returning noise, to imitate Brave's fingerprinting protection. It was not run in Brave itself.
- Princess Dash was made slower and calmer (see its README, Tuning for small children). Two scripted bots, one tapping at random and one that taps when a baddie is in range, ran for 60 s each before and after: the random one went from 957 to 728 px/s and from 19% to 11% of the time dizzy, with no script errors. No child has played it.
- Firefox for Android draws canvases on the CPU and was reported to run these games at a very low frame rate. Zombie Dash and Princess Dash now draw at 1 pixel per CSS pixel there (softer picture; every other browser keeps up to 2). In a throttled phone emulation in Chromium, Princess Dash went from 8 to 21 frames per second this way. This was not run on Firefox for Android itself.
- Robo Rush and Rosie Run draw into very small canvases (at most about 560x230 and 480x270), so lowering the resolution does not help them, and no fix is known. They run at the same speed in the old and new versions in the same emulation. Rosie Run is the heavier of the two. They may stay slow on Firefox for Android.
- Comments were removed from the Robo Rush code. `robot-dash/js/game.js` still holds older versions of functions that a later block redeclares.
- Jitters was added from an outside upload ("coffee"). It was integrated rather than dropped in: the Google Fonts and jsdelivr font links were replaced with bundled Bangers and Fredoka (SIL OFL) so the collection stays free of external requests, the OffscreenCanvas painter loads Bangers from the local fonts folder, and `js/dash.js` was wired in for the shared pause panel, progress record, tab naming and hub backups. Its best distance keeps the original `jitters_best` key as the source; a loaded value only ever raises it. There is no New button (as in Robo Rush and Rosie Run: the only record is a best score a lower run cannot lower).
- Jitters was checked in headless Chromium over http: the hub loads with eight cards, the Jitters card opens the game in a new tab, no request leaves the origin, the service worker installs and serves the folder offline, a simulated hidden tab pauses the run and shows the panel, `P`/`Esc` and the pause button open the same panel, the panel's play and house buttons work, Save downloads a valid file, the best score survives a reload through the record, and the sound button persists its setting. Not play-tested by a human, and not tested on Safari, iOS or real phones.
- Coffee Dash was added from an outside upload ("Wide Awake Wanda"). It was integrated rather than dropped in, the same way as Jitters: the Google Fonts links were replaced with bundled Baloo 2 and Luckiest Guy (SIL OFL, Apache 2.0) so the collection stays free of external requests, `js/dash.js` was wired in for the shared pause panel, progress record, tab naming and hub backups, the upload's own pause screen was replaced by the shared panel, and icons and a hub card were drawn in the game's own palette. Its best distance keeps the original `wanda.best` key as the source; a loaded value only ever raises it. There is no New button (as in Robo Rush, Rosie Run and Jitters: the only record is a best score a lower run cannot lower).
- Coffee Dash was checked in headless Chromium over http: the hub loads with nine cards, the Coffee Dash card opens the game in a new tab, no request leaves the origin, both fonts load from the local folder, the service worker installs with the `cd-` cache and serves the folder offline, a run starts and reaches play mode, a simulated hidden tab opens the shared panel, `P` opens the same panel and the panel's play button resumes, the panel's house button reaches the hub in its own tab, and a `dash:coffee` record raises `wanda.best` on the next boot. Not play-tested by a human, and not tested on Safari, iOS or real phones.
