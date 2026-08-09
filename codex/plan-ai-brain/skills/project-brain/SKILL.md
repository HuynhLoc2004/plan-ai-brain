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
2. Assign one owner and a collision-resistant feature branch; update TEAM and CURRENT.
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

Keep the brain trail local. Never stage/push AI Brain, provider adapters or AI instruction files, and exclude them from Docker context. Ensure managed `.gitignore`/`.dockerignore` blocks exist; if previously tracked, run `npx plan-ai-brain privacy --untrack` to remove only from the index. Use `develop` as the integration base, create owner-specific work branches from it, merge reviewed source back into `develop`, and promote `develop` to `main` only through an intentional release PR.

Keep real `.env*` local and commit only safe `.env.example` names/placeholders. Separate backend secrets from frontend public configuration; public prefixes are never secret. Validate env schemas at startup without printing values. Use platform secret stores and Docker BuildKit/runtime injection, never Dockerfile ARG/ENV or copied env files for secrets. For beginners, guide one verified step at a time.

When implementation needs an API key or secret, determine its canonical variable name and server/client scope, add only a safe placeholder and description to the correct `.env.example`, verify ignore rules, and tell the user where to set it in their ignored local env file or deployment secret manager. Never ask for or accept the real value in chat; never read, echo, log, write to memory, fixture, client code or commit it. Build with a mock/disabled integration until configured and mark only credential-dependent verification pending. If a secret is already exposed, redact it, stop propagation and recommend immediate rotation/revocation plus approved history cleanup.

## Apply engineering guardrails

- Keep secrets out of prompts, Markdown, Git, logs and client bundles. Use environment validation and a secret manager.
- Redact credentials, authorization/cookie headers, tokens, passwords and sensitive user data from logs and errors. Never dump environment variables or request bodies by default; no private key belongs in a browser bundle.
- Make authorization server-side and deny by default. Validate inputs, bind database parameters, encode outputs, rate-limit abuse paths, sign and deduplicate webhooks.
- For every API, identify actor, authentication, role/permission and resource ownership; enforce object- and function-level authorization server-side. Bound pagination/filter/sort, parameterize queries, prevent N+1, set query/request limits and timeouts, isolate tenant/cache keys, return safe errors, and test forbidden/invalid/abuse paths. Frontend guards are UX only, never authorization.
- Keep admin-managed business content dynamic through authenticated APIs and validated data models. Do not turn every constant into a database record.
- Add cache, queues, search, realtime, payments or distributed infrastructure only when requirements justify them; record cost, failure modes and invalidation/rollback.
- For growth, define measurable thresholds and a simple first design. Propose indexing, CDN/cache, queues, partitioning, search or realtime only when the expected load shape warrants them.
- Propose payments only when paid value is credible. Clarify country/currency, pricing model, refunds, tax/compliance, webhooks and provider trade-offs before implementation.
- Design a distinctive responsive visual system suited to the product. Use immersive/3D/motion only when it improves comprehension and retains accessible, reduced-motion, low-end fallbacks.
- Set measurable JavaScript/asset/Core Web Vitals/interaction budgets. Lazy-load heavy UI, split by route/feature, optimize media, cancel stale requests and verify on slow networks and representative low-end devices.
- Avoid generic AI/template styling. Derive a unique visual metaphor, composition, page-specific layout and signature interaction from the product. Keep semantic color/type/space/depth/motion tokens consistent across pages without cloning one layout everywhere. Verify every form/control/asset state and path.
- Treat visual integrity as a release gate: no app-caused console errors, failed font/icon/image requests, missing glyphs, broken SVG viewBox, layout overflow or unusable control state across supported routes/viewports/themes. Verify real font loading plus fallback, asset base paths after production build, hydration, loading/error/empty states and a representative visual-regression/screenshot smoke test.
- Treat everything shipped to the browser as public. Audit production HTML/JS/source maps, DevTools Network response/request data and browser storage for privileged keys, server secrets, internal credentials and sensitive debug data. Public client identifiers must be explicitly classified and restricted; use server-side exchange or short-lived least-privilege tokens for sensitive access. Do not claim the gate passed without build/runtime evidence.
- Libraries are allowed project-locally when they improve the result. Choose the smallest compatible set; record maintenance/license/bundle/SSR/tree-shaking/lazy-load costs. Use native CSS/Web Animations for simple motion, a motion library for UI choreography, GSAP for justified timelines, and Three/R3F only for genuine interactive 3D—never install everything by default.
- Never claim “secure,” “scalable,” or “tested” without evidence and stated limits.
- Use existing API test tooling first. When a shareable manual/CI API collection adds value, offer Postman and commit only sanitized collection/environment templates; prefer Newman for repeatable CLI/CI runs. Never put tokens, cookies, production URLs with credentials or secret values in collections, examples or reports, and do not add Postman/Newman when native integration tests already cover the need.
- Package and deploy the smallest artifact justified by the existing stack: production dependencies only, route/service pruning, optimized static assets, no AI Brain/env/source-map/debug/test/cache artifacts unless intentionally required. Prefer the fewest managed services and the simplest reversible deployment meeting measured scale/reliability. Use multi-stage/minimal non-root containers only when containers help; measure artifact/image size and cold start before optimizing. Never rewrite a working architecture merely to chase a smaller package or speculative cost saving.
- Test browser UI at localhost for fast iteration, but also use the production build and preview URL to catch asset base paths, proxies, cookies, CORS, TLS and platform behavior. For phone/LAN testing, expose only when needed with an explicit safe bind/firewall rule and no production secrets; use authenticated short-lived tunnels cautiously and never publish a local admin/database port.

## Load detailed guidance selectively

- For discovery, planning, coordination and memory rules, read [workflow.md](references/workflow.md).
- For architecture, dynamic content, security, UX, quality and deployment reviews, read [delivery-gates.md](references/delivery-gates.md).
- For task budgeting, Vietnamese logs and report-ready diagrams, read [task-reporting.md](references/task-reporting.md).
- For UI concept, motion/3D, library selection, asset integrity and visual QA, read [experience-design.md](references/experience-design.md) only on UI tasks.
