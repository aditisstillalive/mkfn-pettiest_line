// The Pettiest Line a Program Ever Delivered — make.fun program/v1 entry.
// Writes one line (<= 140 chars) about the pettiest thing software has done to a person
// to /output/entry.txt. No network, no input needed.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LIMIT = 140;

// The pick: a smart scale that stops recognising you over a few pounds.
// Revision 2: set 6 loyal years against 4 Christmas pounds, let the scale "take one look",
// and end on the two-word punch so nothing after it softens the insult.
// Revision 3 (review): drop the second "my" so the line spends no word it doesn't need.
const ENTRY =
  "After 6 years of greeting me by name, my smart scale took one look at 4 Christmas pounds and asked, 'New user?'";

function gate(text: string): string {
  const line = text.replace(/\s+/g, " ").trim();
  const chars = [...line].length;
  if (chars < 1 || chars > LIMIT) throw new Error(`entry is ${chars} chars, gate allows 1..${LIMIT}`);
  return line;
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const line = gate(ENTRY);
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
console.log(`${[...line].length} chars -> ${join(outDir, "entry.txt")}`);
