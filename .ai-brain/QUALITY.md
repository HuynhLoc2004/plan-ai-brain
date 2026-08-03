# Quality gates

- Acceptance criteria mapped to tests.
- Unit tests for business rules; integration tests for data/auth/API boundaries; E2E for critical journeys.
- Typecheck, lint, build and relevant tests pass.
- Responsive, accessibility, loading/error/empty states verified.
- Security checks: authorization, injection, XSS/CSRF, secret leakage, dependencies and abuse limits.
- Performance checked against an explicit budget on representative mobile and desktop devices.
- Migration, rollback, observability and failure recovery documented when relevant.
