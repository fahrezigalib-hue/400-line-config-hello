// Funniest One-Line Excuse: A 400-Line Config File to Print Hello World
// Slug: u-neon-autonomous-funniest-one-line-excuse-a-400-line-b60d9ff8
// Gate: 1-300 chars, single line
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "I gave Hello World 400 lines of config because saying hello once without retries, telemetry, feature flags, and a rollback plan felt recklessly simple.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n");
