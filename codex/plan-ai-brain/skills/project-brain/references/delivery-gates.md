# Delivery gates

## Environment and dependencies

Inspect manifests, lockfiles, runtime-version files and required services. Prefer the existing package manager and project-local installs. For greenfield work, choose the smallest maintained stack that satisfies product and deployment constraints. Use Docker only when reproducibility, multi-service orchestration, native dependencies or CI parity justify it. Verify install, startup, smoke test, test and build; record exact commands in ENVIRONMENT. Review new dependencies for maintenance, license, vulnerabilities, duplication and client/runtime cost.

## Architecture

Choose the simplest design meeting verified scale, reliability, team and cost constraints. Separate user-facing, admin and privileged service boundaries. Define schemas, API errors, pagination, idempotency, migration and rollback. Cache requires ownership, TTL/invalidation and stale behavior; queues require retries, backoff, idempotency and dead-letter handling. Distinguish verified production/integration data from fixtures, seeds, mocks and placeholders in UI, tests and reports. Never present generated/demo data as real or claim a live integration without provenance and evidence; fail safely or label the state when the source is unavailable.

Before selecting backend tools, define or explicitly mark assumptions for: registered/monthly/daily/concurrent users, steady RPS and burst, data size/growth/retention, read-write ratio, payload/file size, job volume, geography, p50/p95/p99 latency, availability/recovery targets and cost ceiling. Choose a maintained tool only when its measured capability, team operability, security model and failure behavior fit this envelope; record the threshold that would trigger replacement or scale-out.

Profile the end-to-end hot path before optimizing: CPU, allocations/memory/GC, blocking I/O, database query count/plan/index selectivity, N+1/batching, connection-pool saturation, lock contention, downstream latency/timeouts and serialization/payload size. Set per-request bounds. Compare representative baseline and candidate under warm/cold, normal/burst and failure conditions; do not hide slower tails behind an improved average.

Add a cache only for a measured repeated-read/compute bottleneck with an expected hit-rate/latency benefit. Define key cardinality and tenant/actor/permission/version scope, value size, TTL, invalidation owner, consistency/stale window, negative caching, stampede prevention, memory/eviction budget, outage fallback and observability. Cache authorization-filtered data safely; never let a shared hit bypass current authorization. Remove or redesign a cache that misses its threshold or costs more than the work saved.

Add a queue only when work may be asynchronous, burst absorption or retry isolation has user/SLO value. Define producer/consumer ownership, schema version, idempotency/deduplication, ordering/partition key, concurrency, timeout, retry/backoff/jitter, poison-message and DLQ/redrive policy, retention, lag/backpressure, encryption/access control, PII policy, tracing and user-visible status. Assume at-least-once delivery unless the platform proves otherwise; test duplicate, reorder, partial failure, worker crash and dependency outage.

Keep code lean through the project's formatter, typecheck, lint and static analysis: reject unused imports/variables/parameters/functions, unreachable/dead branches, duplicate helpers and abstractions with no current caller/value. Review hot loops for avoidable allocations and repeated I/O. Do not trade clear correct code for speculative micro-optimization; delete safely with tests and version/public-API compatibility checks.

## Database query, security and recovery contract

Model data invariants in schema constraints and choose normalization/denormalization, types and partitions from verified access/write patterns. For changed hot queries, capture representative `EXPLAIN`/query-plan evidence without sensitive values; bound rows/work and inspect scans, joins, sorts, cardinality estimates and lock duration. Design composite index column order from equality/range/sort predicates; use partial/covering indexes only when supported and valuable. Measure read latency against write amplification, storage and maintenance cost; remove redundant/unused indexes only after production-safe evidence.

Bind every data value through prepared/parameterized statements or safe ORM APIs. Never concatenate/interpolate request, admin, file, webhook or AI-produced input into SQL, raw fragments, stored-procedure dynamic SQL or database CLI. Parameters do not protect identifiers: map table/column/sort/direction/operator choices through fixed server allowlists. Validate type/length/range, cap pagination/filter complexity, prevent mass assignment and second-order injection, and include negative tests with metacharacters/encoding without attacking production.

Use separate least-privilege application, migration, read-only/analytics and backup identities; do not run the app as owner/superuser. Require encrypted connections and storage/backups, managed secret rotation, network allowlists/private paths when appropriate, safe redacted errors/logs and audited privileged/schema/data-export actions. Enforce tenant/resource ownership in server queries and database RLS/policies when justified; test cross-tenant IDs, bulk/export paths, background jobs and admin bypass. Mask or synthesize production data before non-production use.

Define transaction boundary, isolation, lock order, timeout/cancellation, deadlock retry and idempotency from the invariant. Size connection pools across all instances below database limits and apply backpressure instead of opening unbounded connections. Rehearse expand/contract migrations on representative data with lock/rewrite/disk/time estimates, compatibility window, roll-forward and rollback/restore trigger; never assume a destructive migration is reversible.

Classify datasets and set RPO/RTO before choosing backup. Specify full/incremental/snapshot and transaction-log/PITR coverage, schedule, retention/legal hold, encrypted key ownership, checksum/integrity verification, access/audit, offsite/cross-account or cross-region copy and immutable/object-lock protection where ransomware/operator risk warrants it. Monitor backup age/failure/capacity and document restore dependencies/runbook. Regularly restore into an isolated environment, verify schema/counts/invariants/application smoke and measure achieved RPO/RTO. Replication/HA is not backup; backup is not complete until restore evidence exists. Never restore over production or expose recovered sensitive data without an approved controlled plan.

## Security

Threat-model assets, actors, trust boundaries and abuse cases. Verify server-side object/function authorization, secret handling, injection/XSS/CSRF/CORS, upload safety, session/token lifecycle, rate limits, audit trails, webhook signatures, dependency risks, encryption, retention, backups and recovery. Treat AI prompt/tool inputs as untrusted and constrain tool permissions and output sinks.

Use structured allowlisted logging with redaction for secrets, tokens, cookies, authorization headers, passwords and sensitive user data. Never log complete environment variables or request bodies by default. Keep privileged keys server-side; when clients require direct access, issue short-lived scoped credentials.

For a new integration secret, add only the canonical variable name, safe placeholder and purpose to the appropriate `.env.example`; keep the real value in an ignored server env file or deployment secret manager. Tell the user where to configure it without asking them to paste it into chat. Validate presence at startup with redacted errors. Use mocks or a disabled integration path before configuration. If exposure is detected, redact, rotate/revoke, assess logs/artifacts/history and clean them through an approved process.

Assume all browser-delivered HTML, JavaScript, source maps, requests/responses and Web Storage are observable in DevTools. After a production build, inspect bundles/source maps, Network payloads/headers and local/session storage for privileged API keys, server secrets, internal credentials, stack traces and sensitive debug data. Explicitly classify unavoidable public client identifiers and restrict them by origin, scope, quota and provider policy. Prefer httpOnly secure same-site session cookies or short-lived scoped credentials; never ship privileged service keys.

For each API endpoint, record actor/authentication, allowed roles, resource ownership, input/output schema, pagination bounds, rate limit, idempotency needs and audit event. Enforce object- and function-level authorization on the server for every request. Use parameterized queries/ORM binding, query timeouts and complexity limits; prevent unbounded filters/sorts, mass assignment, N+1 access and cross-tenant cache/data leakage. Test anonymous, forbidden, invalid, duplicate, oversized and abuse cases. Client route guards never replace server authorization.

Treat client/server caches, persisted stores, service workers and query caches as authorization boundaries. Key private entries by tenant + actor/session + permission/version and relevant locale; never use an unscoped URL as the sole key for personalized data. On logout, revocation or account/tenant switch, cancel in-flight requests, clear memory/persisted private state and user-specific service-worker entries, reset stores, then refetch under the new identity. Prevent stale-tab and late-response races. Test A → logout → B on a shared browser and assert B cannot observe A in UI, storage, cache, history restoration or network responses. Prefer namespace/index deletion over scanning an entire cache.

## UX and performance

Derive an original concept from product meaning, then define tokens and component states. Validate keyboard, touch, focus, contrast, screen readers, reduced motion, loading/error/empty states and localization. Budget JavaScript, images, fonts, layout shifts and interaction latency. Progressive-enhance costly 3D or motion with a stable fast fallback.

Verify the experience on slow networks and representative low-end mobile/desktop hardware. Use route/feature code splitting, responsive media, lazy loading, request cancellation and list virtualization where measured needs justify them; profile before optimizing.

## Quality and release

Map acceptance criteria to automated or explicit manual evidence. Use unit tests for rules, integration tests for boundaries and end-to-end tests for critical journeys. Require relevant typecheck/lint/build/tests, migration safety, observability, preview/staging smoke tests, rollback and post-deploy verification. Provide provider-specific deployment steps only after the stack and target provider are known.

## Contextual policy and legal gate

Do not add generic terms/policy pages merely to look complete. First identify operating jurisdiction, target audience/age, collected data and processors, cookies/analytics, accounts, user content, moderation/takedown, intellectual-property/media sources, accessibility obligations, commerce/subscription/payment/refund, delivery and regulated-domain risk. Recommend only the documents and consent flows justified by those facts—such as privacy/cookie notice, terms, acceptable-use/community rules, refund/shipping/cancellation, copyright/takedown or accessibility statement.

Treat legal text as jurisdiction- and date-sensitive product content, not legal advice. Verify current requirements from official primary sources, record assumptions/source/review date, make policy versions admin-managed with locale, effective date, consent evidence and rollback, and require qualified local review for material privacy, minors, health, finance, employment, regulated sales or cross-border risk. Never fabricate compliance, copy a competitor's terms, hide tracking consent, pre-check optional consent or remove required attribution/disclosure.

Select gates by detected surface. Frontend: focused unit/component tests, critical UI/E2E smoke, production build, accessibility, visual integrity and browser-exposure audit. Backend: rule tests, API/service/repository integration, authN/authZ/resource ownership, invalid/forbidden/duplicate/oversized/rate-limit cases, migration/query behavior and runtime health smoke. Full-stack: both plus one critical client-to-data journey. Do not close a task with unrun relevant tests hidden; record the command, evidence, or exact pending reason and residual risk.

For performance-sensitive backend work, add a representative benchmark/load/concurrency plan with dataset shape, warm-up, duration, concurrency/RPS, pass/fail SLO and resource ceiling. Run destructive/load tests only in isolated or staging environments with test data. Capture p50/p95/p99, throughput, errors/timeouts, saturation and queue/cache/database signals; compare before/after and retain correctness/security assertions under load.

For database work, add parameterization/identifier-allowlist and anonymous/forbidden/cross-tenant tests, query-plan/index evidence, transaction/deadlock/concurrency coverage, migration rehearsal and backup-integrity/isolated-restore evidence selected by risk. Record exact pending reasons when production-sized data, PITR or provider recovery controls are unavailable.

Reuse the project's API test stack. Postman collections are useful for onboarding/manual verification; sanitize examples and environment templates, and use Newman only when repeatable CLI/CI execution is valuable. Native integration/contract tests remain preferable for code-coupled assertions. Never store real tokens, cookies, keys or credentialed URLs in collections/reports.

Minimize deploy cost without destabilizing the project: preserve the established architecture, remove dev/test/cache/AI-memory/debug artifacts from production, install production dependencies only, optimize static assets and measure artifact/image size and cold start. Prefer a single deployable and managed platform services until scale/reliability evidence requires more. If containers are justified, use reproducible multi-stage builds, a minimal supported runtime, non-root execution, health checks and runtime secret injection. Record provider assumptions, recurring-cost drivers and rollback; do not introduce Docker, queues, clusters or microservices solely for fashion or speculative savings.

## Environment ladder

- **Local/isolated test services**: fast unit/component/integration, API collections and destructive edge cases using disposable or test-only data. Start with localhost; use containers/emulators only when parity or dependencies justify them.
- **Preview/ephemeral**: production artifact per branch/PR for route/API smoke, UI review, asset paths, cookies, CORS/TLS and integration with sandbox providers.
- **Staging**: add only when migration rehearsal, external integrations, production-like topology/data shape, performance/security checks or release risk justify its cost. Keep separate accounts, data and secrets.
- **Production**: health/readiness, read-only or synthetic canary and minimal reversible smoke after deploy. Never run destructive tests, resets/seeds, broad load/security scans or mutate real users/orders/payments.

A small low-risk app may use local + preview + production smoke. Regulated, migration-heavy, payment or high-risk systems normally need staging. For each environment record base URL, data isolation, secret source, commands, promotion/rollback criteria and evidence without values. Mobile/LAN localhost testing requires an explicit safe bind/firewall decision; short-lived authenticated tunnels may be used when justified, but never expose admin/database ports or production credentials.
