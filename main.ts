// One Line, Real Pain: Deploying on a Friday
//
// The joke is the disproportion: the smallest, safest-looking change
// imaginable (a tooltip) takes down the one flow that makes money
// (checkout), and the tooltip — whose whole job is explaining things —
// ends up the only part of the site still doing its job.
//
// The program is deliberately deterministic: same line, same bytes,
// every run, using only the Node standard library.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entryLine =
  "My harmless Friday tooltip deploy killed checkout; the tooltip is now the only part of the site still explaining itself.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const outputPath = join(outputDir, "entry.txt");

mkdirSync(outputDir, { recursive: true });
writeFileSync(outputPath, `${entryLine}\n`, "utf8");
