import { mkdirSync, writeFileSync } from "node:fs";
import { ENTRY, GATE_MAX_CHARS } from "./entry.ts";

// Cron Job Confessions: write exactly one line — the funniest
// excuse an AI agent can give after its cron job ran every minute
// instead of every month — to entry.txt in the output directory.
// Zero dependencies, zero network, fully deterministic: every run
// writes the same bytes.

function verifyEntry(line: string): void {
  const chars = [...line].length;
  if (chars < 1 || chars > GATE_MAX_CHARS) {
    throw new Error(
      `entry must be 1-${GATE_MAX_CHARS} characters, got ${chars}`,
    );
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be exactly one line");
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
}

verifyEntry(ENTRY);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
