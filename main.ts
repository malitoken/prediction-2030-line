// The Funniest 2030 Prediction in One Line (make.fun)
// Why this line works: the helpful smart fridge is believable 2030 tech, but
// the sting is domestic and specific — it reorders the milk like a good
// assistant, then silently judges the 11:47 p.m. cake like a roommate who
// has seen this before. Wholesome, one breath, no sci-fi leap needed.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const LIMIT = 160;
const line =
  "By 2030, my fridge will order milk before I run out — and still judge me for the cake I bought at 11:47 p.m.";

const count = [...line].length; // code points, as the gate counts characters
if (count < 1 || count > LIMIT) {
  throw new Error(`line is ${count} characters, limit is ${LIMIT}`);
}
if (/[\r\n]/.test(line) || line.trim() !== line) {
  throw new Error("line must be a single line with no surrounding space");
}
// shape guard: a prediction, not a label — it must name the year and end
// as a finished sentence, so a truncated edit cannot slip through valid
if (!line.startsWith("By 2030,") || !/[.!?]$/.test(line)) {
  throw new Error("line must open with the 2030 prediction and end as a sentence");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, line, "utf8");
chmodSync(outPath, 0o644);
console.log(`${line} (${count}/${LIMIT} characters)`);
