# Robo Rush

Open `robot-dash/index.html` from the Dash Games hub. The animated title, Easy/Normal selectors and Space/tap start are the default Endless entry. Sectors advance automatically every 500 m, including after the final mission. Campaign remains a separate nine-mission mode. Each boss must be beaten within 30 seconds. Earned cores affect both modes.

Jump with W, Up or Space; dash with D or Right; slash with A or Left; fire with S or Down; hold Q and release for a blast. M toggles sound. P or Escape opens the shared panel. Home opens the arcade in a named tab. Title exits the run.

`game.js`, `backdrop.js`, `campaign.js` and `js/dash.js` are the active scripts. The local best uses `roborush_best`, with `dash:robo` for hub high-score transfers. `robot_dash_cores` tracks campaign completion locally, not in the exported high score. Keep the same site origin to keep existing browser saves. No new public URL. Remaining checks: physical touch devices and full-length boss balance.
