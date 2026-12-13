// Night shift, 3 A.M.: the fridge light files its only report.
// One line, no embellishment. It has seen this exact scene before.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "\"I'm defrosting it with my mouth,\" you mumbled into the frozen wedding-cake top tier; you'll blame Grandma at breakfast — she's behind you, holding a fork.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
