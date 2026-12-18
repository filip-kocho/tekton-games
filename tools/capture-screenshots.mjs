// Takes fresh screenshots for the hub's info windows: <id>-1.jpg (start screen) and <id>-2.jpg (game board).
// The games must be running (start TEKTON GAMES.bat first). Uses Microsoft Edge through the Playwright
// copy that Chronotechnia installs.
//   node tools/capture-screenshots.mjs            all games
//   node tools/capture-screenshots.mjs the-mirrors one game
import { createRequire } from "node:module";
import fs from "node:fs";
import path from "node:path";
import { ROOT, config } from "./config.mjs";

const require = createRequire(path.join(ROOT, "games", "chronotechnia", "package.json"));
const { chromium } = require("playwright");
const OUT = path.join(ROOT, "hub", "shots");
fs.mkdirSync(OUT, { recursive: true });

// How to get from the start screen to the game board. A step is a button name, a "#css" selector,
// or { scroll: pixels }.
const STEPS = {
  chronotechnia: ["New game", "Begin reconstruction"],
  "quantum-flux": ["#shared-screen-start-button"],
  "rogue-miners": ["PLAY", "START PLAYING", "DRAW & ROLL"],
  "the-mirrors": ["Enter the castle →", { scroll: 520 }],
  "tides-of-ruin": ["Start New Game"],
  hesperia: ["Start expedition ▶", "OK", "Begin turn ▶"],
  sephturica: ["Begin"],
};

const only = process.argv[2];
const browser = await chromium.launch({ channel: "msedge" });
for (const game of config.games) {
  if (only && only !== game.id) continue;
  const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
  try {
    await page.goto(`http://127.0.0.1:${game.port}${game.entry}`, { waitUntil: "networkidle" });
    await page.waitForTimeout(1200);
    await page.screenshot({ path: path.join(OUT, `${game.id}-1.jpg`), type: "jpeg", quality: 82 });
    for (const step of STEPS[game.id] || []) {
      if (step.scroll) await page.mouse.wheel(0, step.scroll);
      else if (step.startsWith("#")) await page.locator(step).click();
      else {
        const byRole = page.getByRole("button", { name: step, exact: true }).first();
        if (await byRole.isVisible().catch(() => false)) await byRole.click();
        else await page.getByText(step, { exact: true }).first().click();
      }
      await page.waitForTimeout(2000);
    }
    await page.screenshot({ path: path.join(OUT, `${game.id}-2.jpg`), type: "jpeg", quality: 82 });
    console.log(`${game.title}: done`);
  } catch (err) {
    console.log(`${game.title}: FAILED - ${err.message.split("\n")[0]}`);
  }
  await page.close();
}
await browser.close();
