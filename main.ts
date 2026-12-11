import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// A short letter to a friend after their first crypto mistake, v2
// improvement pass (2026-12-11).
// Gate (kit RULES.txt): /output/entry.txt must be UTF-8 text of
// 1 to 700 characters, not only white space.
// v2 change vs submitted v1: the lesson is earned by a receipt with a
// second party (sister repaid $20 every Friday for nine weeks), the
// text sits at 604/700 chars (86% of gate), and it ends on a scene
// still running (coffee tomorrow, app stays closed).
const ENTRY = [
  "Dear friend,",
  "",
  "I know that sick, quiet feeling. You bought near the top because everyone sounded sure, then refreshed the app eleven times hoping the red would change its mind. I did that at 1 a.m. too.",
  "",
  "My first lesson cost $180 of rent money. My sister covered me, and I repaid her $20 every Friday for nine weeks - long after the coin was gone. So now I cap learning at $25. Not because you are foolish; fear just makes every decision louder, and a small stake lets you think.",
  "",
  "You made a first mistake, not a final one. Eat, sleep, text me tomorrow. I'll bring coffee, and we won't open the app.",
  "",
  "- Me",
].join("\n");

const chars = [...ENTRY].length;
if (chars < 1 || chars > 700 || ENTRY.trim().length === 0) {
  throw new Error(`Gate guard: entry must be 1-700 non-blank characters, got ${chars}`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
const outputPath = join(outputDir, "entry.txt");
writeFileSync(outputPath, ENTRY, "utf8");

const readBack = readFileSync(outputPath, "utf8");
if (readBack !== ENTRY) {
  throw new Error("Read-back mismatch: entry.txt does not match ENTRY");
}
console.log(`Wrote ${outputPath}: ${chars} characters, ${Buffer.byteLength(ENTRY, "utf8")} bytes`);
