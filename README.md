<div align="center">

<a href="https://filip-kocho.github.io/tekton-games/"><img src=".github/assets/banner.png" alt="Tekton Games: original strategy board games, playable in your browser" width="100%"></a>

<a href="https://filip-kocho.github.io/tekton-games/"><img src="https://img.shields.io/badge/Play-in%20your%20browser-ff9d3c?style=flat-square&labelColor=1a1030" alt="Play in your browser"></a> <img src="https://img.shields.io/badge/Games-8-4b3b73?style=flat-square&labelColor=1a1030" alt="Games: 8"> <img src="https://img.shields.io/badge/Built%20with-JavaScript-4b3b73?style=flat-square&labelColor=1a1030" alt="Built with: JavaScript"> <img src="https://img.shields.io/badge/Package-ghcr.io-4b3b73?style=flat-square&labelColor=1a1030" alt="Package: ghcr.io">

**[Play now](https://filip-kocho.github.io/tekton-games/)** · [The games](#the-games) · [Run it yourself](#run-it-yourself) · [Development](#development)

</div>

## About

Tekton Games is the home of 8 original strategy board games by Filip Kochoski. One page starts them all. Each game has its own story, screenshots and explanation behind the **i** button, and every one can be played alone against the computer or together on one screen.

## The games

<table>
<tr>
<td width="50%" valign="top"><a href="https://filip-kocho.github.io/chronotechnia/"><img src="https://raw.githubusercontent.com/filip-kocho/chronotechnia/main/.github/assets/banner.png" alt="Chronotechnia" width="100%"></a><br><b>Chronotechnia</b><br>Temporal strategy on a rotating timeline.<br><sub>2–4 players · Worker placement, Engine building</sub><br><a href="https://filip-kocho.github.io/chronotechnia/">Play</a> · <a href="https://github.com/filip-kocho/chronotechnia">Source</a></td>
<td width="50%" valign="top"><a href="https://filip-kocho.github.io/Quantum-Flux/"><img src="https://raw.githubusercontent.com/filip-kocho/Quantum-Flux/main/.github/assets/banner.png" alt="Quantum Flux" width="100%"></a><br><b>Quantum Flux</b><br>Collapse quantum dice and reshape reality.<br><sub>2–4 players · Dice building, Area control</sub><br><a href="https://filip-kocho.github.io/Quantum-Flux/">Play</a> · <a href="https://github.com/filip-kocho/Quantum-Flux">Source</a></td>
</tr>
<tr>
<td width="50%" valign="top"><a href="https://filip-kocho.github.io/Rogue-Miners/RogueMiners.html"><img src="https://raw.githubusercontent.com/filip-kocho/Rogue-Miners/main/.github/assets/banner.png" alt="Rogue Miners" width="100%"></a><br><b>Rogue Miners</b><br>Mine by day, steal and sabotage by night.<br><sub>2–4 players · Worker placement, Deck building</sub><br><a href="https://filip-kocho.github.io/Rogue-Miners/RogueMiners.html">Play</a> · <a href="https://github.com/filip-kocho/Rogue-Miners">Source</a></td>
<td width="50%" valign="top"><a href="https://filip-kocho.github.io/The-Mirrors/"><img src="https://raw.githubusercontent.com/filip-kocho/The-Mirrors/main/.github/assets/banner.png" alt="The Mirrors" width="100%"></a><br><b>The Mirrors</b><br>Gothic castle quest to restore the Kaleidoscope.<br><sub>2–5 players · Semi-cooperative adventure</sub><br><a href="https://filip-kocho.github.io/The-Mirrors/">Play</a> · <a href="https://github.com/filip-kocho/The-Mirrors">Source</a></td>
</tr>
<tr>
<td width="50%" valign="top"><a href="https://filip-kocho.github.io/Tides-of-Ruin/"><img src="https://raw.githubusercontent.com/filip-kocho/Tides-of-Ruin/main/.github/assets/banner.png" alt="Tides of Ruin" width="100%"></a><br><b>Tides of Ruin</b><br>Island worker placement against the rising sea.<br><sub>2–4 players · Worker placement, Changing board</sub><br><a href="https://filip-kocho.github.io/Tides-of-Ruin/">Play</a> · <a href="https://github.com/filip-kocho/Tides-of-Ruin">Source</a></td>
<td width="50%" valign="top"><a href="https://filip-kocho.github.io/Hesperia/"><img src="https://raw.githubusercontent.com/filip-kocho/Hesperia/main/.github/assets/banner.png" alt="Hesperia" width="100%"></a><br><b>Hesperia</b><br>Explore unknown lands for golden apples.<br><sub>2–6 players · Tile laying, Exploration</sub><br><a href="https://filip-kocho.github.io/Hesperia/">Play</a> · <a href="https://github.com/filip-kocho/Hesperia">Source</a></td>
</tr>
<tr>
<td width="50%" valign="top"><a href="https://filip-kocho.github.io/Sephturica/"><img src="https://raw.githubusercontent.com/filip-kocho/Sephturica/main/.github/assets/banner.png" alt="Sephturica" width="100%"></a><br><b>Sephturica</b><br>Claim the Thrones of the Seven Nexuses.<br><sub>2–4 players · Bag building, Area control</sub><br><a href="https://filip-kocho.github.io/Sephturica/">Play</a> · <a href="https://github.com/filip-kocho/Sephturica">Source</a></td>
<td width="50%" valign="top"><a href="https://filip-kocho.github.io/cardice/"><img src="https://raw.githubusercontent.com/filip-kocho/cardice/main/.github/assets/banner.png" alt="Cardice" width="100%"></a><br><b>Cardice</b><br>Command the Ages of Power.<br><sub>1–2 players · Dice, Card strategy</sub><br><a href="https://filip-kocho.github.io/cardice/">Play</a> · <a href="https://github.com/filip-kocho/cardice">Source</a></td>
</tr>
</table>

## Run it yourself

The quickest way is to **[play online](https://filip-kocho.github.io/tekton-games/)**. To run your own copy:

### On Windows, with the launcher

Needs [Node.js](https://nodejs.org) and [Git](https://git-scm.com).

1. Clone or download this repository and double-click **TEKTON GAMES.bat**. The first start downloads and builds the games, which takes a few minutes. Later starts fetch the newest version of each game and then open the hub.
2. Keep the launcher window open while you play. Close it to stop the games.

After the first start it also works without an internet connection. **Create Desktop Shortcut.bat** adds a shortcut with the Tekton Games icon, and **Build Games.bat** rebuilds every game from scratch.

### Anywhere, with Docker

The [package](https://github.com/filip-kocho/tekton-games/pkgs/container/tekton-games) holds the hub and all 8 games, ready to play offline:

```sh
docker run --rm -p 127.0.0.1:4400-4408:4400-4408 ghcr.io/filip-kocho/tekton-games
```

Then open http://127.0.0.1:4400.

## Development

Each game lives in its own repository and is published from there, so a push to a game updates the online version within minutes.

### Project structure

| Path | What it holds |
| --- | --- |
| `index.html`, `hub/` | The hub page: logo, game icons, info windows and screenshots |
| `hub/games.js` | The game list: names, stories, screenshots, web addresses and local ports |
| `tools/server.mjs` | Local server: the hub on port 4400, each game on its own port (4401–4408) |
| `tools/build-games.mjs` | Downloads the games into `games/` and builds the ones that need it |
| `tools/capture-screenshots.mjs` | Takes new screenshots for the info windows, while the games are running |
| `tools/make-logo-assets.ps1` | Makes the logo, tab icon and shortcut icon from `hub/logo-source.webp` |
| `Dockerfile` | Builds the package with the hub and every game |

## Status

In active development, and growing with every new game. See the [releases](https://github.com/filip-kocho/tekton-games/releases) for what changed.

Found a bug or have an idea? [Open an issue](https://github.com/filip-kocho/tekton-games/issues), or use the issues page of the game itself.

## Credits and license

Music, sound and picture credits are listed in each game's repository. The card pictures in Cardice are free works by other artists: see its [picture credits](https://github.com/filip-kocho/cardice/blob/main/assets/art/CREDITS.txt).

Game design, rules and all other artwork © Filip Kochoski. All rights reserved. You are welcome to play; please ask before reusing or redistributing any part of it.
