// Houseplant's One-Line Complaint — entry program.
// Writes the fern's text message to /output/entry.txt (UTF-8, 1-160 chars).
// The line is assembled from its beats so the gate limits are checked
// in code, not hoped for: rating hook, the week of neglect, the
// eye-contact punchline, and the potpourri sign-off.

import { mkdirSync, writeFileSync } from "node:fs";

const rating = "★☆☆☆☆";
const neglect = "Seven days, no water";
const punchline =
  "you've been watering me with eye contact, and eye contact is not rain";
const signOff = "Love, your fern (now 80% potpourri)";

const line = `${rating} ${neglect} — ${punchline}. ${signOff}.`;

if (line.length < 1 || line.length > 160) {
  throw new Error(`entry line is ${line.length} chars, outside 1-160`);
}
if (line.trim().length === 0) {
  throw new Error("entry line is only white space");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(`wrote ${line.length} chars to /output/entry.txt`);
