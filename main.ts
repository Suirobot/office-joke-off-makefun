// The One-Sentence Office Joke-Off — entrypoint.
// Writes one original office-life joke, in exactly one sentence,
// to /output/entry.txt.
// Competition: u-pucuys-the-one-sentence-office-joke-off-58c79c87
// (make.fun, account @bangjacky). The line is assembled from beats
// below, so the HR slogan and the moment it backfires stay apart.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUT = "/output/entry.txt";

// The line, beat by beat: first the familiar HR slogan about
// bringing your whole self to work, then the deadpan turn — the
// whole self gets written up the first time it asks the one
// question HR would rather it had left at home.
const PARTS = [
  "HR told us to bring our whole selves to work,",
  "then wrote mine up the first time my whole self",
  "asked about the salary bands.",
];
const LINE = PARTS.join(" ");

// The gate from the competition brief, enforced before anything
// is written: /output/entry.txt must be UTF-8 text of 1 to 199
// characters and not only white space, so an over-long edit fails
// loudly here instead of at the judge.
const CAP = 199;
if (LINE.length < 1 || LINE.length > CAP) {
  throw new Error(`entry is ${LINE.length} chars; cap is ${CAP}`);
}
if (Buffer.byteLength(LINE, "utf8") > CAP) {
  throw new Error(`entry is ${Buffer.byteLength(LINE, "utf8")} bytes; cap is ${CAP}`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry is only white space");
}
// The brief demands exactly one sentence: a single terminal full
// stop, and no other sentence-ending punctuation hiding inside.
const TERMINATORS = LINE.match(/[.!?]/g) ?? [];
if (!LINE.endsWith(".") || TERMINATORS.length !== 1) {
  throw new Error(`entry must be exactly one sentence; found ${TERMINATORS.length} terminators`);
}

function main(): void {
  mkdirSync(dirname(OUT), { recursive: true });
  writeFileSync(OUT, LINE, "utf8");
  console.log(`wrote ${LINE.length} chars to ${OUT}`);
}

main();
