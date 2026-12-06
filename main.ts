// Your Cat's Name and Why It's Called That: One Line — make.fun entry
//
// One line, one cat: Banjo only purrs in time with the washing machine's
// spin cycle, so laundry day is a duet. The program's only job is to write
// that line to entry.txt exactly as written, with nothing added and nothing
// cut. Output is byte-identical on every run: the same constant, no clock,
// no random input, no environment dependence beyond the output directory.
// Banjo was chosen because the name itself is an instrument — it fits a cat whose purr keeps musical time with the spin cycle.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUTPUT_FILE = "entry.txt";

const CAT_LINE =
  "Banjo, because he only purrs in time with the washing machine's spin cycle, so laundry day is a duet.";

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const payload = Buffer.from(CAT_LINE, "utf8");
  writeFileSync(join(outDir, OUTPUT_FILE), payload);
}

main();
