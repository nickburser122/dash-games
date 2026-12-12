# Sister Dash!

Standalone adaptation of [Sister Dash](https://github.com/nickburser122/dash-games/tree/main/sister-dash). Serve `index.html` at the project root. No build or third-party requests. No public deployment yet. This standalone edition excludes the hub, unrelated games and PWA integration.

The four original SVG worlds and rigged characters are retained. `js/worker.js` generates biome-weighted combinations including launch gaps, ground/air coin paths, tunnels, chomper packs and wall runs. `js/game.js` runs gameplay, procedural music, three pursuit events, gold rushes and sister-specific star effects. Switch during a star to change power. Flutter attracts coins, Mighty pulses shockwaves, Zippy accelerates and doubles coin value.

Tap or Space to jump. Hold Action, S, down arrow or right mouse for special moves. Portraits/1–3 switch sisters. P/Esc pauses, M mutes. The question mark on the title screen explains play. Hits reset the scoring streak; hearts refill at zero with no restart. Best streak and sound setting use localStorage `dash:sister` (`best`, `snd`) on the current origin. Pause offers JSON save/load. No server or account. Bungee license: fonts/OFL.txt.

Aurora Peaks is the second of six environments at 7600. Ember Caldera follows at 15200 with lava falls, basalt columns and alternating boar, diving bat and spiked roller formations. Follow the high coin arcs over ground enemies and slide under bats and owls.

Chases rotate through Scrapzilla (constant pressure), Nightwing (diving bursts), Turbo Rex (accelerating pressure, bonus lead for smashing), then Gold Rush. Stay ahead for seven seconds: coins restore 4 lead, smashes 11 or 18 and hits cost 40. A catch ends the streak with a knockdown and automatic recovery. Escape earns 25 or 60 for a clean chase.

Scenery uses separately transformed SVG sheets, cached gradients and two overlapping ambient light layers. `bench.html` logs median and p95 frame intervals for the 35 frames before and during each fade. Headless runs showed slow outliers; hardware testing remains necessary.

The generator returns a checkpoint with each batch for deterministic local continuation on worker failure. The game pools particle shapes, sizes ground layers to the viewport, prepares upcoming scenery during idle time where supported, and stops frame scheduling while paused or hidden.

`bench.html` runs autoplay and prints two frame timing samples in the browser console after about 28 seconds, first without then with compositor hints. The samples span different terrain and are not a controlled comparison. Remaining checks: benchmark on low-end devices, compare the four original worlds against upstream in multiple browsers, and playtest keyboard and touch timing.