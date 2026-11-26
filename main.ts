import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const targetDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!targetDir) {
  console.error("set MAKEFUN_OUTPUT_DIR to the folder that should receive entry.png");
  process.exit(1);
}

const here = dirname(fileURLToPath(import.meta.url));
const posterPath = join(here, "entry.png");
if (!existsSync(posterPath)) {
  console.error(`no entry.png next to main.ts (${posterPath})`);
  process.exit(1);
}

const pngBytes = readFileSync(posterPath);
mkdirSync(targetDir, { recursive: true });
const destination = join(targetDir, "entry.png");
writeFileSync(destination, pngBytes);
console.log(`wrote ${pngBytes.length} bytes to ${destination}`);
