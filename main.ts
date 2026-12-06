// Vibe Check — entry program (v1 draft).
// Writes one line, 1-199 chars, naming the vibe this codebase gives off.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "My codebase smells like a monorepo where every folder is spelled 'comon' — a typo from 2019 that became load-bearing, and nobody dares fix it.";

if (LINE.length < 1 || LINE.length > 199) {
  throw new Error(`entry line must be 1-199 chars, got ${LINE.length}`);
}
if (LINE.includes("\n")) {
  throw new Error("entry line must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`wrote ${LINE.length} chars to /output/entry.txt`);
