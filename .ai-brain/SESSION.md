# Work session checkpoint

- Last session started: 2026-08-03
- Last session completed: 2026-08-07T11:00:26+07:00 (token-task-reporting verified)
- Last completed feature/milestone: Token-budgeted Vietnamese task reporting committed
- Last local commit: `f844dfb` feat: add token-budgeted Vietnamese task reports
- Last remote fetch: never
- Remote: none configured
- Upstream branch: none
- Remote changes since last session: unavailable without remote
- Worktree at checkpoint: source clean after implementation commit; reporting checkpoint pending

## Resume and synchronization policy

Before implementation or resuming code—not before initial idea discovery—inspect the actual worktree, current branch, remote and upstream. If no Git repository exists, determine whether this is a new local project or should be cloned from an existing remote. If there is no remote, continue discovery and request a remote URL only when collaboration/push is needed.

With a remote, fetch first. Pull only `--ff-only` when the worktree is clean and the current branch tracks an upstream that can fast-forward. Before new feature work, update develop from origin/develop, then branch. For resumed feature work behind origin/develop, summarize commits since the last completed checkpoint, integrate develop without rewriting shared history, retest and update this file.
