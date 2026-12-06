import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The last slice of pizza in the box that nobody took, speaking for itself.
// v1: demoted from dinner to the box's unpaid doorman.
const ENTRY =
  "Every time the lid lifts, someone sighs, grabs a cracker, and leaves — I used to be dinner, now I am the box's unpaid doorman.";

if (ENTRY.length < 1 || ENTRY.length > 140) {
  throw new Error(`entry must be 1-140 characters, got ${ENTRY.length}`);
}
if (/\r|\n/.test(ENTRY)) {
  throw new Error("entry must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} characters`);
