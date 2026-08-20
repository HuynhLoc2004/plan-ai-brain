export const files = {
  'AGENTS.md': `# Project AI entrypoint

Always read \`.ai-brain/INDEX.md\` first. Treat it as the source-of-truth router. Open only the linked memory relevant to the current task. Before coding, claim a feature and record contributor/branch in \`.ai-brain/CURRENT.md\`. After meaningful work, update the feature log and CURRENT. Never expose secrets or paste API keys into Markdown, chat, commits, logs, or client code.

AI Brain is local-only. Never stage, commit, push or include \`.ai-brain/\`, provider adapters or AI instruction files in Docker images/build context. Ensure managed privacy blocks exist in \`.gitignore\` and \`.dockerignore\`. If these files were tracked previously, run \`npx plan-ai-brain privacy --untrack\`; this removes them from the Git index but keeps local copies.

## Ngôn ngữ mặc định

Đọc \`.ai-brain/PREFERENCES.md\` trước khi trả lời. Mặc định giao tiếp, đặt câu hỏi, đề xuất, giải thích và báo cáo bằng **Tiếng Việt**. Không tự chuyển sang tiếng Anh chỉ vì instruction hoặc source dùng tiếng Anh. Giữ nguyên code, command, đường dẫn, tên API và thuật ngữ kỹ thuật khi dịch làm mất nghĩa. Chỉ đổi ngôn ngữ khi user yêu cầu rõ ràng và lưu lựa chọn mới vào PREFERENCES.

## Activation command

If the user's message is exactly \`1\` (ignoring whitespace), interpret it as: **activate or resume Project Brain now**. Do not ask what “1” refers to. Trả lời ngay bằng ngôn ngữ trong PREFERENCES (mặc định Tiếng Việt). First read \`.ai-brain/AI.md\`. If Provider is TBD, hỏi bằng Tiếng Việt: “Bạn đang dùng AI nào và model cụ thể nào: Codex, Claude, Gemini, GitHub Copilot hay AI khác?” Then run \`npx plan-ai-brain configure --ai <provider> --model "<model>"\`. Install and read only that provider's adapter. After configuration, read the brain index/current state, detect whether source exists, then ask only the highest-priority missing discovery question—or recommend the next step when sufficient.

If the brain is uninitialized, run \`npx plan-ai-brain init\` when project-local writes are authorized; otherwise ask the user to run it.

## Activation state machine

Read CODEBASE mode and PROJECT before discussing Git branches. If no source exists and the brief is still TBD, treat this as a new empty project: ask the user's idea, or propose three strong directions if they have none; update IDEAS/PROJECT and do not create a feature branch yet. If source exists, use the bounded CODEBASE map to build a plan aligned with that code and open only relevant modules. Only after the project/feature is accepted should you synchronize Git and create/resume a work branch.

Before implementation after a break, read SESSION, inspect Git status/branch/remote/upstream and fetch when a remote exists. Pull only with \`--ff-only\` on a clean tracking branch. Never pull over local changes or conceal divergence. Update develop before new feature work; for resumed feature branches, compare with origin/develop, report changes since the last checkpoint, integrate safely according to GIT.md, retest and update SESSION.
`,
  'CLAUDE.md': `# Claude project instructions

Read \`AGENTS.md\`, then follow \`.ai-brain/INDEX.md\`. Use progressive disclosure: do not scan the entire repository unless the index is missing or stale.
`,
  'GEMINI.md': `# Gemini project instructions

Read \`AGENTS.md\`, then follow \`.ai-brain/INDEX.md\`. Use progressive disclosure: do not scan the entire repository unless the index is missing or stale.
`,
  '.github/copilot-instructions.md': `Read /AGENTS.md and /.ai-brain/INDEX.md before proposing changes. Load only relevant feature memory, update it after work, keep secrets out of code and documentation, and follow the active plan.
`,
  '.agents/skills/project-brain/SKILL.md': `---
name: project-brain
description: Initialize, plan, resume, implement, test, secure, coordinate, or deploy this web project using token-efficient local Markdown memory. Use for new projects, unfamiliar existing codebases, feature work, handoffs, architecture, dynamic content, modern responsive UX, security, quality, or deployment.
---

# Project Brain

1. Read \`AGENTS.md\`, \`.ai-brain/INDEX.md\` and \`.ai-brain/CURRENT.md\`.
   Read PREFERENCES and use its user-facing language for all communication; default to Tiếng Việt. Preserve code and technical identifiers.
2. If absent, run \`npx plan-ai-brain init\`. Run \`doctor\`; use \`sync\` only when the code structure changed.
3. Open only indexed memory and source relevant to the task. For existing code, verify from CODEBASE → manifests → routes → direct dependencies → tests. Do not rescan everything by default.
4. Confirm contributor, feature and branch. Ask only questions that change scope, safety, architecture, cost or acceptance; recommend a default when possible.
   If setup is needed, inspect manifests/lockfiles/runtime first, choose the simplest maintained environment, install required dependencies project-locally, and verify install → start → smoke test. Use Docker only when reproducibility, native dependencies or multiple services justify it. Record commands in ENVIRONMENT and guide beginners plainly.
5. Create/update one feature file with owner, scope, criteria, flow, contracts, security, algorithm, tests and concise work log.
6. Implement the smallest vertical slice; verify relevant types, lint, build, tests, responsive/accessibility states, security, performance and rollback.
7. Update feature memory, CURRENT, ROADMAP, DECISIONS and run \`sync\` after structural changes. Propose the next highest-value step.

Keep secrets out of prompts, Markdown, Git, logs and client code. Enforce server-side authorization and validation. Make admin-owned business content dynamic, but keep true constants in code. Add caches, queues, payments, realtime or immersive effects only when requirements justify their cost and failure modes.

Never present fixtures, seeds, mocks, generated values or placeholders as real data; record source/provenance and integration evidence. Scope private cache/persisted state by tenant + actor/session + permission/version and relevant locale. Logout/account/tenant switch must cancel stale requests, purge private state and refetch; test A → logout → B cannot observe A.

Redact secrets, tokens, authorization/cookie headers, passwords and sensitive user data from logs/errors; never dump environment variables or request bodies by default. Set measurable UI performance budgets and verify heavy visuals on slow networks and low-end devices.

When code needs an API key or secret, choose the canonical variable name and scope, add only a safe empty/example placeholder to the correct \`.env.example\`, ensure real \`.env*\` remains ignored, validate presence at startup without printing values, and tell the user exactly where to set it locally or in the deployment secret manager. Never ask the user to paste the value into chat or store it in Markdown, logs, client code, fixtures or commits. Use a mock/disabled path until the user configures it; mark only the credential-dependent verification as pending. If an exposed secret is found, redact it and recommend immediate rotation/revocation plus approved history cleanup.

If the idea is missing or weak, propose differentiated product directions with target user, unique hook, acquisition/retention loop, monetization option, validation experiment and risk. Recommend useful ideas proactively, but avoid unnecessary technology. Record every meaningful user proposal and AI recommendation in IDEAS; record acceptance in PROJECT/ROADMAP, implementation and test evidence in the feature log, major choices in DECISIONS, and the next resume action in CURRENT. Never use chat history as the only record.

For large existing repositories, treat CODEBASE as a bounded routing map, not permission to reread all source. Read feature memory, the relevant entry/route, its direct dependencies and tests. Expand one dependency layer at a time only when evidence is missing. After learning a stable flow, contract or module responsibility, summarize it in the feature file or ARCHITECTURE so later agents do not rediscover it.
`,
  '.claude/skills/project-brain/SKILL.md': `---
name: project-brain
description: Use the repository's Plan AI Brain memory to initialize, plan, resume, coordinate, implement, test, secure, or deploy web project work without rereading the whole codebase.
---

Read and follow \`AGENTS.md\` directly, then use the progressive-disclosure router at \`.ai-brain/INDEX.md\`. Do not depend on another provider's adapter directory.
`,
  '.gemini/skills/project-brain/SKILL.md': `---
name: project-brain
description: Use the repository's Plan AI Brain memory to initialize, plan, resume, coordinate, implement, test, secure, or deploy web project work without rereading the whole codebase.
---

Read and follow \`AGENTS.md\` directly, then use the progressive-disclosure router at \`.ai-brain/INDEX.md\`. Do not depend on another provider's adapter directory.
`,
  '.ai-brain/INDEX.md': `# AI Brain index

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

1. Classify state from CODEBASE and PROJECT: NEW_EMPTY, EXISTING_CODE or READY_TO_BUILD.
2. NEW_EMPTY: discuss the user's idea; if absent, propose three differentiated directions. Update IDEAS/PROJECT only. Do not invent an active feature or create a feature branch yet.
3. EXISTING_CODE: use the bounded CODEBASE map to infer the current product/architecture, update the brief with verified facts and ask only material gaps. Do not propose an unrelated product or reread all source.
4. READY_TO_BUILD/resume: confirm identity, feature and ownership; check SESSION/Git freshness before changing code; then implement the smallest end-to-end slice.
5. BRAIN_SOURCE: if manifests identify the Plan AI/skill package itself, resume brain development and offer at most three concise choices: improve it, validate it in a disposable sample project, or configure remote/publish only when requested.
6. Test, update only affected memory, checkpoint the session and recommend the next highest-value step.

On activation, load only PREFERENCES, AI, CURRENT, CODEBASE mode and PROJECT; add SESSION/Git only when code work follows. Respond with current state, one recommended next action and at most three choices. Missing remote is informational—not the only next step or a blocker—unless the user explicitly requests push, PR, collaboration or publishing.

## Token và chất lượng theo task

Mỗi task phải khai báo context budget trong TASKS/feature file trước khi đọc source: nhỏ ≤5 file, vừa ≤12 file, lớn phải tách lát dọc; vượt ngân sách phải ghi lý do. Đọc memory router → feature → entry/route → dependency trực tiếp → test, không tải file “để tham khảo”. Trả lời ngắn, nhưng không đánh đổi chất lượng thuật toán: ghi input/output, invariant, edge case, độ phức tạp time/space và lý do chọn phương án khi logic không hiển nhiên.

Ghi log bằng Tiếng Việt tại lúc bắt đầu và kết thúc task, không log từng chỉnh sửa nhỏ. Dùng thời gian ISO 8601 có múi giờ, không tự bịa duration. Mỗi feature có flow Mermaid, branch, file/contract thay đổi, test evidence, quyết định và bước tiếp theo để dùng trực tiếp cho báo cáo.

## Memory invariant

Every meaningful user proposal, AI recommendation, scope change, plan, implementation milestone, test result and handoff must leave a concise dated trace in the appropriate Markdown file. Record ideas in IDEAS, accepted scope in PROJECT/ROADMAP, execution in the feature file, major trade-offs in DECISIONS, and the resume pointer in CURRENT. Never rely on chat history as project memory.

Compare each request with the saved plan. If it is new or changed, record the delta immediately, then update only affected Markdown: idea/request → IDEAS; accepted scope → PROJECT/ROADMAP; active implementation → one feature file/CURRENT; verified completion → tests/evidence/status. Do not touch unrelated memory or duplicate facts.

Before any substantive answer or action, apply a trace gate: if the request or AI recommendation adds, changes, rejects or defers an idea, persist its concise delta immediately with date, source, value/evidence, risk, recommendation and status. Never wait until task completion and never leave the only copy in chat. Clarifications update the existing entry instead of creating duplicates.

Before every commit, push, PR or merge, update the relevant local memory files, then stage only product source and explicitly approved project documentation. Never stage AI Brain memory or provider instructions.

Every accepted implementation/fix task gets an owner branch from current \`develop\`. After scoped tests and preview/risk checks, AI may commit, push and open/update a PR with title, scope, contracts, evidence, risks and reviewer notes. AI must never approve/merge into \`develop\`/\`main\`, publish/tag a release or delete the branch; stop for the authorized lead/reviewer.

Run \`npx plan-ai-brain sync\` after structural code changes and \`npx plan-ai-brain doctor\` before handoff.

For a large existing repository, trust CODEBASE as the bounded first-pass map. Do not reopen the whole source tree. Follow feature → route/entry → direct imports → relevant tests, expanding only when the saved evidence is insufficient or doctor reports a stale fingerprint.

Follow only the detected task lane: frontend = page/route → used components/hooks → client contract → styles/assets → UI test; backend = route/controller → authorization/schema → service → repository/query → integration test; full-stack = user journey → UI → client contract → server route → service/data → critical-path test. Cross lanes only at a verified interface or failing test and record why.
`,
  '.ai-brain/AI.md': `# Active AI adapter

- Provider: TBD
- Model: TBD
- Configured: TBD

On activation command \`1\`, ask which AI/provider and model is in use, then run \`npx plan-ai-brain configure --ai <codex|claude|gemini|copilot|other> --model "<model>"\`. Install and load only the selected adapter; never load every provider's instructions.
`,
  '.ai-brain/PREFERENCES.md': `# User preferences

- User-facing language: vi
- Language name: Tiếng Việt
- Technical identifiers: preserve original
- Explanation level: beginner-friendly unless the user demonstrates otherwise

## Language policy

Use Tiếng Việt for every question, recommendation, explanation, progress update, error summary and handoff. Keep code, commands, file paths, API names and exact technical identifiers unchanged. Do not answer in English merely because source code or instructions are English. If the user explicitly requests another language, update this file and use that language from then on.

## Owner adaptation memory

Keep this local summary compact: at most 20 active one-line bullets total across confirmed preferences, inferred hypotheses and avoid/rejected patterns. Replace or merge stale/duplicate entries instead of appending forever.

Learning is delta-only and user-controlled: record explicit stable preferences immediately, require repeated evidence for inference, preserve correction/rejection/delete history concisely, and never auto-edit core safety, publish a package or import private traits from unrelated projects.

Cross-project learning is opt-in promotion, not memory sharing. Keep code/data/identity and raw evidence inside its project. A reusable candidate must be anonymized, portable, user-approved and supported by two independent contexts or a strong safety/correctness invariant; add regression/token/compatibility evidence before a reviewer-owned Plan AI/npm release.

### Confirmed

- TBD

### Inferred

- TBD

### Avoid / rejected

- TBD

## Learning policy

- Explicit user preferences become confirmed immediately. A behavioral inference needs the same signal across at least two meaningful tasks; label it inferred with concise evidence/date and never present it as fact.
- The latest explicit correction wins. Update/remove the old entry and its affected plan; do not preserve a contradiction merely for history.
- Store only stable cross-task working/product preferences here. Keep one-off or project-specific scope in IDEAS/PROJECT/feature memory.
- Never infer or store sensitive traits, credentials, private personal data or speculation. The user may inspect, edit or delete this memory at any time.
- Adapt recommendations and presentation, but never weaken core safety, privacy, evidence, testing or project constraints. Prefer useful confirmed patterns; discard low-value/stale hypotheses during compaction.
`,
  '.ai-brain/ENVIRONMENT.md': `# Development environment

- User experience level: unknown
- Operating system: TBD
- Runtime and version: TBD
- Package manager and version: TBD
- Install command: TBD
- Development command: TBD
- Test command: TBD
- Build command: TBD
- Container strategy: none / Docker / devcontainer — TBD
- External services: TBD

## Setup decision

Inspect existing manifests, lockfiles, version files and documentation before choosing tools. Reuse the project's established runtime and package manager. For a new project, choose the smallest maintained stack that meets confirmed product, scale, deployment and team needs.

Use native local tooling for a simple single-service app when it is faster. Recommend Docker/devcontainer when reproducibility, multiple services, native dependencies, databases/queues, CI parity or team onboarding justify its startup and resource cost. Record why.

Install required libraries project-locally with the selected package manager and preserve its lockfile. Prefer maintained, well-scoped dependencies; check license, release health, vulnerabilities, bundle/runtime cost and whether a small implementation is safer than another package. Avoid unnecessary global installs and duplicate libraries.

For a beginner, execute safe setup commands when authorized, explain outcomes in plain language, verify install → start → smoke test, and leave copy-paste run/test commands. Never hide failures or claim readiness without a successful smoke test.

Guide one step at a time: state the goal, run or provide one command, verify its result, then continue. Do not dump a long list of alternatives unless the current choice is blocked.

## Environment-variable contract

- Keep real values in ignored environment files or a managed secret store. Maintain committed \`.env.example\` files with variable names, safe placeholders and short descriptions only.
- Separate backend and frontend env files in monorepos. Backend secrets never cross into browser bundles. Frontend-prefixed variables (\`NEXT_PUBLIC_*\`, \`VITE_*\`, etc.) are public by definition and may contain only non-sensitive configuration.
- Validate required variables at server/build startup with a schema, fail with a redacted actionable message and never print values.
- Separate local/development, test, staging and production values. CI/deployment receives secrets from the platform secret manager.
- Docker builds use BuildKit secret mounts/runtime injection; never bake secrets through Dockerfile \`ARG\`, \`ENV\`, image layers or copied \`.env\` files.
- When an integration needs a secret, add only its canonical name and safe placeholder/description to the correct \`.env.example\`. Tell the user to set the real value in the ignored local env file or deployment secret store; never ask them to paste it into chat. Continue with a mock/disabled path and mark only credential-dependent verification pending.
`,
  '.ai-brain/PROJECT.md': `# Project brief

- Problem: TBD
- Target users: TBD
- Primary outcomes: TBD
- Expected scale (users/traffic/data): TBD
- Capacity/SLO envelope: registered/MAU/DAU/concurrent users, steady/burst RPS, data growth/retention, read-write/payload/job shape, regions, p50/p95/p99 latency, availability/recovery and cost ceiling — TBD with assumptions/validation
- Markets and locales: TBD
- Constraints (budget/time/compliance): TBD
- Non-goals: TBD

## Requirements

Record confirmed requirements and label assumptions explicitly. Define an admin ownership matrix for each mutable entity: roles, lifecycle, public read path, audit and cache behavior. Prefer configurable content for business-managed areas (navigation, banners, events, news, pricing, feature flags); do not hard-code content that admins must change.

Media is human/brand-authored by default and selected through an admin library; never silently generate images to fill a design. Track source/owner, license/consent/attribution/expiry, locale alt/caption, crop/focal point, variants, usage, publish state, audit and rollback. Keep required AI/synthetic-media disclosure when applicable, but remove gratuitous AI branding and generator aesthetics when AI is not a product feature.
`,
  '.ai-brain/CURRENT.md': `# Current state

- Contributor: TBD
- Role: TBD
- Active feature: discovery
- Branch: TBD
- Status: discovery
- Last verified: TBD
- Next action: Complete missing project brief fields
- Blockers: none recorded
`,
  '.ai-brain/SESSION.md': `# Work session checkpoint

- Last session started: TBD
- Last session completed: TBD
- Last completed feature/milestone: none
- Last local commit: TBD
- Last remote fetch: never
- Remote: none detected / TBD
- Upstream branch: none / TBD
- Remote changes since last session: unknown
- Worktree at checkpoint: unknown

## Resume and synchronization policy

Before implementation or resuming code—not before initial idea discovery—inspect the actual worktree, current branch, remote and upstream. If no Git repository exists, determine whether this is a new local project or should be cloned from an existing remote. If there is no remote, continue local discovery and request a remote URL only when collaboration/push is needed.

With a remote, fetch first. If the worktree is clean and the current branch tracks an upstream that can fast-forward, run a fast-forward-only pull. Never pull over local changes or hide divergence. Before new feature work, update local \`develop\` from \`origin/develop\` with fast-forward-only, then branch from it. When resuming a feature that is behind \`origin/develop\`, report incoming commits and integrate develop into the feature using the team's non-rewriting policy, then retest. Compare remote commit times with Last session completed and summarize relevant changes without reading unrelated source.

Do not blindly merge \`main\` into \`develop\`; fetch and compare them, then follow the recorded release/hotfix policy. Record every fetch/pull/integration result and new checkpoint here.
`,
  '.ai-brain/TASKS.md': `# Sổ đăng ký task

Chỉ lưu một dòng cho mỗi task có giá trị báo cáo; chi tiết nằm trong feature Markdown tương ứng.

| Task | Feature MD | Người thực hiện | Branch | Context budget | Bắt đầu | Kết thúc | Trạng thái | Test/evidence |
|---|---|---|---|---|---|---|---|---|
| discovery | features/_TEMPLATE.md | TBD | chưa tạo | nhỏ: ≤5 source files | TBD | TBD | proposed | TBD |

## Quy tắc tiết kiệm token

- Task nhỏ: tối đa 5 source files; task vừa: tối đa 12; task lớn phải tách thành các lát dọc có acceptance criteria riêng.
- Luôn đọc INDEX → CURRENT → feature MD → entry/route liên quan → dependency trực tiếp → test. Không đọc toàn bộ thư mục hoặc mọi file memory.
- Nếu cần vượt budget, ghi file cần thêm và lý do vào feature log trước khi đọc.
- Ghi đường dẫn, contract, quyết định và evidence; không sao chép source hoặc lặp lại nội dung đã có ở file khác.
- Cập nhật lúc task bắt đầu, có quyết định quan trọng, và khi kết thúc/bàn giao; không log từng thao tác nhỏ.
`,
  '.ai-brain/ARCHITECTURE.md': `# Architecture

## System context

TBD after discovery/code scan.

## Dynamic-content rule

Model only relevant mutable business content—such as navigation, allowlisted page blocks, posts, events, announcements, catalog, users and analytics definitions—in a data source. Require validation, deny-by-default admin authorization/ownership, draft/preview/publish when warranted, version history/rollback, audit trail and cache invalidation. Admins may compose approved block types, never arbitrary HTML/JavaScript/queries.

Keep component code, schemas, security policy, permission definitions, domain invariants, secrets and infrastructure in reviewed source/configuration. Choose one maintained stack from product/team/deploy/scale constraints. Add cache, queue, search, object storage, realtime and payments only from measured needs; record trade-offs before adding infrastructure.

For backend hot paths, measure CPU/memory/GC, blocking I/O, query plan/count/index/N+1, pool/lock saturation, downstream timeout and payload size before/after. Cache needs a benefit threshold plus scoped key, TTL/invalidation, consistency, stampede/eviction/outage and authorization-safe fallback. Queue needs async value plus versioned payload, idempotency/order, retry/backoff/DLQ, lag/backpressure, security and failure tests. Lint/type/static analysis must reject unused/dead/unreachable/duplicate code; do not micro-optimize without evidence.

Database changes require representative query-plan evidence, bounded work and measured index read/write/storage trade-offs. Bind values; map identifiers/sort/operators through server allowlists—never concatenate input into SQL/raw fragments/DB CLI. Use least-privilege app/migration/read/backup identities, encrypted connections/storage, tenant/ownership enforcement, safe logs and transaction/isolation/lock/pool/timeouts. Rehearse migrations. Choose backup/PITR from data class + RPO/RTO; require encrypted offsite/immutable retention when risk warrants and isolated restore evidence. Replication is not backup.

## API and data contracts

TBD. Include ownership, validation, pagination, error model, idempotency and migration/rollback strategy.
`,
  '.ai-brain/ROADMAP.md': `# Roadmap

## Now

- [ ] Finish discovery and acceptance criteria
- [ ] Establish thin end-to-end architecture slice

## Next

- [ ] Prioritize from user value, risk and dependency order

## Later

- [ ] Add only after evidence or scale requires it
`,
  '.ai-brain/IDEAS.md': `# Idea ledger

Preserve the history of product and technical proposals without silently turning every suggestion into scope.

| Date | Source | Idea | User value / evidence | Cost or risk | Recommendation | Status |
|---|---|---|---|---|---|---|
| TBD | AI/User | TBD | TBD | TBD | investigate / accept / defer / reject | proposed |

## Idea policy

- If the user has no clear idea, propose 3 differentiated directions suited to their users, market, constraints and existing assets—not generic clones.
- For each direction, explain target user, painful problem, unique hook, acquisition/retention loop, monetization possibility, smallest validation experiment and main risk.
- Suggest payments only when a credible paid value exchange exists; identify market/currency, one-time/subscription/usage model, refunds, taxes/compliance and provider trade-offs before implementation.
- Recommend engagement improvements from actual product behavior: faster time-to-value, onboarding, sharing/collaboration, personalization, notifications with consent, content loops or trust—not dark patterns.
- Anticipate growth with measurable thresholds. Start simple, then introduce indexing, caching, CDN, queues, partitioning, search or realtime only when load shape and failure requirements justify them.
- Record whether the user accepted, rejected, modified or deferred an idea. Accepted ideas must also update PROJECT and ROADMAP.
`,
  '.ai-brain/TEAM.md': `# Team and branches

| Contributor | Role | Feature | Branch | Status | Last update |
|---|---|---|---|---|---|
| TBD | TBD | discovery | TBD | active | TBD |

## Git policy

- Use \`develop\` as the integration base. Create work from an up-to-date \`develop\` using \`feat/<owner>/<feature>\`, \`fix/<owner>/<issue>\`, \`docs/<owner>/<topic>\` or \`chore/<owner>/<topic>\`.
- One owner per accepted task branch. Push the work branch and open/update a reviewed pull request into \`develop\` after its acceptance criteria, preview and quality gates pass.
- AI may commit, push and open/update the PR, but must never approve/merge it, promote \`develop\` to \`main\`, publish/tag a release or delete the branch. An authorized lead/reviewer owns those actions.
- Keep \`main\` stable. Promote \`develop\` to \`main\` only through a release PR after the complete release gates pass; do not use \`main\` as a daily development base.
- Keep \`.ai-brain/\`, AGENTS/AI instructions and feature logs local-only; never stage, push or include them in Docker build context.
- Update the relevant local Markdown memory before each commit, push, PR and merge, then stage only product source and explicitly approved documentation.
- Never advise blind force-push, committing secrets, or pulling over uncommitted work.
`,
  '.ai-brain/GIT.md': `# Git workflow

## Branch flow

\`main\` ← release PR ← \`develop\` ← reviewed PR ← \`feat|fix|docs|chore/<owner>/<slug>\`

## Start work

1. Confirm contributor and ownership in TEAM/CURRENT.
2. Check the worktree; preserve unrelated changes.
3. Fetch safely, update local \`develop\`, and create the work branch from \`develop\`.
4. Create/update the feature file before implementation.

## Commit and push

1. Run relevant quality gates and capture evidence in the feature log.
2. Update IDEAS/PROJECT/ROADMAP/DECISIONS/CURRENT as applicable.
3. Review the diff for secrets, generated junk and unrelated edits.
4. Commit a coherent product-source change using a descriptive conventional-style message; local AI memory remains untracked.
5. Push only the work branch and open/update its PR into \`develop\`.

PR title states the outcome. PR description includes problem/value, scope/non-scope, shared contracts or migrations, tests/commands, preview evidence or exact blocker, security/performance/accessibility risks, rollback and reviewer focus. Stop at handoff; do not self-approve or merge.

## Merge and release

- Only an authorized lead/reviewer may merge a work branch into \`develop\` after review, acceptance criteria, relevant tests and conflict checks pass.
- Only an authorized lead/reviewer may promote \`develop\` into \`main\` for an intentional release after full build/test/security/migration/deployment checks and rollback readiness.
- Never force-push shared \`develop\` or \`main\`. Never delete a branch before its work and memory trail are safely merged.
`,
  '.ai-brain/SECURITY.md': `# Security baseline

- Secrets: server-side environment/secret manager only; never client bundles, Markdown, prompts, logs or commits.
- AuthN/AuthZ: deny by default; enforce authorization server-side for every object/action; protect admin routes separately.
- Admin content: separate edit/publish/user-management permissions; sanitize rich text/embeds against stored XSS; validate media; audit and test anonymous, forbidden, cross-owner and rollback paths.
- API boundary: record actor, authentication, role/permission, resource ownership, schema, bounded pagination/filter/sort, rate limit and idempotency. Parameterize queries, cap query/request work, avoid N+1 and tenant/cache leakage, return redacted errors and test anonymous/forbidden/invalid/abuse paths. Frontend guards are UX only.
- Input/output: schema validation, parameterized queries/ORM binding, context-aware encoding, upload type/size scanning.
- Sessions/tokens: short-lived access, secure rotation/revocation, httpOnly+secure cookies where applicable; no tokens in URLs.
- Abuse: rate limits, quotas, CSRF protection where relevant, CORS allowlist, audit logs, webhook signatures and idempotency.
- Supply chain: lockfile, dependency review, minimal permissions, secret/dependency/SAST scans in CI.
- Data: minimize collection, encrypt transport/storage, retention/deletion policy, backups and restore tests.
- Database: parameter binding plus identifier allowlists; least-privilege identities, tenant/RLS boundaries, pool/timeout/transaction controls, audited export/admin paths and masked non-production data. Test injection payloads safely and cross-tenant/bulk/background paths.
- Policy/legal applicability: identify jurisdiction, audience/age, data/cookies/processors, user content, media rights, commerce/subscription/refund and regulated risk before proposing documents. Use current official sources and qualified review when material; version/localize admin-managed policies and consent evidence. Never claim legal compliance from a generic template.
- Logging: structured allowlisted fields, secret/token/header/cookie/password/PII redaction, safe error messages, environment-appropriate verbosity and retention/access controls. Never dump request bodies or environment variables by default.
- Frontend boundary: no private key or privileged credential in browser/mobile bundles; use server-side token exchange or short-lived scoped credentials when direct client access is required.
- Browser exposure gate: treat shipped HTML/JS/source maps, Network data and browser storage as public. Audit the production build/runtime for privileged keys, server secrets, internal credentials, stack traces and sensitive debug payloads. Explicit public client identifiers require origin/scope/quota restrictions.
- Repository/build privacy: AI Brain/plan/adapter files and real \`.env*\` stay local and outside Git/Docker context. \`.env.example\` contains names/placeholders only. If a secret was ever committed, untracking is insufficient—rotate/revoke it and clean history with an approved procedure.

For every feature, add a threat note covering assets, trust boundaries, attack paths and mitigations. Security checks are release gates, not guarantees.
`,
  '.ai-brain/UX.md': `# UX and visual direction

- Create a project-specific visual concept; avoid generic template composition.
- Navigation may be spatial, contextual or adaptive when usability supports it; novelty must not hide core actions.
- Motion communicates hierarchy and feedback. Respect reduced-motion, battery and low-end devices; avoid animation-driven jank.
- Design mobile-first across content-driven breakpoints; support keyboard, focus, touch targets, contrast and screen readers.
- Prefer GPU-friendly transform/opacity effects, lazy assets, responsive images and stable layout.
- Define color tokens, typography, spacing, surfaces, states, hover/focus/disabled/error/empty/loading behavior.
- A “3D/immersive” concept must have a fast 2D fallback and measurable performance budget.
- Establish budgets for JavaScript, images/fonts, LCP, CLS and interaction latency. Lazy-load below-the-fold/heavy experiences, split code by route/feature, virtualize large lists, cancel stale requests and profile before optimizing.
- Test real loading/error/empty/offline/slow-network states on representative low-end mobile and desktop hardware. Visual strength never justifies input delay, layout shift or inaccessible interaction.
`,
  '.ai-brain/DESIGN.md': `# Creative UI direction

Read this file only for UI/UX/visual tasks.

## Product-specific concept

- Product meaning / emotional goal: TBD
- Visual metaphor unique to this project: TBD
- Layout archetype: editorial / spatial / cinematic / modular / data-dense / playful / custom — TBD
- Signature interaction users should remember: TBD
- Explicit anti-patterns for this project: TBD

Do not default to the same centered hero, three-card grid, purple gradient, glass panels, oversized glow, generic dashboard or identical top navigation. Derive composition from content priority, user journey and brand meaning. Pages must share tokens and motion language without sharing the exact same layout.

Do not mechanically default to header → banner → card sections. Learn from the accepted plan and user feedback; novelty must preserve discoverable actions, accessibility and a fast low-end fallback.

## Design tokens

- Color roles: canvas, surface, text, muted, brand, accent, success, warning, danger — TBD
- Typography roles and responsive scale: TBD
- Spacing/radius/border/shadow/depth scale: TBD
- Icon family and stroke/fill rules: TBD
- Light/dark/high-contrast behavior: TBD
- Locale coverage: navigation, routes, forms/help/errors, dialogs/toasts, metadata and accessibility text; grammar, formatting, glyph/font fallback, expansion/RTL and mobile overflow
- Theme switching: semantic tokens, pre-paint preference, no flash/hydration mismatch, complete asset/chrome update and reduced-motion-safe transition

Use semantic tokens consistently across every page. Check contrast and state colors. Rounded corners must follow hierarchy; do not apply one radius everywhere or leave raw square blocks without intent.

## Motion and depth language

- Entry choreography: TBD
- Scroll behavior: TBD
- Page transition: TBD
- Loading/skeleton transition: TBD
- Hover/focus/press feedback: TBD
- 2D/3D/parallax/scene behavior: TBD
- Reduced-motion/static fallback: TBD

Motion must communicate hierarchy, continuity or feedback. “4D” means time/state-responsive composition, not a fake technical claim. Prefer transform/opacity and compositor-friendly effects; avoid scroll hijacking, constant motion, layout thrashing and input delay.

## Library decision

Choose the smallest set fitting the existing framework. Examples: native CSS/Web Animations for simple motion; Motion/Framer Motion for component/page transitions; GSAP for complex timelines/ScrollTrigger; Three.js/React Three Fiber for genuine interactive 3D; Lottie/Rive for authored vector animation. Do not install all of them. Record maintenance, license, bundle cost, tree-shaking, SSR compatibility and lazy-loading plan before install.

## Asset and component integrity

- Use one coherent SVG/icon system; avoid emoji as interface icons unless the concept explicitly requires it.
- Verify every image/icon/font path, intrinsic size/aspect ratio, alt text, loading/error fallback and dark/light variant.
- Define normal, hover, focus-visible, active, disabled, loading, success, error and empty states for buttons, links, forms, dialogs, navigation and data views.
- Check labels, validation, keyboard order, touch targets, clipping, overflow, z-index, portal/focus trap, autofill and long/localized content.
- No broken glyphs, missing images, stretched media, invisible focus, layout shifts or controls that only work by hover.
- Production visual gate: zero app-caused console errors and failed font/icon/image requests; verify font loading/fallback/MIME/CORS, SVG viewBox/theme/accessibility, nested-route/CDN asset paths, hydration and representative screenshot/visual-regression smoke coverage.

## Performance budgets

- Route JavaScript budget: TBD
- Initial media/font budget: TBD
- LCP / CLS / INP targets: TBD
- Animation FPS/frame-time target: 60fps / ≤16.7ms where feasible; degrade gracefully on low-end devices
- Heavy scene policy: route/viewport lazy-load, pause offscreen/hidden, cap DPR/particles, dispose resources, provide 2D fallback

## Visual QA matrix

Verify representative mobile, tablet, desktop and ultrawide widths; touch and keyboard; reduced motion; slow network; low-end device; loading/error/empty/long/localized-content states; page transitions; back/forward navigation; refresh/deep link; every supported locale and light/dark theme. Capture evidence in the active feature log.
`,
  '.ai-brain/QUALITY.md': `# Quality gates

- Acceptance criteria mapped to tests.
- Unit tests for business rules; integration tests for data/auth/API boundaries; E2E for critical journeys.
- Typecheck, lint, build and relevant tests pass.
- Responsive, accessibility, loading/error/empty states verified.
- Security checks: authorization, injection, XSS/CSRF, secret leakage, dependencies and abuse limits.
- Browser exposure evidence: inspect production bundles/source maps, DevTools Network and browser storage; no privileged key/server secret/internal credential or sensitive debug data may ship.
- Visual integrity evidence: supported routes/viewports/themes have no app-caused console error, failed font/icon/image request, broken glyph/SVG, overflow or unusable control state.
- Identity isolation evidence: shared-browser A → logout/switch → B shows no A data in UI, storage, query/service-worker cache, restored history or late network response.
- Localization evidence: supported locale × critical route × viewport × theme matrix has no missing/mixed keys, incorrect formatting, broken glyph/font, clipped control or untranslated accessibility text.
- Performance checked against an explicit budget on representative mobile and desktop devices.
- Backend performance evidence: workload/dataset and warm-up are stated; p50/p95/p99, throughput, errors/timeouts and CPU/memory/DB/cache/queue saturation meet an explicit SLO under normal, burst and safe failure tests.
- Code hygiene evidence: formatter/typecheck/lint/static analysis and review find no unused imports/variables/functions, unreachable/dead branches, duplicate helpers, accidental N+1 or avoidable blocking I/O in changed paths.
- Database evidence: representative query plans/index trade-offs, bounded queries, injection/identifier-allowlist and cross-tenant tests, transaction/concurrency/deadlock behavior and migration rehearsal pass.
- Recovery evidence: data-class RPO/RTO maps to backup/PITR schedule, retention, encryption, offsite/immutable risk controls and monitoring; isolated integrity restore + application smoke demonstrates achieved RPO/RTO.
- Migration, rollback, observability and failure recovery documented when relevant.
- Adaptive completion matrix: FE runs relevant unit/component, critical UI/E2E, production build, accessibility, visual and browser-exposure gates; BE runs rule + API/service/data integration, authN/authZ/ownership, invalid/forbidden/abuse, migration/query and health smoke; full-stack runs both plus one client-to-data critical journey. Unrun gates must remain explicitly pending with command, reason and residual risk.
- API tooling: reuse native tests first. Offer sanitized Postman collection/environment templates for onboarding/manual checks and Newman for repeatable CLI/CI only when useful; never include real token, cookie, key or credentialed URL.
- Environment matrix: local/isolated services run fast and destructive tests with test-only data; preview runs production-artifact route/API/UI smoke; staging is added only for justified migration/integration/topology/performance/release risk; production allows health, read-only/synthetic canary and minimal reversible smoke only. Never reset/seed, broad-load/security-test or mutate real users/payments in production.
`,
  '.ai-brain/DEPLOYMENT.md': `# Deployment and operations

- Environments: local / preview / staging / production (adapt to project).
- Document provider decision, domains/DNS/TLS, environment variables, database migration, object storage and CI/CD.
- Use least-privilege service accounts and managed secret storage.
- Require health checks, structured logs, metrics, error tracking, backups and tested rollback.
- Database recovery matrix: dataset criticality, RPO, RTO, backup/PITR type and frequency, retention/legal hold, encryption/key owner, offsite/cross-account/region, immutability, monitor/owner and last isolated restore evidence.
- Release checklist: build → test → scan → migrate safely → deploy → smoke test → observe → rollback if gates fail.
- Packaging: preserve the working architecture; ship production dependencies/artifacts only and exclude AI memory, env, test, cache, debug and source-map artifacts unless explicitly required. Measure artifact/image size and cold start. Prefer the fewest managed services; use multi-stage minimal non-root containers only when containers are justified.
- Cost: document traffic/storage/egress/database/background-job assumptions and recurring-cost drivers. Optimize measured bottlenecks; do not add Docker, queues, clusters, microservices or provider complexity solely for speculative savings.
- Environment ladder: choose the smallest safe set. A low-risk app may use local + preview + production smoke; high-risk/payment/migration-heavy systems usually need staging. Record base URL, isolated data, secret source, commands, promotion and rollback criteria without secret values.
- Localhost/LAN: use localhost first. Expose to a phone/LAN only with an explicit safe bind/firewall rule and test secrets; use authenticated short-lived tunnels cautiously. Never publish local admin/database ports.
`,
  '.ai-brain/DECISIONS.md': `# Decision log

Append only meaningful decisions using: date, status, context, decision, alternatives, consequences, owner.
`,
  '.ai-brain/features/_TEMPLATE.md': `# Chức năng: <tên>

- Người thực hiện: TBD
- Branch: TBD
- Trạng thái: đề xuất
- Bắt đầu: TBD (ISO 8601 + timezone)
- Kết thúc: TBD
- Cập nhật gần nhất: TBD
- Context budget: nhỏ ≤5 / vừa ≤12 / lớn=tách task

## Mục tiêu và giá trị người dùng

TBD

## Phạm vi / ngoài phạm vi

TBD

## Tiêu chí chấp nhận

- [ ] TBD

## Context plan

- Memory cần đọc: INDEX, CURRENT, file này
- Source dự kiến: TBD
- Test dự kiến: TBD
- Lý do nếu vượt budget: không

## Flow chức năng

\`\`\`mermaid
flowchart TD
    A[Người dùng bắt đầu] --> B[Hệ thống xử lý]
    B --> C{Hợp lệ?}
    C -- Có --> D[Hoàn tất]
    C -- Không --> E[Hiển thị lỗi an toàn]
\`\`\`

Giải thích ngắn: TBD. Cập nhật sơ đồ theo flow thật; không vẽ kiến trúc giả.

## Thiết kế và contract

- Input: TBD
- Output: TBD
- API/data/module bị ảnh hưởng: TBD
- Invariant: TBD
- Edge cases: TBD
- Bảo mật/quyền hạn: TBD

## Thuật toán và độ phức tạp

- Phương án chọn: TBD
- Lý do: TBD
- Phương án đã cân nhắc: TBD
- Time complexity: TBD
- Space complexity: TBD
- Ngưỡng scale/điểm cần đo: TBD

Không chọn thuật toán kém chỉ để giải thích dễ. Ưu tiên đúng, đơn giản vừa đủ, đo được và phù hợp dữ liệu thực tế.

## Kế hoạch kiểm thử

- Unit: TBD
- Integration: TBD
- E2E/manual: TBD
- Performance/security/accessibility: TBD

## Nhật ký thực hiện

| Thời điểm | Người | Task | Trạng thái | Thay đổi/contract | Test/evidence | Quyết định và bước tiếp theo |
|---|---|---|---|---|---|---|
| TBD | TBD | TBD | bắt đầu | TBD | chưa chạy | TBD |

Chỉ thêm log khi bắt đầu/kết thúc task, có quyết định quan trọng, thay đổi contract hoặc bàn giao. Không log từng lần sửa nhỏ và không tự bịa thời gian.
`
};
