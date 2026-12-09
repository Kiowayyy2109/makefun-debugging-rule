import { mkdirSync, writeFileSync } from "node:fs";

// The One-Sentence Debugging Rule — entry program.
// Writes exactly one debugging rule (a single sentence, 1-200 chars)
// to /output/entry.txt for the make.fun gate and judge.
//
// The rule targets the Heisenbug trap: a race condition that hides
// whenever you attach a debugger or add a print, because watching it
// changes the timing. The move it hands over is to stop reading code,
// timestamp every step, and read the order of events instead.

const RULE =
  "When a bug hides the moment you watch it, stop reading code: timestamp every step and read the order instead — you are chasing a race, not a logic error.";

function main(): void {
  if (RULE.length < 1 || RULE.length > 200) {
    throw new Error(`rule must be 1-200 chars, got ${RULE.length}`);
  }
  if (RULE.trim().length === 0) {
    throw new Error("rule must not be only whitespace");
  }
  // The gate wants exactly one sentence: a single terminal period and
  // no other sentence-ending punctuation anywhere in the rule.
  const terminators = RULE.match(/[.!?]/g) ?? [];
  if (terminators.length !== 1 || !RULE.endsWith(".")) {
    throw new Error(`rule must be one sentence, found ${terminators.length} terminators`);
  }
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", RULE, "utf8");
}

main();
