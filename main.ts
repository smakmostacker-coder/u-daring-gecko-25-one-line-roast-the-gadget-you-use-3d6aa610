// One-Line Roast: The Gadget You Use Every Day
//
// Writes a single roast line to entry.txt in the output directory
// (MAKEFUN_OUTPUT_DIR, or /output by default). Node 22+, stdlib only:
// no network, no randomness, no secrets, no model calls.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 200;

const LINE =
  "My phone treats 20% battery like a deathbed confession, then somehow survives on 1% for three hours just to watch me suffer.";

function validateLine(line: string): void {
  if (line.length === 0) {
    throw new Error("entry line must not be empty");
  }
  if (line.trim().length === 0) {
    throw new Error("entry line must not be only whitespace");
  }
  if (line !== line.trim()) {
    throw new Error("entry line must not start or end with whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry line must be a single line");
  }
  if (line.length > MAX_CHARS) {
    throw new Error(
      `entry line is ${line.length} chars, over the ${MAX_CHARS} limit`,
    );
  }
}

function main(): void {
  validateLine(LINE);

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
}

main();
