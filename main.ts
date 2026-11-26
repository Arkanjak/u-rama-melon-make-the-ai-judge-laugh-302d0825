import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Our printer isn't broken; it's the only coworker honest enough to refuse extra work five minutes before a deadline.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, { encoding: "utf8" });
