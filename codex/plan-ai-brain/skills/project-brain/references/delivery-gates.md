# Delivery gates

## Architecture

Choose the simplest design meeting verified scale, reliability, team and cost constraints. Separate user-facing, admin and privileged service boundaries. Define schemas, API errors, pagination, idempotency, migration and rollback. Cache requires ownership, TTL/invalidation and stale behavior; queues require retries, backoff, idempotency and dead-letter handling.

## Security

Threat-model assets, actors, trust boundaries and abuse cases. Verify server-side object/function authorization, secret handling, injection/XSS/CSRF/CORS, upload safety, session/token lifecycle, rate limits, audit trails, webhook signatures, dependency risks, encryption, retention, backups and recovery. Treat AI prompt/tool inputs as untrusted and constrain tool permissions and output sinks.

## UX and performance

Derive an original concept from product meaning, then define tokens and component states. Validate keyboard, touch, focus, contrast, screen readers, reduced motion, loading/error/empty states and localization. Budget JavaScript, images, fonts, layout shifts and interaction latency. Progressive-enhance costly 3D or motion with a stable fast fallback.

## Quality and release

Map acceptance criteria to automated or explicit manual evidence. Use unit tests for rules, integration tests for boundaries and end-to-end tests for critical journeys. Require relevant typecheck/lint/build/tests, migration safety, observability, preview/staging smoke tests, rollback and post-deploy verification. Provide provider-specific deployment steps only after the stack and target provider are known.
