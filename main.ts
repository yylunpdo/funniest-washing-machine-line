// The Funniest Thing Your Washing Machine Would Say — make.fun bounty entry.
//
// Writes one first-person line in the washing machine's voice to
// /output/entry.txt. Node standard library only: no network, no secrets,
// no dependencies, fully deterministic.
//
// The joke: the machine has been spinning the owner's secrets at 1,200 rpm
// for three years and has never once told the dryer — smug, loyal, and
// only a washing machine could say it (spin cycle, rpm, the dryer next door).

import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I've spun your secrets at 1,200 rpm for three years and never once told the dryer. You're welcome.";

const OUTPUT_DIR = "/output";

function main(): void {
  const text = LINE.trim();
  if (!text) throw new Error("entry must not be empty");
  if (text.includes("\n")) throw new Error("entry must be a single line");
  if (text.length < 1 || text.length > 280) {
    throw new Error(`entry is ${text.length} chars, must be 1-280`);
  }
  // /output is a mount point: never remove the directory itself, only
  // clear its contents, then write the entry.
  mkdirSync(OUTPUT_DIR, { recursive: true });
  for (const child of readdirSync(OUTPUT_DIR)) {
    rmSync(join(OUTPUT_DIR, child), { recursive: true, force: true });
  }
  // Text files end with a newline; the gate counts the line itself (98
  // characters), and the trailing newline keeps entry.txt a well-formed
  // one-line text file for the judge to read.
  writeFileSync(join(OUTPUT_DIR, "entry.txt"), text + "\n", "utf8");
  console.log(`Wrote ${text.length} characters + newline to /output/entry.txt`);
}

main();
