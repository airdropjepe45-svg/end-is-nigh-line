// end-is-nigh-line: one-line doomsday prediction for make.fun.
// Writes the entry line to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "September 30, 2030: the world ends on the last day of the fiscal year, when the universe closes the books and writes Earth off as a rounding error.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// One line, no trailing newline: the gate counts every character.
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
