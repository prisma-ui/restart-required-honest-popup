// Restart Required to Update: The Honest One-Line Popup — make.fun entry.
// Writes one line (max 199 characters) to /output/entry.txt: the restart
// popup, finally saying the quiet part out loud.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "I could have updated at 3 a.m. while you slept. Instead: now, mid-sentence, 40 tabs and an unsaved thesis. Restart in 10 minutes, or I will do it during your presentation.";
const CAP = 199;

if (line.length < 1 || line.length > CAP) {
  throw new Error(`line is ${line.length} chars, cap is ${CAP}`);
}

const outDir = process.argv[3] ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
console.log(`wrote ${line.length}/${CAP} chars`);
