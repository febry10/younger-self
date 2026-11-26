import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Say it now, stutter and all \u2014 the apology you swallow at seventeen is still sitting in your chest at forty, gathering interest.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const filePath = join(outDir, "entry.txt");
writeFileSync(filePath, entry, "utf8");
console.log(entry);
process.exit(0);
