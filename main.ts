// LAST LIGHT — a one-line game pitch for make.fun.
//
// The program writes the pitch to /output/entry.txt, exactly as the
// competition gate reads it: UTF-8 text, 1 to 140 characters, not only
// whitespace. The pitch is a fixed string: no network, no clock, no
// randomness, so every run writes the same bytes.
import { mkdirSync, writeFileSync } from "node:fs";

const PITCH =
  "LAST LIGHT: a lighthouse keeper picks which of two sinking ships to save each night — the one you let drown comes back to collect.";

const OUTPUT_PATH = "/output/entry.txt";

// Fail loudly instead of writing an entry the gate would refuse:
// the gate takes UTF-8 text of 1 to 140 characters, not only whitespace.
const chars = [...PITCH];
if (chars.length < 1 || chars.length > 140) {
  throw new Error(`pitch is ${chars.length} characters, gate needs 1-140`);
}
if (PITCH.trim().length === 0) {
  throw new Error("pitch is only whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync(OUTPUT_PATH, PITCH, "utf8");
console.log(`wrote ${chars.length} characters to ${OUTPUT_PATH}`);
