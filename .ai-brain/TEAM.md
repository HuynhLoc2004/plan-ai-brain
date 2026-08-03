# Team and branches

| Contributor | Role | Feature | Branch | Status | Last update |
|---|---|---|---|---|---|
| TBD | TBD | discovery | TBD | active | TBD |

## Git policy

- Use `develop` as the integration base. Create work from an up-to-date `develop` using `feat/<owner>/<feature>`, `fix/<owner>/<issue>`, `docs/<owner>/<topic>` or `chore/<owner>/<topic>`.
- One owner per feature branch. Push the work branch and merge it back into `develop` through a reviewed pull request after its acceptance criteria and quality gates pass.
- Keep `main` stable. Promote `develop` to `main` only through a release PR after the complete release gates pass; do not use `main` as a daily development base.
- Commit `.ai-brain/`, AGENTS/AI instructions and feature logs with the source so teammates share the same project trail.
- Update the relevant Markdown memory before each commit, push, PR and merge. The commit must contain code plus the plan/decision/test trail it changed.
- Never advise blind force-push, committing secrets, or pulling over uncommitted work.

<!-- plan-ai-initial-contributor:start -->
| Huynh Tan Loc | creator | discovery | TBD | active | 2026-08-03 |
<!-- plan-ai-initial-contributor:end -->
