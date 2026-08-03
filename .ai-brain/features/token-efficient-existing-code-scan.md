# Feature: Token-efficient existing-code scan

- Owner: Huynh Tan Loc
- Branch: feat/huynh-tan-loc/token-efficient-scan
- Status: verified
- Updated: 2026-08-03

## Goal and user value

Scan a large existing repository once into a bounded, useful Markdown routing map so later AI sessions can resume from memory and open only the smallest relevant source slice.

## Scope / non-scope

- Detect code changes with path, size and modified-time fingerprinting.
- Prioritize entrypoints, routes, APIs, schemas, services, auth and config.
- Extract bounded import/export and architectural signals without copying source.
- Cap Markdown lists and samples regardless of repository size.
- Do not claim full semantic understanding or replace verification from relevant source.

## Acceptance criteria

- [x] Read at most 60 high-signal source files.
- [x] Read at most the first 48KB of each selected file.
- [x] Store concise paths/imports/exports/signals rather than source bodies.
- [x] Detect source content changes as a stale snapshot.
- [x] Exclude common secret files.
- [x] Guide agents through feature → route/entry → direct dependency → test.
- [x] Stress test more than 120 modules while keeping CODEBASE under 30KB.

## Design and flow

Directory walk collects metadata without reading source bodies. A deterministic score selects high-signal modules. The scanner samples bounded prefixes, extracts imports/exports and coarse architecture signals, then writes a capped routing map. Later agents expand one dependency layer only when saved evidence is insufficient.

## Algorithm and complexity

Walk is O(F) for F files. Sorting is O(F log F). Source sampling is capped at 60 × 48KB, so content-read cost remains bounded even when repository source count grows.

## Test plan

- Existing fixture with 122 modules, route import and service export.
- Assert only 60 modules sampled and generated Markdown remains below 30KB.
- Assert `.env` and its contents are absent.
- Modify source after sync and assert doctor reports stale.
- Run syntax checks and project doctor.

## Work log

- 2026-08-03: Implemented bounded high-signal scanner and progressive source-resume protocol. Tests: 3/3 pass, including 122-module stress fixture; syntax check pass; project doctor current.
- 2026-08-03: Committed implementation as `efe5d30` (`feat: add token-efficient existing code scan`). Push/PR is pending because no remote is configured.
- 2026-08-03: Merged locally into `develop` as merge commit `8b9e402` after tests passed. Remote push remains pending.
