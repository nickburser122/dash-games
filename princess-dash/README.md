# Princess Dash

A one-button score runner with three hearts. Open `index.html` on a static web server. No build step or remote dependencies. No published URL assigned.

## Play
Pick a starting kingdom with the arrows, then Play or Space. Tap, click or press Space to jump, tap in flight to float and again to slam. SPIN! targets a foe, NOW! grants a perfect hit, TWIRL! crosses a big gap. Pause with P or Escape. Use the sound control to mute audio.

Night Kingdom, Candy Clouds, Frost Peaks and Fairy Forest rotate every 9000 world units. Each has its own scenery and enemy mix. Speed rises from 745 to 1010 before boosts. A fall or unprotected hit costs a heart, 25% of current points, active powers and the combo. The third loss ends the run. Retry starts at zero. Each gem is worth 10 points times the chain multiplier, rising every three hits to 5×. Perfect spins can earn bubble shots instead of firing automatically.

## Spells
- Prismatic: race faster and time perfect hits to extend the sprint and score 150 times the multiplier.
- Stellara: attract pickups and release a bubble pulse with a perfect hit.
- Titania: jump and tap again to slam, clearing a wide area for bonus points.
- Sugarspell: spin enemies into cakes and jump for the high-value treat arc from perfect spins.

## Files and storage
`index.html` and `menu.css` provide the title, results and instructions. `js/world.js` generates platforms and encounters. `js/kingdom.js` draws scenery and the menu scene. `js/game.js` handles input, scoring, animation, collision and synthesized audio. `js/sim-worker.js` simulates particles with a main-thread fallback. `js/dash.js` handles pause, imports, exports and local saves.

`dash:princess` in localStorage retains lifetime gems and bopped counters plus record and muted. Best score is based on the final score after penalties. Run position and hearts do not persist. The pause panel's New command resets saved progress after confirmation. The inherited hub link expects a parent game directory. The standalone project has no separate hub.

`sw.js` caches assets under pd-v6 for offline replay after initial online use on HTTPS or localhost. Icons are in `images/`; Fredoka and its license are in `fonts/`.

Next: playtest speed, tap windows and spell balance on touch devices and keyboards. Browser and offline behavior have not been verified for this revision.
