// Funniest One-Line Programmer Horoscope
// Writes a single original horoscope line for a programmer to entry.txt.
//
// The line reads like a genuine star-sign forecast about the days ahead,
// with the programmer's own work at its centre, until the last few words
// turn on the reader: the "good news" is the suspicious part.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: one line, second person, a forecast about the week ahead.
// The joke is a stinging truth about flaky tests — when every test passes
// on the first run, no developer trusts it, and nobody can explain it.
const HOROSCOPE =
  "This week every test will pass on the first run, and nobody \u2014 least of all you \u2014 will ever find out why.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 159 characters,
// not only white space, a single line with no leading or trailing
// whitespace. Validate the line before writing so a bad entry can never
// be produced silently.
function validate(line: string): void {
  if (line.length === 0) {
    throw new Error("horoscope line is empty");
  }
  if (line.length > 159) {
    throw new Error(
      `horoscope line is ${line.length} characters, over the 159 limit`,
    );
  }
  if (line.trim().length === 0) {
    throw new Error("horoscope line is only white space");
  }
  if (line !== line.trim()) {
    throw new Error("horoscope line has leading or trailing white space");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("horoscope line must be a single line");
  }
}

function main(): void {
  validate(HOROSCOPE);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  // Write exactly the line, no trailing newline: the file is the entry.
  writeFileSync(outPath, HOROSCOPE, "utf8");
  console.log(`Wrote ${HOROSCOPE.length}-character horoscope to ${outPath}`);
}

main();
