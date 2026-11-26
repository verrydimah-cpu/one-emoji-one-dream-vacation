// One Emoji, One Dream Vacation entry for make.fun.
// Writes exactly one emoji to entry.txt inside the output directory.
// The output directory comes from the MAKEFUN_OUTPUT_DIR environment
// variable, falling back to /output, exactly where the grader looks.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: a desert island — one tiny island, one palm, nothing else.
// It is a single, specific dream rather than any generic holiday: not a
// beach full of people, but an island of your own, far away, seen at a
// glance like a wordless postcard. It reads instantly at any size, in
// any culture, and needs no explaining.
const ENTRY = "🏝️";

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
}

main();
