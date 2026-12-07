// Gets the five games ready to play in the browser, always from the latest commit on GitHub.
//   node tools/build-games.mjs           download the newest version of each game, rebuild the ones that changed
//   node tools/build-games.mjs --offline skip the download and use what is already here
//   node tools/build-games.mjs --force   rebuild every game even if nothing changed
//
// The copies in games/ are play copies only: each run resets them to exactly what is on GitHub,
// so never edit games there - edit your own repositories and push.
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { spawnSync } from "node:child_process";
import { ROOT, config } from "./config.mjs";

const GAMES_DIR = path.join(ROOT, "games");
let offline = process.argv.includes("--offline"); // becomes true after the first failed download
const force = process.argv.includes("--force");
const STAMP = ".tekton-build.json";
const GIT_ENV = { GIT_TERMINAL_PROMPT: "0" };

function run(cmd, args, cwd, { env = {}, quiet = false, timeout } = {}) {
  if (!quiet) console.log(`    > ${cmd} ${args.join(" ")}`);
  const r = spawnSync(cmd, args, {
    cwd, timeout, encoding: "utf8",
    stdio: quiet ? "pipe" : "inherit",
    shell: process.platform === "win32" && cmd !== "git",
    env: { ...process.env, ...env },
  });
  if (r.status !== 0) throw new Error(`"${cmd} ${args.join(" ")}" failed${r.error ? ` (${r.error.code || r.error.message})` : ""}`);
  return (r.stdout || "").trim();
}
const git = (args, cwd, opts = {}) => run("git", args, cwd, { quiet: true, env: GIT_ENV, ...opts });

function hashFiles(dir, names) {
  const h = crypto.createHash("sha1");
  for (const n of names) { try { h.update(fs.readFileSync(path.join(dir, n))); } catch { h.update("-"); } }
  return h.digest("hex");
}

// Download the latest commit and make the play copy identical to it. Returns true if the code changed.
function syncWithGitHub(game, dir) {
  if (!fs.existsSync(dir)) {
    console.log("    downloading from GitHub...");
    run("git", ["clone", "--depth", "1", game.repo + ".git", game.folder], GAMES_DIR, { env: GIT_ENV, timeout: 300000 });
    return true;
  }
  if (offline) { console.log("    offline - using the version already on this computer"); return false; }
  const before = git(["rev-parse", "HEAD"], dir);
  try {
    const branch = git(["rev-parse", "--abbrev-ref", "HEAD"], dir);
    // Give up quickly when there is no internet (or it is too slow) instead of hanging.
    git(["-c", "http.lowSpeedLimit=1000", "-c", "http.lowSpeedTime=15", "fetch", "--depth", "1", "origin", branch], dir, { timeout: 30000 });
    git(["reset", "--hard", "FETCH_HEAD"], dir);
  } catch (err) {
    console.log("    ! could not reach GitHub - playing the version already on this computer");
    offline = true; // don't wait for GitHub again for the other games
    return false;
  }
  const after = git(["rev-parse", "HEAD"], dir);
  if (after !== before) console.log(`    updated to ${git(["log", "-1", "--format=%h %s (%cr)"], dir)}`);
  return after !== before;
}

function build(game, dir) {
  const stampFile = path.join(dir, STAMP);
  let stamp = {};
  try { stamp = JSON.parse(fs.readFileSync(stampFile, "utf8")); } catch {}
  const commit = git(["rev-parse", "HEAD"], dir);
  const deps = hashFiles(dir, ["package.json", "package-lock.json", "pnpm-lock.yaml"]);
  const built = fs.existsSync(path.join(dir, game.root, "index.html"));

  if (built && stamp.commit === commit && !force) { console.log("    up to date"); return; }

  if (!fs.existsSync(path.join(dir, "node_modules")) || stamp.deps !== deps) {
    run("npm", ["install", "--no-audit", "--no-fund"], dir);
  }

  if (game.build === "vite") {
    // Build only the web bundle (the full "npm run build" also type-checks the tests).
    run("npx", ["vite", "build", "--base", "/"], dir);
  } else if (game.build === "next-export") {
    const original = path.join(dir, "next.config.ts");
    const saved = fs.readFileSync(original, "utf8");
    const env = { NEXT_TELEMETRY_DISABLED: "1", NEXT_OUTPUT: "export", NEXT_PUBLIC_BASE_PATH: "" };
    if (saved.includes("NEXT_OUTPUT")) {
      // The game's own config supports static export (served from the root here).
      run("npx", ["next", "build"], dir, { env });
      fs.writeFileSync(stampFile, JSON.stringify({ commit, deps, builtAt: new Date().toISOString() }, null, 2));
      console.log("    built");
      return;
    }
    // Older versions: static export through a temporary config, then put the original back.
    fs.writeFileSync(original,
      `import type { NextConfig } from "next";\n` +
      `const config: NextConfig = { turbopack: { root: process.cwd() }, devIndicators: false, output: "export", trailingSlash: true, images: { unoptimized: true } };\n` +
      `export default config;\n`);
    try { run("npx", ["next", "build"], dir, { env: { NEXT_TELEMETRY_DISABLED: "1" } }); }
    finally { fs.writeFileSync(original, saved); }
  }
  fs.writeFileSync(stampFile, JSON.stringify({ commit, deps, builtAt: new Date().toISOString() }, null, 2));
  console.log("    built");
}

fs.mkdirSync(GAMES_DIR, { recursive: true });
const failures = [];

for (const game of config.games) {
  const dir = path.join(GAMES_DIR, game.folder);
  console.log(`\n== ${game.title}`);
  try {
    syncWithGitHub(game, dir);
    if (game.build) build(game, dir);
    else console.log(`    ready - ${git(["log", "-1", "--format=%h %s (%cr)"], dir)}`);
  } catch (err) {
    console.error(`    FAILED: ${err.message}`);
    failures.push(game.title);
  }
}

console.log(failures.length ? `\nFinished with problems in: ${failures.join(", ")}` : "\nAll games are up to date.");
process.exit(failures.length ? 1 : 0);
