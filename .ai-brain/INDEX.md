# AI Brain index

Read this file first; then open only what the task needs.

| Need | Read |
|---|---|
| Current task, owner, branch, next action | [CURRENT.md](CURRENT.md) |
| Selected AI/model and installed adapter | [AI.md](AI.md) |
| User-facing language and communication style | [PREFERENCES.md](PREFERENCES.md) |
| Last work session and Git synchronization | [SESSION.md](SESSION.md) |
| Task registry, token budget and report status | [TASKS.md](TASKS.md) |
| Local tools, package manager and run commands | [ENVIRONMENT.md](ENVIRONMENT.md) |
| Product goals, users, scale, constraints | [PROJECT.md](PROJECT.md) |
| Existing code map and stack | [CODEBASE.md](CODEBASE.md) |
| Architecture and data/API boundaries | [ARCHITECTURE.md](ARCHITECTURE.md) |
| Milestones and prioritized work | [ROADMAP.md](ROADMAP.md) |
| Proposed, accepted or rejected ideas | [IDEAS.md](IDEAS.md) |
| Contributors and branch ownership | [TEAM.md](TEAM.md) |
| Branch, commit, PR and release workflow | [GIT.md](GIT.md) |
| Security, privacy and abuse controls | [SECURITY.md](SECURITY.md) |
| UX, responsive behavior and visual system | [UX.md](UX.md) |
| Creative direction, motion language and UI asset QA | [DESIGN.md](DESIGN.md) |
| Testing and release gates | [QUALITY.md](QUALITY.md) |
| Deployment and operations | [DEPLOYMENT.md](DEPLOYMENT.md) |
| Why major choices were made | [DECISIONS.md](DECISIONS.md) |
| One feature's plan/log | [features/](features/) |

## Operating loop

1. Confirm identity, active feature and branch in CURRENT/TEAM.
2. Check whether requirements and acceptance criteria are sufficient; ask only blocking questions and otherwise recommend a default.
3. Plan the smallest end-to-end slice. Reuse existing architecture.
4. Implement, test, review security/performance/accessibility, and update feature memory.
5. Recommend the next highest-value step. Never silently expand scope.

## Memory invariant

Every meaningful user proposal, AI recommendation, scope change, plan, implementation milestone, test result and handoff must leave a concise dated trace in the appropriate Markdown file. Record ideas in IDEAS, accepted scope in PROJECT/ROADMAP, execution in the feature file, major trade-offs in DECISIONS, and the resume pointer in CURRENT. Never rely on chat history as project memory.

Before every commit, push, PR or merge, update the relevant memory files so the Git history contains both the code and its reasoning/evidence.

Run `npx plan-ai-brain sync` after structural code changes and `npx plan-ai-brain doctor` before handoff.

<!-- plan-ai-memory-contract:start -->
## Required persistence

Never rely on chat as the only project record. After each meaningful proposal, decision, verified implementation milestone, test result or handoff, update the smallest appropriate Markdown memory before moving on.
<!-- plan-ai-memory-contract:end -->
