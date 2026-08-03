# Decision log

Append only meaningful decisions using: date, status, context, decision, alternatives, consequences, owner.

## 2026-08-03 — Shared AI memory and develop-first Git flow

- Status: accepted
- Context: Multiple people and AI agents must resume work without rereading all source or losing reasoning.
- Decision: Commit `.ai-brain` and AI instructions with source. Base work branches on `develop`, merge them back by reviewed PR, and promote to `main` only through a gated release PR.
- Alternatives: Local-only memory; direct feature branches from main.
- Consequences: Better shared traceability with possible Markdown merge conflicts, controlled by concise feature-scoped logs.
- Owner: Huynh Tan Loc
