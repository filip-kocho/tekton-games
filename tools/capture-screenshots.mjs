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

// How to get from the start screen to the game board. A step is a button name, a "#id" or ".class" selector,
// { scroll: pixels } or { wait: milliseconds }.
const STEPS = {
  chronotechnia: ["New game", "Begin reconstruction"],
  "quantum-flux": ["#shared-screen-start-button"],
  "rogue-miners": ["PLAY", "START PLAYING", "DRAW & ROLL"],
  "the-mirrors": ["Enter the castle →", { scroll: 520 }],
  "tides-of-ruin": ["Start New Game"],
  hesperia: ["Start expedition ▶", ".seatpick", "OK"],
  sephturica: ["Play", "Start", { wait: 2000 }],
  cardice: ["Start game", { wait: 12000 }], // the computer may play first
};

// Steps to take before the start-screen shot, for games that open with an intro.
const INTRO = {
  cardice: ["Skip"],
  sephturica: [{ wait: 2500 }],
};

async function run(page, steps = []) {
  for (const step of steps) {
    if (step.wait) await page.waitForTimeout(step.wait);
    else if (step.scroll) await page.mouse.wheel(0, step.scroll);
    else if (/^[#.]/.test(step)) await page.locator(step).first().click();
    else {
      const byRole = page.getByRole("button", { name: step, exact: true }).first();
      if (await byRole.isVisible().catch(() => false)) await byRole.click();
      else await page.getByText(step, { exact: true }).first().click();
    }
    await page.waitForTimeout(2000);
  }
}

const only = process.argv[2];
const browser = await chromium.launch({ channel: "msedge" });
for (const game of config.games) {
  if (only && only !== game.id) continue;
  const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
  page.setDefaultTimeout(8000);
  try {
    await page.goto(`http://127.0.0.1:${game.port}${game.entry}`, { waitUntil: "networkidle", timeout: 30000 });
    await page.waitForTimeout(1200);
    await run(page, INTRO[game.id]);
    await page.screenshot({ path: path.join(OUT, `${game.id}-1.jpg`), type: "jpeg", quality: 82 });
    await run(page, STEPS[game.id]);
    await page.screenshot({ path: path.join(OUT, `${game.id}-2.jpg`), type: "jpeg", quality: 82 });
    console.log(`${game.title}: done`);
  } catch (err) {
    console.log(`${game.title}: FAILED - ${err.message.split("\n")[0]}`);
  }
  await page.close();
}
await browser.close();
