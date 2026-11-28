// news-image-20261127: Node 22, standard library only.
// The entry ships its image as entry.png beside this file, and this program
// copies it to the grader's output directory as entry.png.
// Run locally with: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, existsSync, readFileSync, statSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "entry.png");
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

if (!existsSync(source)) {
  throw new Error(`entry.png not found next to main.ts (${source})`);
}
const size = statSync(source).size;
if (size === 0 || size > 1048576) {
  throw new Error(`entry.png has unexpected size ${size} bytes (must be 1..1048576)`);
}
// Fail fast on a truncated or non-PNG file instead of copying bad bytes.
const magic = readFileSync(source).subarray(0, 8);
if (magic.length !== 8 || magic.toString("hex") !== "89504e470d0a1a0a") {
  throw new Error("entry.png is not a PNG file");
}
copyFileSync(source, join(outDir, "entry.png"));
