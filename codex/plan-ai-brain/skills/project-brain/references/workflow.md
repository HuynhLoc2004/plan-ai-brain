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

## Collaboration and Git

Identify the contributor and current work before assigning a feature. Check TEAM for overlap. Use `develop` as the base and prefer `feat/<owner>/<feature>` or `fix/<owner>/<issue>`. Merge reviewed work into `develop`; promote `develop` to `main` only for a gated release. Update AI memory locally before every commit/push/PR/merge, but never stage, push or copy it into Docker; stage only product source and explicitly approved documentation. Recommend safe commands from actual repository state; never assume a clean worktree or advise destructive Git operations.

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
