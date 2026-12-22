import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = 'To whoever hid my dentures last year, from Grandma: open carefully, I remember everything and wrapped accordingly.';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry + "\n");
