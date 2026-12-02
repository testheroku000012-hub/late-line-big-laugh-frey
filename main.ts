// SPDX-License-Identifier: MIT
// Late Line, Big Laugh — one-line late-to-work excuse for make.fun.
// Writes a single original excuse (1-140 chars) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Sorry I'm late — I was stuck behind a hearse, and overtaking the dead felt rude.";

// Gate: entry must be 1-140 characters, not only whitespace.
if (LINE.length < 1 || LINE.length > 140 || LINE.trim().length === 0) {
  throw new Error(`entry line out of gate: ${LINE.length} characters`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
