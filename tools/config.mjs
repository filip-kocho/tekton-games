// Reads the game list from hub/games.js (shared with the hub page).
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const text = fs.readFileSync(path.join(ROOT, "hub", "games.js"), "utf8");
export const config = JSON.parse(text.slice(text.indexOf("{"), text.lastIndexOf("}") + 1));
