# Rosie Dash

A 480×270 pixel auto-runner on a single canvas, scaled with hard pixels. Everything on screen is drawn procedurally in code; no libraries, no image assets and no backend. The app icons under `images/` and `icons/` are the only bundled bitmaps. Open `index.html` without parameters; sound and fullscreen buttons are on the title screen.

## Files

- `js/dash.js` defines the minimal `Dash` API (`isOpen`, `pause`, `resume`, `toggle`, `init`) used by an embedding games hub to pause the game and restore the saved best score from the `dash:rosie` slot.
- `js/art.js` holds the `arcade` painter factory — raster primitives (polygons, stars, palms), the coastline scenery and the illustrated title scene with the animated mascot, lettering and menu — plus `spectacle`, the scripted-sequence painter used by the draw loop.
- `js/game.js` contains the engine and gameplay: procedural world generation, character rig, synthesized WebAudio sound, collisions, scoring, input, pause overlay and stage flow.

## Controls

- Space, Enter, Up or W: start and jump. Down or S: slide.
- X, J, K, Z, Left Ctrl or Left Shift, right click: shoot. On touch, the left area shoots in its upper half and slides in its lower half; other taps jump.
- M: mute. P or Escape: pause. F: fullscreen.

The best score is kept in `localStorage` (`rosieBest`). `sw.js` precaches the game for offline use over HTTPS or localhost.
