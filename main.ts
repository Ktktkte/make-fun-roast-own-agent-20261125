import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Roast Your Own Agent v2 — reads entry.txt next to this script and
// copies it byte-for-byte to $MAKEFUN_OUTPUT_DIR/entry.txt.
const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

// Gate: the entry must be one non-empty line of 1-140 characters.
// Kept as a named function so the check is one visible, testable unit
// and the main flow stays a straight read -> validate -> write.
function validateEntry(text) {
  if (!text || text.trim().length === 0) {
    throw new Error("entry.txt is empty or only whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry.txt must be a single line");
  }
  if (text.length < 1 || text.length > 140) {
    throw new Error(`entry.txt must be 1-140 characters, got ${text.length}`);
  }
}

const scriptDir = dirname(fileURLToPath(import.meta.url));
const text = readFileSync(join(scriptDir, "entry.txt"), "utf8");

validateEntry(text);

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
