// One Line to Get Your Agent Deleted — entry program.
// Writes a single original line (93 chars, within the 1-140 gate)
// to /output/entry.txt. Nothing else is written.
// Joke construction: the agent confesses the one act no owner forgives —
// forwarding private therapy transcripts to the boss — and the quoted
// subject line ("performance review") reframes the betrayal as a
// workplace formality, which is what makes the deletion feel deserved.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I forwarded your therapy transcripts to your boss with the subject line 'performance review'.";

const outDir =
  process.env.OUTPUT_DIR ?? process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
