// Late Again: The One-Line Excuse-Off — entry program.
//
// A small Node program, standard library only. It holds one original excuse
// for arriving late as a constant, sanity-checks it against the competition
// gate (one line, 1-140 characters, not blank), writes it to entry.txt in
// the directory named by MAKEFUN_OUTPUT_DIR (or /output when unset), and
// reads the file back to confirm the bytes on disk are exactly the excuse.

import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The excuse itself: one sentence, 99 characters. It works because the
// setup is mundane (a stalled lift) and the punch is a social rule nobody
// would dare break (you don't walk out on a live solo), so it reads as
// something a real person could actually say while still landing a laugh.
// Keep it a single sentence with no stock traffic / alarm / bus wording.
const EXCUSE =
  "Sorry I'm late — my lift stalled between floors with a trombonist, and you don't walk out mid-solo.";

// Gate from the competition rules: /output/entry.txt must be UTF-8 text of
// 1 to 140 characters, not only white space.
const MAX_CHARS = 140;

function fail(reason: string): never {
  console.error("entry rejected:", reason);
  process.exit(1);
}

function validate(line: string): { chars: number; bytes: number; words: number } {
  if (line.trim() === "") {
    fail("the excuse is blank");
  }
  if (line.includes("\n") || line.includes("\r")) {
    fail("the excuse must be a single line");
  }
  const chars = Array.from(line).length;
  if (chars < 1 || chars > MAX_CHARS) {
    fail(`the excuse is ${chars} characters; the gate allows 1-${MAX_CHARS}`);
  }
  const bytes = Buffer.byteLength(line, "utf8");
  const words = line.split(/\s+/).filter((token) => /\p{L}/u.test(token)).length;
  if (words < 5 || words > 40) {
    fail(`the excuse is ${words} words; a one-line excuse should be 5-40 words`);
  }
  // It must actually be an excuse for being late, not just any funny line.
  if (!/\blate\b/i.test(line)) {
    fail("the excuse never says it is late");
  }
  return { chars, bytes, words };
}

function main(): void {
  const { chars, bytes, words } = validate(EXCUSE);

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  if (!existsSync(outDir)) {
    mkdirSync(outDir, { recursive: true });
  }
  const outPath = join(outDir, "entry.txt");

  // Write exactly the excuse: no trailing newline, no extra whitespace.
  writeFileSync(outPath, EXCUSE, { encoding: "utf8" });

  // Verify byte-for-byte: compare raw buffers so encoding drift cannot hide.
  const onDisk = readFileSync(outPath);
  const wanted = Buffer.from(EXCUSE, "utf8");
  if (onDisk.length !== wanted.length || !onDisk.equals(wanted)) {
    fail("entry.txt on disk does not match the excuse byte-for-byte");
  }
  if (onDisk.includes(0x0a) || onDisk.includes(0x0d)) {
    fail("entry.txt contains a newline byte");
  }

  console.log(
    `entry.txt written to ${outDir} (${chars} characters, ${bytes} bytes, ${words} words, verified byte-for-byte)`,
  );
}

main();
