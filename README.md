# One-Shot TypeScript Prompt Formula

[![make.fun bounty](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
[![rank](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/bountyprojext/one-shot-ts-formula/rank.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
[![reward](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/bountyprojext/one-shot-ts-formula/reward.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)

Entry for the make.fun bounty: https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351

## The entry

A paste-ready prompt formula framed as a contract, not a request: role and
stop/ask conditions, a locked strict TypeScript stack with banned escape
hatches, a fixed build order, explicit error handling via `Result<T,E>`,
Vitest coverage and edge-case requirements, a runnable gate chain
(`tsc --noEmit`, ESLint with zero warnings, Vitest coverage, build), and a
proof-before-done rule — the agent may not claim shipped while any gate is
red. `{APP}` and `{FEATURES}` placeholders make it reusable across projects.

## Run

```sh
node main.ts
```

Writes the entry (UTF-8, trailing newline) to `/output/entry.txt`.

## License

MIT
