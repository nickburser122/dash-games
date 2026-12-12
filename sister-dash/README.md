# Sister Dash!

Standalone adaptation of [Sister Dash](https://github.com/nickburser122/dash-games/tree/main/sister-dash). Serve `index.html` at the project root. No build or third-party requests. No public deployment yet. `original.md` describes upstream, including hub and PWA features not included here.

The four original SVG worlds and rigged characters are retained. `js/worker.js` generates biome-weighted combinations including launch gaps, ground/air coin paths, tunnels, chomper packs and wall runs. `js/game.js` runs gameplay, procedural music, Scrapzilla chases (+40 for no damage), gold rushes and sister-specific star effects. Switch during a star to change power. Flutter attracts coins, Mighty pulses shockwaves, Zippy accelerates and doubles coin value.

Tap or Space to jump. Hold Action, S, down arrow or right mouse for special moves. Portraits/1–3 switch sisters. P/Esc pauses, M mutes. The question mark on the title screen explains play. Hits reset the scoring streak; hearts refill at zero with no restart. Best streak and sound setting use localStorage `dash:sister` (`best`, `snd`) on the current origin. Pause offers JSON save/load. No server or account. Bungee license: fonts/OFL.txt.

Next: playtest the obstacle timing and audio balance across keyboard and touch devices, especially portrait mode.