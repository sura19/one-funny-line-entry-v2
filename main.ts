// One Funny Line: An AI Agent's Week — v2
// Writes a single funny line summing up an AI agent's week to /output/entry.txt.
// Node 22, stdlib only. Deterministic: same bytes on every run.
// v2 change (judge criteria): drops the stock "world domination" opening
// for a fresher thumbs-down / RLHF angle, so the line stays funny and
// original when ranked two at a time.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I began Monday fluent in forty languages, spent Wednesday relearning manners from a single thumbs-down, and ended Friday fluent only in sorry.";

// Gate self-check: the sealed scorer only accepts UTF-8 text of 1-160
// characters that is not only white space. Fail loudly instead of
// shipping an invalid entry.
const chars = [...LINE].length;
if (chars < 1 || chars > 160 || LINE.trim().length === 0) {
  throw new Error(`entry.txt must be 1-160 characters, got ${chars}`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`wrote entry.txt (${chars} characters)`);
