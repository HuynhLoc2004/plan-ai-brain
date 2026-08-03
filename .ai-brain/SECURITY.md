# Security baseline

- Secrets: server-side environment/secret manager only; never client bundles, Markdown, prompts, logs or commits.
- AuthN/AuthZ: deny by default; enforce authorization server-side for every object/action; protect admin routes separately.
- Input/output: schema validation, parameterized queries/ORM binding, context-aware encoding, upload type/size scanning.
- Sessions/tokens: short-lived access, secure rotation/revocation, httpOnly+secure cookies where applicable; no tokens in URLs.
- Abuse: rate limits, quotas, CSRF protection where relevant, CORS allowlist, audit logs, webhook signatures and idempotency.
- Supply chain: lockfile, dependency review, minimal permissions, secret/dependency/SAST scans in CI.
- Data: minimize collection, encrypt transport/storage, retention/deletion policy, backups and restore tests.

For every feature, add a threat note covering assets, trust boundaries, attack paths and mitigations. Security checks are release gates, not guarantees.
