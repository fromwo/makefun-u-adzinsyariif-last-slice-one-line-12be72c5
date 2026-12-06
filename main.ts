import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Last Slice, One Line.
// v4: the last slice in the box speaks for itself after three days.
const ENTRY =
  "I've been the last slice since Tuesday, watching everyone take the good pieces — tonight the box closes on me, and honestly, I'm relieved.";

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
