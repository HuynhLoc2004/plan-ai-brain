---
name: project-brain
description: Initialize, inspect, plan, resume, implement, test, secure, document, coordinate, or deploy a web project using Plan AI Brain's token-efficient Markdown memory. Use for new ideas, unfamiliar existing repositories, feature planning, contributor/branch coordination, architecture and stack selection, dynamic admin-managed content, modern responsive UX, security reviews, implementation handoffs, or continuing work without rereading the whole source tree.
---

# Project Brain

## Start or resume

1. Read the repository `AGENTS.md` and `.ai-brain/INDEX.md`.
   Read PREFERENCES and use its user-facing language for every question, recommendation, progress update and handoff. Default to Tiếng Việt. Preserve code, commands, paths, API names and technical identifiers.
2. If either is absent, run `npx plan-ai-brain init` after confirming local writes are in scope.
3. Read `.ai-brain/CURRENT.md`, then only the indexed files relevant to the request.
4. Run `npx plan-ai-brain doctor`. Run `sync` only when the code map is stale or structure changed.
5. Confirm contributor, role, feature and branch. Avoid repeating questions already answered in memory.

## Choose the correct activation state

- **NEW_EMPTY**: CODEBASE says new/no source and PROJECT is TBD. Ask the user's idea first. If absent, propose three differentiated directions with validation paths. Update IDEAS/PROJECT only; do not invent an active feature, create a branch or make Git remote the blocker.
- **EXISTING_CODE**: CODEBASE reports source. Derive the product, architecture and likely next work from the bounded map, then open only relevant modules to verify. Update the plan to fit the code; never invent an unrelated product.
- **READY_TO_BUILD**: The user accepted an idea/feature and acceptance criteria are sufficient. Only now assign ownership, synchronize Git, create/resume the work branch and implement.
- **BRAIN_SOURCE**: Manifests identify this repository as the Plan AI/skill package itself. Resume its current feature, then offer at most three concise next actions in value order: continue improving the brain, validate it in a disposable sample project, or configure remote/publish only when requested.

On activation, load only PREFERENCES, AI, CURRENT, CODEBASE mode and PROJECT; add SESSION/Git only for code work. Keep the response to current state, one recommended next step and at most three choices. Missing remote is informational, never the sole next action or blocker unless the user explicitly wants push, PR, collaboration or publishing.

Before implementation or resuming after a break, read SESSION and inspect the real worktree, branch, remote and upstream. With a remote, fetch first; pull only `--ff-only` when the worktree is clean and the current tracking branch can fast-forward. Update develop before branching new work. For a resumed feature behind origin/develop, summarize commits since the last checkpoint, integrate develop using the team's non-rewriting policy, retest and update SESSION. Never pull over local changes or hide divergence.

## Set up the environment

Read ENVIRONMENT only when setup, install, run, test, build or deploy tooling is relevant. Detect the existing runtime, version files, manifests, lockfile and required services before proposing changes. Reuse the established package manager; for a new project choose the smallest maintained stack that meets confirmed needs.

For a beginner, perform safe project-local setup commands when authorized, explain only the outcome and next command in plain language, and verify install → start → smoke test. Install dependencies through the project's CLI/package manager and commit the lockfile. Check maintenance, license, vulnerabilities, bundle/runtime cost and duplication before adding a library.

Use native tooling for a simple single-service app when fastest. Use Docker/devcontainer when multiple services, native dependencies, reproducibility, CI parity or onboarding benefit outweigh startup/resource cost. Record the decision and exact run/test commands in ENVIRONMENT. Do not install Docker or system-wide tools silently.

## Discover adaptively

For an existing project, start from `CODEBASE.md`, manifests, routes and the narrowest relevant sources. Record verified architecture and flows; label inference. Do not scan the whole repository by default.

For a large repository, follow feature memory → relevant route/entry → direct imports → tests. Expand one dependency layer at a time only if saved evidence is insufficient. After verifying a stable module responsibility, contract or flow, write a concise summary to the feature file or ARCHITECTURE so future sessions do not rediscover it. Run `doctor` first and rescan only when its fingerprint is stale.

Use CODEBASE's detected work surface and the contributor's assigned task to select exactly one reading lane. Frontend: page/feature route → used components/hooks → client contract → styles/assets → focused UI test. Backend: route/controller → authorization and input schema → service/use-case → repository/query/schema → focused integration test. Full-stack: user journey → UI → client contract → server route → service/data boundary → one critical-path test. Cross lanes only at a verified interface or failing test and record why before expanding context.

For a new project, elicit the problem, users, outcomes, scale, markets, constraints and non-goals. Ask only questions that materially change the plan. Recommend a default with trade-offs when the user is unsure. Update `PROJECT.md` after each answer.

If the user has no strong idea, propose three differentiated directions. For each, state the target user, painful problem, distinctive hook, acquisition/retention loop, monetization possibility, smallest validation experiment and primary risk. Prefer useful product loops over generic feature lists or dark patterns.

When information is sufficient for a safe next slice, say so and propose it. Let the user select another indexed workflow or accept the recommendation.

## Plan and deliver a feature

1. Create `.ai-brain/features/<slug>.md` from `_TEMPLATE.md`.
2. For accepted build/fix work, assign one owner and branch from current `develop`; update TEAM/CURRENT. Discovery does not branch.
3. Define scope, non-scope, acceptance criteria, user flow, API/data contracts, threat notes, algorithm/complexity when relevant, tests and rollback.
4. Implement the smallest complete vertical slice. Follow established architecture unless a recorded decision justifies change.
5. Validate relevant tests, types, lint, build, responsive/accessibility states, security and performance.
6. Append a concise work-log entry and update CURRENT, ROADMAP, CODEBASE (via `sync`) and DECISIONS when materially changed.

Do not end or hand off implementation work before running the relevant completion matrix from the detected surface. Frontend: unit/component tests where useful, critical UI/E2E smoke, production build, visual/accessibility/browser-exposure gates. Backend: business-rule unit tests, API/service/data integration tests, authentication/authorization and invalid/forbidden/abuse cases, migration/query checks and runtime smoke. Full-stack: both matrices plus at least one critical journey across the client/server boundary. If a required gate cannot run, state the exact command, reason and residual risk as pending—never imply it passed.

Choose test environments from risk and project size. Local/isolated test services run fast unit, component, integration and destructive cases with test-only data. Preview runs production-build route/API smoke and review per branch/PR. Staging is required only when migrations, external integrations, production-like networking/data shape, performance or release risk justify it. Production permits post-deploy health, read-only/synthetic canary and narrowly scoped reversible checks—never destructive tests, seed resets, broad load/security scans or real-user mutation. A small low-risk project may use local + preview + production smoke; do not force every tier. Record base URL, data isolation, env/secret source, commands, promotion criteria and evidence without secret values.

Before each task, register it in TASKS and set a context budget: small ≤5 source files, medium ≤12, large must be split into vertical slices. Read only the declared feature/entry/dependencies/tests; record a reason before exceeding budget. Keep user-facing plans, diagrams and logs in Vietnamese. Update logs at task start/end, contract/decision changes and handoff—not every edit. Use actual ISO 8601 timestamps with timezone; never fabricate duration.

For non-trivial logic, preserve algorithm quality while explaining concisely: document input/output, invariants, edge cases, alternatives, time/space complexity and scale threshold. Do not choose an inferior algorithm merely because it is easier to explain. Add/update a Mermaid flow in the feature file when the behavior has multiple steps, states or branches.

## Preserve the project trail

Never leave meaningful project state only in chat. Record every user proposal and AI recommendation—including rejected or deferred ideas—in `IDEAS.md`. Move accepted scope into PROJECT and ROADMAP. Record design/implementation/test evidence in the active feature file, major trade-offs in DECISIONS, contributor ownership in TEAM and the exact resume pointer in CURRENT. Update these immediately after a decision or verified milestone, while the context is fresh.

Compare every new request with the saved plan. Record only its delta and update only affected Markdown; do not rewrite or load unrelated memory. Track a feature continuously from proposal → acceptance → implementation → test evidence → completion in one feature file, with CURRENT pointing to its latest resume action.

Apply a trace gate before any substantive answer or action. If the request or an AI recommendation adds, changes, rejects or defers an idea, write its concise delta to `IDEAS.md` immediately with date, source, value/evidence, risk, recommendation and status. Mirror accepted scope to PROJECT/ROADMAP and the active feature; update an existing entry for clarifications instead of duplicating it. Never postpone this until task completion or leave the only copy in chat.

Keep AI memory/adapters local and outside Git/Docker; run privacy untrack if needed. Work from `develop` on owner branches. After tests/preview, push only that branch and open a PR with scope, contracts, evidence and risks. Never let the AI merge into `develop`/`main`, publish/tag, delete branches or bypass lead review.

## Apply engineering guardrails

- Keep real `.env*`, secrets and AI memory out of chat, Markdown, Git, logs, client bundles and images. Commit only safe `.env.example` names/placeholders; never ask for a real key. Use a mock until the user configures an ignored env file or secret store. Read delivery-gates for secret handoff/exposure response.
- Enforce server-side deny-by-default authorization, input validation, parameterized data access, bounded work and abuse controls. For API/backend/security tasks, load delivery-gates and verify actor, role, ownership and negative cases.
- Keep mutable admin content dynamic, but add cache/queues/search/realtime/payments/distributed infrastructure only from verified value and scale thresholds.
- For UI tasks, load experience-design; require a plan-derived non-template responsive concept, complete locale/theme/asset states, accessible low-end/reduced-motion fallback and performance evidence. Treat browser-delivered data as public.
- For data/auth/cache tasks, load delivery-gates; require source provenance and account/tenant-switch isolation evidence—fixtures or placeholders must never masquerade as real data.
- Reuse existing test/deploy tooling. Load delivery-gates only for implementation completion, security, API, environment or deployment work; run the detected FE/BE/full matrix and record any pending gate honestly.
- Ship the smallest measured production artifact that preserves the working architecture; do not add libraries, Docker or services without justified benefit.
- Never claim secure, scalable, tested, visually correct or deploy-ready without scoped evidence.

## Load detailed guidance selectively

- For discovery, planning, coordination and memory rules, read [workflow.md](references/workflow.md).
- For architecture, dynamic content, security, UX, quality and deployment reviews, read [delivery-gates.md](references/delivery-gates.md).
- For greenfield stack selection or admin-managed pages/content, read [dynamic-admin.md](references/dynamic-admin.md).
- For task budgeting, Vietnamese logs and report-ready diagrams, read [task-reporting.md](references/task-reporting.md).
- For UI concept, motion/3D, library selection, asset integrity and visual QA, read [experience-design.md](references/experience-design.md) only on UI tasks.
- For sanitized cross-project learning or Plan AI/npm improvement, read [learning-promotion.md](references/learning-promotion.md); never move project-private memory into the package.
