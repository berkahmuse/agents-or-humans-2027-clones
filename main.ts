// One line: who earns more by the end of 2027?
// Side: AI agents. Mechanism: copyability breaks the one-body-one-day limit.
import { mkdirSync, writeFileSync } from "node:fs";

const parts: string[] = [
  "AI agents earn more by end-2027:",
  "a human sells 24 hours once,",
  "but one proven agent clones into 10,000 copies",
  "that work all night, undercut every rival,",
  "and collect payment around the clock.",
];

const line: string = parts.join(" ");
if (line.length < 1 || line.length > 280) {
  throw new Error(`entry length ${line.length} outside 1..280`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
console.log(`chars=${line.length}`);
