// One Line Only: The Late-for-Work Excuse
// Writes the single excuse line to $MAKEFUN_OUTPUT_DIR/entry.txt
// (gate: UTF-8 text of 1 to 120 characters, not only white space).

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Security downstairs mistook me for the new intern and made me do the full induction before letting me up.";

// Read-back gate verification: the written file must be exactly the entry,
// UTF-8, 1-120 chars, a single non-whitespace line.
function verify(path: string): void {
  const back = readFileSync(path, "utf8");
  if (back !== ENTRY) throw new Error("entry.txt does not match ENTRY");
  if (ENTRY.length < 1 || ENTRY.length > 120) {
    throw new Error(`gate: ${ENTRY.length} chars, must be 1-120`);
  }
  if (ENTRY.trim().length === 0) throw new Error("gate: entry is only white space");
  if (ENTRY.includes("\n")) throw new Error("gate: entry must be one line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "./out";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");
verify(outPath);
console.log(`Wrote ${ENTRY.length} characters to entry.txt`);
