# Workflow reference

## Memory contract

- INDEX is the router, CURRENT is the resume pointer, feature files are detailed execution logs.
- Update memory after verified milestones, decisions, interface changes and handoffs—not after every edit.
- Prefer paths, contracts, decisions and evidence over copied source code.
- Replace stale facts instead of accumulating contradictory prose. Keep DECISIONS append-only.
- Mark `confirmed`, `inferred`, or `TBD` where ambiguity matters.
- Log every meaningful user proposal and AI recommendation in IDEAS, including its status and reason. Mirror accepted work into PROJECT/ROADMAP and its feature file.
- Before substantive work or response, run a trace gate: persist any new/changed/rejected/deferred idea immediately; update the matching entry for clarifications and never rely on a later end-of-task summary.

## Question policy

Ask only when the answer changes scope, architecture, safety, ownership, cost or acceptance. Group closely related questions. Offer a recommended default and why. Useful discovery fields include users, problem, outcomes, projected scale, locale/payment market, content ownership, compliance, timeline and budget.

## Owner adaptation

Use PREFERENCES as a small local owner model, not model training. Confirm explicit stable preferences immediately; infer a pattern only after the same signal appears across two meaningful tasks and label it inferred with minimal dated evidence. Latest explicit correction wins. Keep project-specific scope in IDEAS/PROJECT, never infer sensitive traits or store secrets/private data, and let the user inspect/edit/delete entries. Cap active profile bullets at 20; merge or replace duplicates/stale hypotheses. Adapt suggestions and communication without overriding safety, privacy, evidence, quality or current-project constraints.

## Collaboration and Git

Identify the contributor and current work before assigning a feature. Check TEAM/CURRENT, open PRs and changed paths for overlap. Every accepted implementation, fix or refactor gets one owner and a new `feat|fix|refactor/<owner>/<slug>` branch from current `develop`; discovery/idea discussion does not create a branch. A solo contributor follows the same trail so progress remains resumable.

Before code, fetch and compare without modifying dirty work. Fast-forward a clean tracking `develop`, then claim the branch and record dependencies/contracts. For resumed work, compare commits/files with `origin/develop` since the checkpoint. If overlap or divergence exists, report commits, paths, owners and likely contract conflicts before integrating. Never pull over changes, reset/rebase shared history, force-push, auto-resolve by choosing one entire side, or hide conflict markers.

Coordinate frontend/backend with one versioned contract: actors/auth/ownership, request/response/error schemas, status codes, pagination/filter rules, idempotency, event/cache behavior and loading/empty/error/permission states. Coordinate all UI through approved tokens/components/motion and responsive rules. Assign contract ownership and update consumers/tests together; do not let either side invent an undocumented shape or visual rule.

After scoped quality and preview gates, update local memory, stage explicit product paths, commit, push only the work branch and open/update a PR into `develop`. The PR title states the outcome; its body includes problem/value, scope/non-scope, contracts/migrations, UI evidence when relevant, tests/commands, preview URL or reason unavailable, security/performance/accessibility risks, rollback and reviewer focus. The AI must stop at PR handoff. Only an authorized lead/reviewer may approve/merge into `develop`, promote to `main`, publish, tag or delete branches.

## Bug and improvement loop

1. Record environment/version and the smallest deterministic reproduction; preserve logs/screenshots without secrets.
2. Add a failing automated test when practical, otherwise a repeatable evidence check.
3. Trace root cause across the narrow task lane and shared contract; distinguish cause from symptom.
4. Implement the smallest complete fix without unrelated redesign. Preserve API/data compatibility or document migration.
5. Run regression, adjacent boundary, negative/security and performance checks proportional to risk.
6. Improve prevention only where evidence supports it: validation, invariant, observability, test, UX recovery or documentation. Record residual risk and rollback.

## Preview and hidden-risk gate

Before PR handoff, exercise the production artifact in the smallest justified preview environment. Inspect console/runtime errors, network/API failures, source-map/secret exposure, hydration/deep-link/back-forward, loading/empty/error/permission/long-data states, responsive/touch/keyboard/accessibility, font/icon/image/media requests, performance/layout shift and FE-BE contract mismatches. Backend-only work uses API/runtime preview or isolated integration services; frontend uses representative routes/viewports; full-stack validates at least one real client-to-data journey. If preview cannot run, record the exact blocker, command and residual risk—never mark it passed.

## Existing-project evidence order

1. Brain index and current state
2. Generated code map and manifests
3. Relevant routes/entrypoint
4. Direct dependencies and contracts
5. Tests and configuration
6. Wider search only when evidence is insufficient

## Session freshness

Use SESSION timestamps to bound Git inspection, not source reading. Before code work, inspect status/current branch/remote/upstream and fetch if a remote exists. Fast-forward pull only a clean tracking branch. For new work, update develop then branch. For resumed work, compare the feature with origin/develop and summarize commits since the last completed checkpoint; integrate safely and retest. If no remote exists, continue discovery and request its URL only when collaboration or push becomes relevant.

## Activation output

Classify before recommending: empty project → ask/propose ideas; existing code → continue from the bounded map; existing memory → resume its pointer; Plan AI package source → offer brain improvement or disposable-project validation. Report missing remote only as optional context unless push/PR/publish was requested. Prefer one recommended action and no more than three short choices.
