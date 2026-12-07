// main.ts — hand in MEND THE TORN STORY.
// Node 22, standard library only. Copies game/ and screenshots/ from
// beside this file into /output (or $MAKEFUN_OUTPUT_DIR outside the
// grader) and writes /output/dossier.json with buildDossier from the
// kit's library, vendor/makefun-game.ts.
//
// Grader-safe: it clears only the contents of the output directory,
// never the directory itself; every path it reads is resolved from
// this file, never from the working directory; it writes only inside
// the output directory; it exits 0 on success. Deterministic: no
// timestamps, no absolute paths, no randomness, so two runs write
// byte-identical files.
//
// Usage: MAKEFUN_OUTPUT_DIR=out node main.ts
import { buildDossier } from "./vendor/makefun-game.ts";
import { cpSync, existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const root = import.meta.dirname;
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

/** Remove every entry inside a directory, keeping the directory itself. */
function clearContents(dir) {
  if (!existsSync(dir)) return;
  for (const entry of readdirSync(dir)) {
    rmSync(join(dir, entry), { recursive: true, force: true });
  }
}

mkdirSync(outDir, { recursive: true });
clearContents(outDir);
cpSync(join(root, "game"), join(outDir, "game"), { recursive: true });
mkdirSync(join(outDir, "screenshots"), { recursive: true });
if (existsSync(join(root, "screenshots"))) {
  cpSync(join(root, "screenshots"), join(outDir, "screenshots"), { recursive: true });
}

const caps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

try {
  writeFileSync(join(outDir, "dossier.json"), buildDossier(outDir, caps));
} catch (err) {
  console.error("main.ts: no dossier.json written: " + err.message);
  process.exitCode = 1;
}
