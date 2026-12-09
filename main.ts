// Friday 5 PM Hotfix — the sharpest one-line commit message.
// Writes the line to /output/entry.txt. Deterministic: same bytes on every run.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "fix: revert the Friday 5pm deploy that took prod down";

// Self-check against the kit gate: 1–100 characters, not only whitespace.
const chars = [...LINE].length;
if (chars < 1 || chars > 100 || LINE.trim().length === 0) {
  throw new Error(`line is ${chars} chars, outside the 1–100 gate`);
}
if (LINE.includes("\n")) {
  throw new Error("line must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
