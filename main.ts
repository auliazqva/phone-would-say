// The Funniest Thing Your Phone Would Say
// make.fun bounty: u-rainaaprilia-the-funniest-thing-your-phone-would-say-19233aef
// Writes the phone's one line to $MAKEFUN_OUTPUT_DIR/entry.txt (default: output/).
// Node 22, no dependencies. Deterministic: same bytes on every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I'm at 3% and you're still watching a video about how to save battery.";

// The bounty gate: entry.txt must be UTF-8 text of 1 to 200 characters,
// not only white space. Refuse to write anything that would fail it.
function validateGate(line: string): void {
  const chars = [...line].length;
  if (chars < 1 || chars > 200) {
    throw new Error(`entry is ${chars} characters, gate requires 1-200`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry is only white space, gate requires real text");
  }
  if (line.trim().split("\n").length !== 1) {
    throw new Error("entry must be a single line");
  }
}

function main(): void {
  if (process.argv.includes("--help") || process.argv.includes("-h")) {
    console.log("Usage: MAKEFUN_OUTPUT_DIR=<dir> node main.ts [--help]");
    console.log(`Writes the entry line (${[...LINE].length} chars) to <dir>/entry.txt.`);
    console.log(`Line: ${LINE}`);
    return;
  }
  validateGate(LINE);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
}

main();
