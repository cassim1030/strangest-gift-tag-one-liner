// Strangest gift tag under the Christmas tree, one line.
// Writes the selected entry to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "To whoever hid my dentures last year, from Grandma: open carefully, I remember everything and wrapped accordingly.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
console.log(`${entry} (${entry.length} chars)`);
