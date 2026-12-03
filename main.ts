// Entry 3 — "The Alarm Clock's Funniest Excuse"
// One line, spoken by the clock itself: the blanket out-negotiated it.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I rang at six. Your blanket made a counter-offer, and honestly, it was better than mine.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

if (LINE.length < 1 || LINE.length > 100) {
  throw new Error(`entry must be 1-100 characters, got ${LINE.length}`);
}
if (LINE.includes("\n")) {
  throw new Error("entry must be a single line");
}

writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(LINE);
