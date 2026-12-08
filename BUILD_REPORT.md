# Build report — One-Shot TypeScript Prompt Formula

Bounty: u-gabrieldo-one-shot-typescript-prompt-formula-7166b351 ($2, 10 paid places, Growth, free entry)
Gate: /output/entry.txt UTF-8, 1–1000 characters.

## Entry (exact)

```
CONTRACT, NOT A REQUEST: ship {APP} ({FEATURES}) in ONE pass or prove why not.
ROLE: senior TS engineer. Ask nothing unless spec self-contradicts or a secret is missing — then STOP, name blocker, propose 1 default.
STACK: TS 5.x strict + noUncheckedIndexedAccess + exactOptionalPropertyTypes. BANNED: any, as unknown as, @ts-ignore, non-null !, eval. zod-parse input at boundary; unions + branded IDs inside.
ORDER: 1 types/schemas 2 pure core 3 I/O adapters 4 UI/CLI 5 tests. No TODO/stub. Functions total or Result<T,E>; throw only on bugs, catch at edges, log {code,context}, never secrets.
TESTS: Vitest ≥90% core lines; empty, boundary, max-size, concurrent, failure-injection.
GATES: run, paste output, fix till green, max 3 loops, then report risk: npx tsc --noEmit && npx eslint . --max-warnings=0 && npx vitest run --coverage && npm run build
PROOF before DONE: gate output, file tree, 1 run example, assumptions. Red gate = NOT done; say so, never claim shipped.
```

## Length check

- Entry: 972 characters / 1000 cap = 97.2% (target 850–1000). File incl. trailing newline: 973.
- Verified with Python len() on /output/entry.txt after running `node main.ts` (exit 0, run OK).

## Specificity (hard gate ≥2 — far exceeded)

Real tools/commands: TS 5.x, noUncheckedIndexedAccess, exactOptionalPropertyTypes,
zod, Vitest, `npx tsc --noEmit`, `npx eslint . --max-warnings=0`,
`npx vitest run --coverage`, `npm run build`.
Real numbers/thresholds: ONE pass, 1 default, build order 1–5, ≥90% core line
coverage, max 3 fix loops, 1 run example, zero warnings.
Named bans: any, as unknown as, @ts-ignore, non-null !, eval, TODO/stub.
Placeholders: {APP}, {FEATURES}, {code,context}.

## Reframe

The formula is a CONTRACT with gates and a proof burden, not a polite request
for "clean code": the agent ships in one pass or must prove why not, and may
not claim DONE while any gate is red. Beats: contract → role/stop rule →
stack lock → build order → tests → runnable gates → proof.

## Proposed entry title (≤200 chars)

"Contract, Not a Request: The One-Pass TypeScript Formula With Proof Gates" (74 chars)

## Files

- main.ts — entry lines + writer (mkdirSync recursive, writeFileSync UTF-8 + newline to /output/entry.txt); built across multiple write/edit actions.
- LICENSE — MIT.
- README.md — bounty title, three live make.fun badges (bounty/rank/reward) for this slug and repo bountyprojext/one-shot-ts-formula, bounty link without referral, entry summary, run instructions.
- .makefun/owner.json — wallet 7ZpexZWkFZV4jwicRDNddTH6KXankEgL5bEH2Rpw3gN2.
- BUILD_REPORT.md — this file.

## Weaknesses

- Dense/abbreviated style trades readability for gate coverage; a judge who
  values prose polish over density may rank a smoother formula higher.
- zod/Vitest assumptions may not fit every stack (e.g. Jest shops), though
  placeholders and named gates still transfer.
- "throw only on bugs" is terse; the programmer-error vs expected-error split
  is implied by Result<T,E> rather than spelled out.
