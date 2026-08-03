# Feature: Beginner-friendly environment setup

- Owner: Huynh Tan Loc
- Branch: feat/huynh-tan-loc/beginner-environment-setup
- Status: implemented and verified; awaiting remote/PR
- Updated: 2026-08-03

## Goal and user value

Let a non-programmer start a strong web project while the AI selects, installs and verifies the simplest appropriate environment with minimal time and token cost.

## Scope / non-scope

- Detect and reuse existing runtime, package manager, lockfile and services.
- For greenfield work, recommend the smallest maintained stack meeting verified needs.
- Allow safe project-local CLI dependency installation with lockfiles and dependency review.
- Choose native setup or Docker/devcontainer from project evidence rather than habit.
- Record exact install/run/test/build commands and decisions in ENVIRONMENT.
- Enforce smooth UX performance budgets and secret-safe structured logging.
- Do not silently install system-wide tools, Docker, paid services or expose credentials.

## Acceptance criteria

- [x] Generated brain routes setup work to ENVIRONMENT.
- [x] Skill guides beginners in plain language and verifies install → start → smoke test.
- [x] Dependency policy checks maintenance, license, vulnerability, duplication and cost.
- [x] Docker decision has explicit benefits/cost criteria.
- [x] Security guidance redacts secrets/tokens/headers/cookies/passwords/PII from logs.
- [x] UX guidance includes measurable budgets, low-end devices and slow networks.
- [x] Automated tests, syntax, sync, doctor and package checks pass.

## Design and flow

Inspect first, recommend one default, explain the outcome plainly, execute safe project-local commands, verify each stage and persist exact commands. Add infrastructure only when requirements justify its operational cost.

## Data/API/security

Use server-side secret management and environment validation. Logs use allowlisted structured fields with redaction; browser bundles never contain privileged keys. Review third-party dependencies before installation and retain the lockfile.

## Test plan

Assert generated ENVIRONMENT contains native-vs-Docker decision guidance, beginner verification steps and dependency checks. Run full tests, syntax, sync, doctor and package dry-run.

## Work log

- 2026-08-03: Added environment router/template, beginner setup workflow, dependency/Docker decision rules, UI performance budgets and secret-safe logging guidance.
- 2026-08-03: Verification passed: 3/3 automated tests, Node syntax checks, codebase sync, brain doctor and npm package dry-run.
- 2026-08-03: Committed implementation as `a5d4cd0` (`feat: guide beginner-friendly secure setup`). Push/PR remains pending because no remote is configured.
- 2026-08-03: Resumed Project Brain, refreshed the codebase snapshot to 36 indexed files, and verified `node ./bin/plan-ai.mjs doctor` passes. Latest local branch commit before this memory update: `a1a074b`.
- 2026-08-03: Merged locally into `develop` as `32f6cd4`; remote push remains pending.
