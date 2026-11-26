import { mkdirSync, writeFileSync } from "node:fs";

// Entry line: a single funny one-liner for the judge.
// Rationale: the cat + financial planning setup misdirects — the reader
// expects pet advice, then the punchline lands at the end with the
// cat's silent stare being the most honest financial planning ever.
const LINE =
  "I asked my cat for advice and she just stared at me, which is the most honest financial planning I've ever received.";

// Make sure the output directory exists, then write the line.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
