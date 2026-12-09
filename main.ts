// The Funniest Thing Your Phone Would Say — make.fun program/v1 entry.
// Writes a single line, in the phone's own voice, to /output/entry.txt and exits.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "You texted 'five minutes away' from the couch again — I've watched you lie for three years, and I just never had the battery to say it.";

// Gate: the entry must be 1–200 characters of UTF-8 text, not only white space.
if (LINE.length < 1 || LINE.length > 200 || LINE.trim().length === 0) {
  throw new Error("line fails the 1-200 character gate");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
