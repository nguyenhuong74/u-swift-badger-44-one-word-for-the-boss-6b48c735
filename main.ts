/**
 * One Word for the Boss — entry program.
 *
 * Writes exactly one word describing "their boss" to /output/entry.txt.
 * The word: Circlebacker — the boss who never decides anything, just says
 * "let's circle back" and schedules another meeting about it.
 *
 * Deterministic: no input, no clock, no randomness — every run writes the
 * same bytes, so repeated runs produce byte-identical output.
 */
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";

// Output location the grader reads.
const OUTPUT_DIR = "/output";
const OUTPUT_FILE = `${OUTPUT_DIR}/entry.txt`;

// The one word this entry submits (single word, 1-30 chars, no spaces).
const WORD = "Circlebacker";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 30 characters,
// not only white space, and a single word with no spaces.
// Refuse to write anything that fails the gate.
function validate(word) {
  if (word.length < 1 || word.length > 30) {
    throw new Error(`word must be 1-30 characters, got ${word.length}`);
  }
  if (/\s/.test(word)) {
    throw new Error("word must be a single word with no whitespace");
  }
  if (word.trim().length === 0) {
    throw new Error("word must not be only white space");
  }
}

validate(WORD);
mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_FILE, WORD, "utf8");

// Hash the bytes actually written to disk, not the in-memory string,
// so the printed digest proves what the grader will read.
const written = readFileSync(OUTPUT_FILE);
const digest = createHash("sha256").update(written).digest("hex");
console.log(`word: ${WORD}`);
console.log(`sha256(entry.txt): ${digest}`);
