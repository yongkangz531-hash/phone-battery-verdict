// Phone Battery Verdict — entry point.
// Running this file writes the one-line entry to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line, tightened from the draft: numbers do the deadpan work —
// 3% left, 214 unposted sunset photos, a chat muted since 2023.
// Two specific, recognisable wastes of a day, no stacked complaints.
const entry: string =
  "3% left, and you spent me on 214 photos of a sunset you never posted and a group chat you muted in 2023.";

// Gate: 1-200 characters and 25 words or fewer.
const words = entry.split(/\s+/).length;
if (entry.length < 1 || entry.length > 200) {
  throw new Error(`entry is ${entry.length} chars, gate allows 1-200`);
}
if (words > 25) {
  throw new Error(`entry is ${words} words, gate allows at most 25`);
}
// One line only, no padding.
if (entry !== entry.trim() || /[\r\n]/.test(entry)) {
  throw new Error("entry must be a single unpadded line");
}
// The voice is a battery on its last 3%; refuse an edit that drops it.
if (!entry.startsWith("3%")) {
  throw new Error("entry must open in the 3% battery voice");
}

const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
writeFileSync(join(out, "entry.txt"), entry, "utf8");
console.log(entry);
console.log(`(${entry.length} characters, ${words} words)`);
