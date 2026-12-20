# Tekton Games

One page for all eight Tekton Games — **Chronotechnia**, **Quantum Flux**, **Rogue Miners**, **The Mirrors**, **Tides of Ruin**, **Hesperia**, **Sephturica** and **Cardice**.

**Play online:** https://filip-kocho.github.io/tekton-games/

Each game is published from its own repository on GitHub Pages, so a push to a game updates the online version within a few minutes.

## Play on your own computer (works offline)

Needs [Node.js](https://nodejs.org) and [Git](https://git-scm.com).

1. Double-click **TEKTON GAMES.bat**. The first start downloads and builds the games (a few minutes); later starts first fetch the newest version of each game from GitHub, then open the hub in your browser.
2. Keep the launcher window open while you play; close it to stop the games.

**Create Desktop Shortcut.bat** adds a shortcut with the Tekton Games icon. **Build Games.bat** rebuilds every game from scratch.

## Files

| Path | What it is |
| --- | --- |
| `index.html`, `hub/` | The hub page: logo, game icons, info windows and screenshots |
| `hub/games.js` | The game list — names, stories, screenshots, web addresses and local ports |
| `tools/server.mjs` | Local server: the hub on port 4400, each game on its own port (4401–4408) |
| `tools/build-games.mjs` | Downloads the games into `games/` and builds the ones that need it |
| `tools/capture-screenshots.mjs` | Takes new screenshots for the info windows (games must be running) |
| `tools/make-logo-assets.ps1` | Makes the logo, tab icon and shortcut icon from `hub/logo-source.webp` |

© Filip Kochoski. All rights reserved.
