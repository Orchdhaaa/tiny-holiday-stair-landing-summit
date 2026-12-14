import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const holiday =
  "Stair-Landing Summit Day: climb one flight, eat a grape at the top, and plant a sticky-note flag. Monday, conquered.";

const chars = [...holiday].length;
if (chars < 1 || chars > 140 || holiday.trim() === "") {
  throw new Error(`holiday is ${chars} chars, outside the 1-140 gate`);
}

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR || process.env.OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), holiday, "utf8");
