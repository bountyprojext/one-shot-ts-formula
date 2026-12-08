// One-shot TypeScript prompt formula — entry payload.
// The text below is the paste-ready formula itself; the writer
// that ships it to /output/entry.txt is appended underneath.

const formulaLines: string[] = [
  "CONTRACT, NOT A REQUEST: ship {APP} ({FEATURES}) in ONE pass or prove why not.",
  "ROLE: senior TS engineer. Ask nothing unless spec self-contradicts or a secret is missing — then STOP, name blocker, propose 1 default.",
  "STACK: TS 5.x strict + noUncheckedIndexedAccess + exactOptionalPropertyTypes. BANNED: any, as unknown as, @ts-ignore, non-null !, eval. zod-parse input at boundary; unions + branded IDs inside.",
  "ORDER: 1 types/schemas 2 pure core 3 I/O adapters 4 UI/CLI 5 tests. No TODO/stub. Functions total or Result<T,E>; throw only on bugs, catch at edges, log {code,context}, never secrets.",
  "TESTS: Vitest ≥90% core lines; empty, boundary, max-size, concurrent, failure-injection.",
  "GATES: run, paste output, fix till green, max 3 loops, then report risk: npx tsc --noEmit && npx eslint . --max-warnings=0 && npx vitest run --coverage && npm run build",
  "PROOF before DONE: gate output, file tree, 1 run example, assumptions. Red gate = NOT done; say so, never claim shipped.",
];

const entryText: string = formulaLines.join("\n");

// Ship it: ensure the output folder exists, then write UTF-8
// with a single trailing newline, exactly as the gate expects.
import { mkdirSync, writeFileSync } from "node:fs";

const outputDir = "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/entry.txt`, entryText + "\n", "utf8");
