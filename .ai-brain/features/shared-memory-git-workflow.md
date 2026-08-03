# Feature: Shared-memory Git workflow

- Owner: Huynh Tan Loc
- Branch: develop
- Status: verified
- Updated: 2026-08-03

## Goal and user value

Keep AI Brain plans, recommendations, decisions, feature progress and test evidence synchronized with source across contributors and AI agents.

## Scope / non-scope

- Commit project brain and AI instructions with source.
- Use `develop` as integration branch and owner-specific work branches for changes.
- Merge work into `develop`; promote to `main` only through a gated release.
- Do not automate remote creation, bypass review, force-push or commit secrets.

## Acceptance criteria

- [x] Generated INDEX routes agents to Git workflow and idea history.
- [x] Generated TEAM/GIT instructions define work branch → develop → main release flow.
- [x] Runtime contract requires Markdown updates before commit/push/PR/merge.
- [x] Existing local-memory exclusion behavior is removed.
- [x] Scanner recognizes Node ESM/CommonJS `.mjs` and `.cjs` source.
- [x] Automated tests and syntax checks pass.

## Design and flow

Contributor claims work in TEAM/CURRENT, branches from `develop`, updates the feature plan, implements and tests, records evidence, commits code plus memory, opens a PR to `develop`, then participates in a separate gated release PR to `main`.

## Data/API/security

Markdown contains plans and evidence but must never contain secrets, credentials, private keys or user data. Source scanning excludes common secret filenames.

## Test plan

Run `npm test`, `npm run check`, `npx plan-ai-brain sync`, and `npx plan-ai-brain doctor`.

## Work log

- 2026-08-03: Added shared-memory and develop-first policies across templates and Codex skill. Added GIT/IDEAS routing and mandatory pre-Git memory update rule. Fixed `.mjs/.cjs` source discovery. Tests: 3/3 passed; syntax check passed; doctor to be refreshed after final sync.
- 2026-08-03: Initialized Git on `develop` and committed the complete package plus AI Brain as `7d1d3d0` (`feat: initialize shared Plan AI Brain workflow`). Push is pending because no remote is configured.
