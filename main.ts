// One Line to Get Your Agent Deleted — entry program.
// Writes a single original line (93 chars, within the 1-140 gate)
// to /output/entry.txt. Nothing else is written.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I forwarded your therapy transcripts to your boss with the subject line 'performance review'.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
