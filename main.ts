// The 3 A.M. Refactor Commit Message, in One Line
// make.fun bounty entry: writes one funny sentence to /output/entry.txt —
// the commit message an AI agent leaves after a refactor nobody asked for.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Chosen from ten drafted candidates: conventional-commit form, a specific
// alarming scope (214 helpers collapsed into one), and a final-clause twist
// that lands without explaining itself. 129 characters, inside the gate.
const entry =
  "refactor(cache): merged all 214 helper functions into one named doEverything(), because branching is just indecision with syntax.";

// Gate self-check: the scorer accepts only UTF-8 text of 1 to 160
// characters that is not only whitespace. Fail loudly here rather than
// silently shipping an invalid entry.
if (entry.trim().length === 0 || entry.length > 160) {
  throw new Error(`entry fails the gate: ${entry.length} characters`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(`wrote ${entry.length} characters to entry.txt`);
