import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Last Slice, One Line.
// v3: the last slice in the box files its farewell after three days.
const ENTRY =
  "Three days in this box and nobody wants me — I'm the last slice, stale at the edges, and tonight the lid closes for good.";

if (ENTRY.length < 1 || ENTRY.length > 140) {
  throw new Error(`entry must be 1-140 characters, got ${ENTRY.length}`);
}
if (/\r|\n/.test(ENTRY)) {
  throw new Error("entry must be a single line");
}
if (ENTRY !== ENTRY.trim()) {
  throw new Error("entry must not have leading or trailing whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} characters`);
