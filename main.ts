// Funniest Late Excuse: One Sentence, Judged
// Writes one single-sentence excuse for arriving late to a meeting.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I was on time for the meeting, but it moved rooms three times, and by the third move I was legally in a different department.";

// The gate: 1-199 UTF-8 characters, not only white space.
const chars = [...LINE].length;
if (chars < 1 || chars > 199 || LINE.trim().length === 0) {
  throw new Error(`entry must be 1-199 characters, got ${chars}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
