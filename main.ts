import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Word choice: "Groundhog"
// Monday is not just tiredness — it is repetition. The same alarm, the same
// commute, the same inbox, as if last week never ended. "Groundhog" borrows
// the Groundhog Day time-loop: one word that instantly lands that looping
// dread, with wit instead of a groan. It is fresh, standalone, and unmistakably
// about a Monday.
const WORD = "Groundhog";

function writeEntry(): void {
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outputDir, { recursive: true });
  const content = `${WORD}\n`;
  writeFileSync(join(outputDir, "entry.txt"), content, "utf8");
}

writeEntry();
