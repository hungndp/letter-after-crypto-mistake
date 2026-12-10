import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// A short letter to a friend after their first crypto mistake.
// Gate (kit RULES.txt): /output/entry.txt must be UTF-8 text of
// 1 to 700 characters, not only white space.
const letter = [
  "Dear friend,",
  "",
  "I know that sick, quiet feeling, and the shame of telling no one. You bought near the top because everyone sounded sure, then refreshed the app eleven times hoping the red number would change its mind. I did the same at 1 a.m., as if staring could undo it.",
  "",
  "The one thing I wish someone had told me: cap the lesson first. I once put in $400 I needed for rent and lost $180 by morning; now I never learn with more than $25 at a time. Not because you are foolish - because fear makes every decision louder. A smaller amount lets you think.",
  "",
  "You made a first mistake, not a final one. Eat something, sleep, and come back tomorrow with steadier hands. I'll be here.",
  "",
  "- Me",
].join("\n");

const chars = [...letter].length;
if (chars < 1 || chars > 700 || letter.trim().length === 0) {
  throw new Error(`Gate guard: entry must be 1-700 non-blank characters, got ${chars}`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
const outputPath = join(outputDir, "entry.txt");
writeFileSync(outputPath, letter, "utf8");

const readBack = readFileSync(outputPath, "utf8");
if (readBack !== letter) {
  throw new Error("Read-back mismatch: entry.txt does not match the letter");
}
console.log(`Wrote ${outputPath}: ${chars} characters, ${Buffer.byteLength(letter, "utf8")} bytes`);
