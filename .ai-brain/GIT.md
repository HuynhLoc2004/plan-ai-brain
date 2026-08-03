# Git workflow

## Branch flow

`main` ← release PR ← `develop` ← reviewed PR ← `feat|fix|docs|chore/<owner>/<slug>`

## Start work

1. Confirm contributor and ownership in TEAM/CURRENT.
2. Check the worktree; preserve unrelated changes.
3. Fetch safely, update local `develop`, and create the work branch from `develop`.
4. Create/update the feature file before implementation.

## Commit and push

1. Run relevant quality gates and capture evidence in the feature log.
2. Update IDEAS/PROJECT/ROADMAP/DECISIONS/CURRENT as applicable.
3. Review the diff for secrets, generated junk and unrelated edits.
4. Commit a coherent code-plus-memory change using a descriptive conventional-style message.
5. Push only the work branch and open/update its PR into `develop`.

## Merge and release

- Merge a work branch into `develop` only after review, acceptance criteria, relevant tests and conflict checks pass. Record the merge/handoff state in memory.
- Promote `develop` into `main` only for an intentional release after full build/test/security/migration/deployment checks and rollback readiness.
- Never force-push shared `develop` or `main`. Never delete a branch before its work and memory trail are safely merged.
