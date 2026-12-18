# Robot Dash

Standalone expansion of [robot-dash](https://github.com/nickburser122/dash-games/tree/main/robot-dash) from nickburser122/dash-games. Open `/index.html` on a static host. No build, game hub or external services required. No public deployment URL has been configured here.

- Campaign: nine sequential missions, each capped at 30 seconds of simulation time. A scripted sequence leads into a boss at 10.5 seconds. Replaying a cleared mission does not duplicate its upgrade.
- Endless: accessible immediately with earned upgrades. The last clear activates twin fire and unlocks choosing the starting world and subsequent routes at 500 m junctions outside boss fights. This is a branching endless runner, not free-roaming exploration.
- Controls: W/Up/Space jumps, D/Right dashes, A/Left cuts and reflects shots, S/Down fires, Q charges a release blast. P/Escape pauses and M toggles sound. Touch controls are on the playfield.
- Local storage: `roborush_best` is the original numeric high score. `robot_dash_cores` is a nine-bit campaign completion mask. Saves are browser- and origin-specific. Hosting on a different origin does not transfer progress.
- Files: `game.js` runs physics, rendering, sound, mission scripting and encounters. `campaign.js` manages menus, route selection and progression. `art.js` draws the title. `backdrop.js` renders parallax layers locally or in a worker. Press Start 2P license in `OFL.txt`.

Next: playtest boss timing and damage on keyboard and touch, especially late missions, and verify save/reload and route changes across a full run. The original game's development checks are not campaign acceptance tests.
