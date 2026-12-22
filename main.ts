import { mkdirSync, writeFileSync } from "node:fs";

// The strangest tag under the tree: a returned ladder, a grateful roof,
// and one unexplained reindeer incident, all in a single line.
const line =
  "To: Dad. It's the ladder you lent the roof in 2019. The roof says thanks, and sorry about the reindeer. —Santa";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
