// Funniest "I'm Not a Robot" Proof Wins
// Writes one single-sentence proof of humanity to /output/entry.txt.
// Node 22+ stdlib only, no dependencies.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "I once burned my tongue on pizza so badly I googled 'can pizza kill you' at 2 a.m. while icing it with frozen peas.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} chars to /output/entry.txt`);
