// make.fun entry: The One Percent Excuse
// Writes one funny one-line excuse to /output/entry.txt (1-200 chars, one line).
import { mkdirSync, writeFileSync } from "node:fs";

const excuse =
  "I spent my last one percent reading your 47 open tabs and honestly, dying was the upgrade.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse + "\n", "utf8");
console.log(excuse);
