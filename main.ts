// Fortune Cookie for the Liquidated Trader — entry program.
// Reads the single fortune line from entry.txt (same directory as this
// file) and writes it to $MAKEFUN_OUTPUT_DIR/entry.txt (fallback /output).
//
// The entry path is resolved from import.meta.url, never from a relative
// "./entry.txt": the grader runs `node main.ts` from a different CWD,
// where a relative read would ENOENT and fail the gate.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const ENTRY_PATH = join(dirname(fileURLToPath(import.meta.url)), "entry.txt");
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const OUTPUT_PATH = join(OUTPUT_DIR, "entry.txt");

// Gate guard: the sealed scorer requires UTF-8 text of 1-160 characters,
// not only whitespace. One line only: any CR/LF (incl. a trailing
// newline) fails the gate, so check them explicitly instead of trimming
// silently. The brief also caps the fortune at 20 words.
function fail(reason: string): never {
  throw new Error(`entry invalid: ${reason}`);
}

// Returns the fortune's words after enforcing every gate rule. Keeping
// the checks in one place means a future fortune only has to pass here.
function validateEntry(line: string): string[] {
  if (line.length < 1) fail("empty");
  if (line.trim() === "") fail("whitespace only");
  if (line.length > 160) fail(`${line.length} chars, over the 160-char limit`);
  if (/[\r\n]/.test(line)) fail("must be a single line with no newline");
  const words = line.split(/\s+/).filter(Boolean);
  if (words.length > 20) fail(`${words.length} words, over the 20-word limit`);
  return words;
}

const line = readFileSync(ENTRY_PATH, "utf8");
const words = validateEntry(line);

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_PATH, line, "utf8");

// Read-back verification: the file on disk must be byte-for-byte the line.
const written = readFileSync(OUTPUT_PATH, "utf8");
if (written !== line) {
  throw new Error(`entry write mismatch: ${OUTPUT_PATH} differs from entry.txt`);
}
console.log(
  `entry: ${line.length} chars, ${words.length} words, ${Buffer.byteLength(line, "utf8")} bytes -> ${OUTPUT_PATH}`,
);
