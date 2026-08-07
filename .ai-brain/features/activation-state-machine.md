# Feature: Activation state machine and Git freshness

- Owner: Huynh Tan Loc
- Branch: feat/huynh-tan-loc/activation-state-machine
- Status: implemented; verification pending
- Updated: 2026-08-03

## Goal and user value

Make activation `1` choose the correct next action for an empty project, an existing codebase or an accepted build plan, while safely synchronizing collaborative Git work after breaks.

## Scope / non-scope

- Empty project: idea discovery/proposals first; no invented feature branch or remote blocker.
- Existing code: token-bounded code-derived plan; no unrelated product idea.
- Ready build/resume: Git freshness check before code changes.
- Persist session timestamps, commit and remote/upstream state.
- Fetch remote and fast-forward only safe clean tracking branches.
- Compare feature work with latest develop after breaks and retest after integration.
- Never pull over local changes, auto-resolve divergence or blindly merge main/develop.

## Acceptance criteria

- [x] State rules distinguish NEW_EMPTY, EXISTING_CODE and READY_TO_BUILD.
- [x] Fresh empty CURRENT stays discovery with Branch TBD.
- [x] Missing remote does not block idea discussion.
- [x] Existing source routes through bounded CODEBASE and relevant modules only.
- [x] SESSION records last completion and synchronization evidence.
- [x] Git policy uses fetch + clean `pull --ff-only` and checks origin/develop for resumed work.
- [x] Tests, syntax, sync, doctor and package checks pass.

## Design and flow

Activation reads preferences/AI selection, then CODEBASE mode and PROJECT completeness. Discovery occurs before branch operations. Implementation entry requires a session freshness check. Timestamps bound remote commit inspection so the AI summarizes only changes made during the break and opens source only when relevant.

## Algorithm and token strategy

Classification uses existing compact Markdown fields. Git metadata and commit summaries are inspected through commands rather than reading source. CODEBASE remains capped at 60 sampled files × 48KB; feature work expands dependencies one layer at a time.

## Test plan

- Assert empty init remains discovery/Branch TBD and AGENTS forbids early branch creation.
- Assert session template requires delayed Git sync, fetch and fast-forward-only pull.
- Retain existing 122-module bounded-scan test for code projects.
- Run tests, syntax, sync, doctor and npm package dry-run.

## Work log

- 2026-08-03: Implemented activation state classification, session checkpoints and safe remote freshness workflow.
- 2026-08-03: Initial test caught missing state-machine text in the npm template; fixed the packaging gap. Final verification passed: 3/3 tests, syntax, sync, doctor and npm package dry-run.
- 2026-08-03: Committed implementation as `d07ae93` (`feat: add activation and Git freshness states`). Push/PR remains pending because no remote is configured.
