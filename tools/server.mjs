// TEKTON GAMES local server.
// Serves the hub page on hubPort and every game from its own port, so each game
// runs at the root of its own site exactly as it was written. No dependencies.
//   node tools/server.mjs          start everything
//   node tools/server.mjs --open   also open the hub in the default browser
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { exec } from "node:child_process";
import { ROOT, config } from "./config.mjs";

// Only this computer can connect, unless HOST says otherwise (the Docker package sets it).
const HOST = process.env.HOST || "127.0.0.1";

const TYPES = {
  ".html": "text/html; charset=utf-8", ".htm": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8", ".mjs": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8", ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg",
  ".jfif": "image/jpeg", ".gif": "image/gif", ".webp": "image/webp", ".ico": "image/x-icon",
  ".mp3": "audio/mpeg", ".wav": "audio/wav", ".ogg": "audio/ogg", ".m4a": "audio/mp4",
  ".woff": "font/woff", ".woff2": "font/woff2", ".ttf": "font/ttf", ".otf": "font/otf",
  ".txt": "text/plain; charset=utf-8", ".md": "text/plain; charset=utf-8",
  ".pdf": "application/pdf", ".map": "application/json",
};

function resolveFile(root, urlPath) {
  let rel;
  try { rel = decodeURIComponent(urlPath.split("?")[0].split("#")[0]); } catch { return null; }
  const base = path.resolve(root, "." + path.posix.normalize("/" + rel));
  if (base !== root && !base.startsWith(root + path.sep)) return null; // stay inside root
  if (base.split(path.sep).includes(".git")) return null;
  for (const candidate of [base, base + ".html", path.join(base, "index.html")]) {
    try { if (fs.statSync(candidate).isFile()) return candidate; } catch {}
  }
  return null;
}

function serveStatic(root, { fallback } = {}) {
  return (req, res) => {
    if (req.method !== "GET" && req.method !== "HEAD") { res.writeHead(405).end(); return; }
    let file = resolveFile(root, req.url);
    let status = 200;
    if (!file && fallback) { file = resolveFile(root, fallback); status = file && fallback.endsWith("404.html") ? 404 : 200; }
    if (!file) { res.writeHead(404, { "Content-Type": "text/plain" }).end("Not found"); return; }

    const type = TYPES[path.extname(file).toLowerCase()] || "application/octet-stream";
    const size = fs.statSync(file).size;
    const headers = { "Content-Type": type, "Cache-Control": "no-cache", "Accept-Ranges": "bytes" };

    // Range support so audio can seek.
    const range = req.headers.range && /bytes=(\d*)-(\d*)/.exec(req.headers.range);
    if (range && status === 200) {
      const start = range[1] ? Number(range[1]) : size - Number(range[2]);
      const end = range[1] && range[2] ? Math.min(Number(range[2]), size - 1) : size - 1;
      if (start >= 0 && start <= end) {
        res.writeHead(206, { ...headers, "Content-Range": `bytes ${start}-${end}/${size}`, "Content-Length": end - start + 1 });
        if (req.method === "HEAD") return res.end();
        return fs.createReadStream(file, { start, end }).pipe(res);
      }
    }
    res.writeHead(status, { ...headers, "Content-Length": size });
    if (req.method === "HEAD") return res.end();
    fs.createReadStream(file).pipe(res);
  };
}

function listen(port, handler, label) {
  return new Promise((resolve) => {
    const server = http.createServer(handler);
    server.on("error", (err) => {
      if (err.code === "EADDRINUSE") console.error(`  ! Port ${port} is busy - ${label} is not available (is TEKTON GAMES already running?)`);
      else console.error(`  ! ${label}: ${err.message}`);
      resolve(false);
    });
    server.listen(port, HOST, () => resolve(true));
  });
}

const hubUrl = `http://127.0.0.1:${config.hubPort}/`;
const hubHandler = serveStatic(ROOT);
const hubOk = await listen(config.hubPort, (req, res) => {
  // Only the hub's own files are public on the hub port.
  const p = req.url.split("?")[0];
  if (p === "/" || p === "/index.html" || p.startsWith("/hub/")) return hubHandler(req, res);
  res.writeHead(404, { "Content-Type": "text/plain" }).end("Not found");
}, "hub");

console.log("");
console.log("  TEKTON GAMES");
console.log("  ------------");
if (hubOk) console.log(`  Hub              ${hubUrl}`);

for (const game of config.games) {
  const root = path.resolve(ROOT, "games", game.folder, game.root);
  const ready = resolveFile(root, game.entry);
  if (!ready) { console.log(`  ${game.title.padEnd(16)} not built - run "Build Games.bat"`); continue; }
  const fallback = game.build === "next-export" ? "/404.html" : game.build === "vite" ? "/index.html" : null;
  const ok = await listen(game.port, serveStatic(root, { fallback }), game.title);
  if (ok) console.log(`  ${game.title.padEnd(16)} http://127.0.0.1:${game.port}${game.entry}`);
}

console.log("");
console.log("  Close this window (or press Ctrl+C) to stop all games.");
console.log("");

if (hubOk && process.argv.includes("--open")) {
  const cmd = process.platform === "win32" ? `start "" "${hubUrl}"` : process.platform === "darwin" ? `open "${hubUrl}"` : `xdg-open "${hubUrl}"`;
  exec(cmd);
}
if (!hubOk) process.exit(1);
