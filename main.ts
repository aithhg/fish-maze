// Hand-in program (Node 22.18+, standard library only, no network).
// Copies game/ + screenshots/ + README.md + LICENSE to the output dir
// and writes dossier.json. Deterministic: two runs write identical bytes.
import { cpSync, mkdirSync, writeFileSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(fileURLToPath(import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR || join(root, "out");
mkdirSync(out, { recursive: true });
for (const name of ["game", "screenshots"]) {
  const src = join(root, name);
  if (existsSync(src)) cpSync(src, join(out, name), { recursive: true });
}
for (const name of ["README.md", "LICENSE"]) {
  const src = join(root, name);
  if (existsSync(src)) cpSync(src, join(out, name));
}
const dossier = {
  schema: "makefun/dossier/v1",
  title: "Fish Maze — 小鱼干大逃亡",
  summary:
    "Original offline maze game: guide the cat through procedurally generated perfect mazes, collect every fish treat, and avoid patrolling robots. Levels grow larger with more fish and faster robots; best times persist locally.",
  controls: "Arrow keys / WASD / touch swipe / on-screen direction pad",
  entry: "game/index.html",
  offline: true,
  network: "none",
};
writeFileSync(join(out, "dossier.json"), JSON.stringify(dossier, null, 2) + "\n");
console.log("dossier written to", out);
