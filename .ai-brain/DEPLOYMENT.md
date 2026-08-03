# Deployment and operations

- Environments: local / preview / staging / production (adapt to project).
- Document provider decision, domains/DNS/TLS, environment variables, database migration, object storage and CI/CD.
- Use least-privilege service accounts and managed secret storage.
- Require health checks, structured logs, metrics, error tracking, backups and tested rollback.
- Release checklist: build → test → scan → migrate safely → deploy → smoke test → observe → rollback if gates fail.
