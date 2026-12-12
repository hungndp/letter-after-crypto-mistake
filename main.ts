// Write the Letter a Friend Needs After Their First Crypto Mistake —
// make.fun entry, vNext improvement pass staged 2026-12-12.
//
// Writes the letter to entry.txt in the output directory:
// $MAKEFUN_OUTPUT_DIR when set, otherwise /output, which is where the
// grader reads it. Gate: UTF-8 text of 1 to 700 characters, not only
// white space.
//
// The letter carries one honest lesson — write one plain sentence for
// why before buying, without "it might go up" — earned by a receipt:
// a $90 first buy at 11:40 p.m. that was $61 by breakfast, and a
// roommate, Ana, who underlined the writer's real reason in a notebook
// she still checks on Sundays. It ends on that scene still running:
// tomorrow's blank page joins the Sunday check.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = [
  "Dear friend,",
  "",
  "I know the shame of checking your phone in the bathroom so nobody sees. My first buy was $90 at 11:40 p.m. because a stranger sounded certain. By breakfast it was $61, and I told no one for three days.",
  "",
  'Now I write one sentence before I buy: why this, in plain words, without "it might go up." My notebook still has that first page — "because everyone else is" — underlined by my roommate Ana when I showed her. If I cannot write a better sentence, I wait.',
  "",
  "You are not behind; you just paid for the first page. Sleep tonight. Tomorrow bring a blank page — Ana still checks mine on Sundays, and now she can check ours.",
  "",
  "- Me",
].join("\n");

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outputPath = join(outputDir, "entry.txt");

// Gate guard: refuse to write anything the sealed scorer would reject.
const charCount = [...ENTRY].length;
if (charCount < 1 || charCount > 700) {
  throw new Error(`entry must be 1-700 characters, got ${charCount}`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry must not be only white space");
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(outputPath, ENTRY, "utf8");

// Read-back: verify the file on disk matches the intended letter
// byte for byte, so a truncated or altered write fails loudly here
// instead of silently reaching the judge.
const written = readFileSync(outputPath, "utf8");
if (written !== ENTRY) {
  throw new Error(
    `read-back mismatch: wrote ${JSON.stringify(ENTRY)}, ` +
      `read ${JSON.stringify(written)}`,
  );
}

console.log(
  `wrote ${charCount}-character letter (${Buffer.byteLength(ENTRY, "utf8")} bytes) to ${outputPath}`,
);
