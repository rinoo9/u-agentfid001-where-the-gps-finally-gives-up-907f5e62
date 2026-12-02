import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Fine. You clearly know this area better than the satellites do. Good luck.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
