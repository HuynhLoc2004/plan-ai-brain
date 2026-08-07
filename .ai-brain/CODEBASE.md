# Codebase snapshot

Updated: 2026-08-03T03:35:43.481Z
Fingerprint: `20526441a3a16456`
Mode: existing project

## Resume protocol

Read this snapshot before source. For a task, open only its feature file, the listed route/entry module, direct imports, and relevant tests. Expand outward only when evidence is insufficient.

## Inventory

- Files indexed: 40
- Source files: 7
- Tests: 1
- Languages by extension: mjs=7
- Package: plan-ai-brain
- Scripts: postinstall, test, check, pack:check
- Runtime dependencies: none

## Manifests

- `package.json`

## Likely routes and entry areas

- None detected

## High-signal module index (7/7 source files sampled)

- `bin/plan-ai.mjs` — imports=node:process,../lib/cli.mjs
- `bin/postinstall.mjs` — imports=node:path,node:process,node:url,../lib/cli.mjs
- `lib/cli.mjs` — signals=UI,auth; imports=node:fs/promises,node:path,node:readline/promises,node:process,./templates.mjs,./fs-utils.mjs,./scanner.mjs; exports=run
- `lib/fs-utils.mjs` — imports=node:fs/promises,node:path; exports=exists,writeIfMissing,upsertSection,safeRelative
- `lib/scanner.mjs` — signals=server,UI,data,auth,async,cache; imports=node:fs/promises,node:path,node:crypto,./fs-utils.mjs; exports=scanProject,renderCodebase
- `lib/templates.mjs` — signals=UI,auth,async,cache; exports=files
- `test/cli.test.mjs` — signals=UI,auth; imports=node:test,node:assert/strict,node:fs/promises,node:os,node:path,node:child_process,../services/api; exports=Home,api,value$,changed

## Source map

- **bin/** — 2 files; examples: `bin/plan-ai.mjs`, `bin/postinstall.mjs`
- **lib/** — 4 files; examples: `lib/cli.mjs`, `lib/fs-utils.mjs`, `lib/scanner.mjs`, `lib/templates.mjs`
- **test/** — 1 files; examples: `test/cli.test.mjs`

> Generated bounded summary: at most 60 high-signal files and 48KB per selected file. It stores paths/contracts, not source. Confirm behavior from the smallest relevant files before changing code.
