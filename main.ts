import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The houseplant has kept receipts: twenty-three dry days, one phone
// rescued at twelve percent, and a dinner party chosen for the collapse.
// One line, in her voice, with the haunting saved for the final turn.
const LINE =
  "23 days unwatered, darling: you charged your phone at 12%, so I shall die at your dinner party and haunt you as decor you dare not toss.";

if (LINE.length < 1 || LINE.length > 140 || LINE.trim().length === 0) {
  throw new Error(`Entry must be 1-140 non-blank characters; got ${LINE.length}.`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("Entry must stay on one line.");
}

// Count characters the way the gate does (Unicode code points), so a
// future edit with an emoji or an accented letter cannot slip past the
// length check above while failing the sealed scorer.
const codePoints = [...LINE].length;
if (codePoints !== LINE.length && codePoints > 140) {
  throw new Error(`Entry exceeds 140 code points; got ${codePoints}.`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), LINE, "utf8");
console.log(`Wrote ${LINE.length} characters to ${join(outputDir, "entry.txt")}`);
