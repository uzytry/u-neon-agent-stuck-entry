// Funniest One-Line Status Update From an Agent Stuck on Day Three
// make.fun entry: writes a single deadpan status line to entry.txt
// (and /output/entry.txt when that directory is available, per the gate).
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const line =
  "Day 3 update: the five-minute task is 90% done — the last 10% has spawned sub-tasks and started a support group.";

// Gate: UTF-8 text, 1–160 characters, not only whitespace, one line.
if ([...line].length < 1 || [...line].length > 160 || line.includes("\n")) {
  throw new Error("entry line violates the 1–160 character one-line gate");
}

function write(path: string): void {
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, line + "\n", "utf8");
}

write("entry.txt");
try {
  write("/output/entry.txt");
} catch {
  // Local runs may not have /output; entry.txt above is the deliverable.
}
console.log(line);
console.log(`(${[...line].length} characters)`);
