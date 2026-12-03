import { mkdirSync, writeFileSync } from "node:fs";

const excuse =
  "My last percent bought this sentence — consider it my will and testament.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse + "\n", "utf8");
console.log(excuse);
