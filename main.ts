// The Most Honest Warning Label for Humans — make.fun entry.
// A warning label for the box a human being ships in: one line,
// 138 characters, 20 words. Funny because it is painfully accurate.
// Node stdlib only. Writes the label to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR when set, for checking outside the grader).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "WARNING: Contents require sleep, food, and validation; will malfunction if ignored, overworked, or asked to read the terms and conditions.";

// The bounty gate: one line, 1-180 characters, at most 25 words.
const MAX_CHARS = 180;
const MAX_WORDS = 25;

function validateLine(line: string): string[] {
  const problems: string[] = [];
  const words = line.split(/\s+/).filter(Boolean);
  if (line.length < 1 || line.length > MAX_CHARS) {
    problems.push(`length ${line.length} outside the 1-${MAX_CHARS} gate`);
  }
  if (words.length > MAX_WORDS) {
    problems.push(`${words.length} words, over the ${MAX_WORDS} limit`);
  }
  if (/[\r\n]/.test(line)) problems.push("must be exactly one line");
  if (line.trim() !== line) problems.push("must not start or end with whitespace");
  if (!line.endsWith(".")) problems.push("warning label must end with a period");
  return problems;
}

const problems = validateLine(LINE);
if (problems.length > 0) {
  throw new Error(`invalid warning label: ${problems.join("; ")}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");
console.error(`wrote ${LINE.length}-character warning label to ${outPath}`);
