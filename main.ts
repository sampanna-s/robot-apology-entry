import { mkdirSync, renameSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const lines = [
  "I am sorry I put your house keys in the freezer while tidying the counter.",
  "I learned that 'somewhere cold and safe' is not a storage plan, so I will return keys to the hook and say where I left them.",
];

const text = lines.join("\n");

function assertValidApology(candidateLines, candidateText) {
  const hasInvalidLine = candidateLines.some(
    (line) => line.trim().length === 0 || !line.endsWith("."),
  );
  if (
    candidateLines.length !== 2 ||
    hasInvalidLine ||
    candidateText.trim().length === 0 ||
    candidateText.length > 400
  ) {
    throw new Error("entry must be two sentences and 1-400 characters");
  }
}

assertValidApology(lines, text);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
const temporaryPath = join(outputDir, ".entry.txt.tmp");
writeFileSync(temporaryPath, text, "utf8");
renameSync(temporaryPath, join(outputDir, "entry.txt"));
