// The Printer Apology — entry program.
// Writes one apology line from an office printer to /output/entry.txt.
// The line is a plain, sheepish apology: one concrete scene, punch at the end.
// No network, no reads outside this repo, no deletes — mkdir + write only.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Sorry I printed your resignation letter to the whole office. I thought you wanted everyone to know.";

const OUT_DIR = "/output";
const OUT_FILE = `${OUT_DIR}/entry.txt`;

// The gate is 1-120 characters: refuse to write an out-of-gate line.
if (LINE.length < 1 || LINE.length > 120) {
  throw new Error(`entry line must be 1-120 chars, got ${LINE.length}`);
}

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_FILE, LINE, "utf8");
console.log(`wrote ${LINE.length} chars to ${OUT_FILE}`);
