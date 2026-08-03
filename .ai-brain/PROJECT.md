# Project brief

- Problem: AI coding agents repeatedly reread repositories, lose decisions between sessions, and drift from plans.
- Target users: Web project creators and teams using Codex, Claude, Gemini or GitHub Copilot.
- Primary outcomes: Token-efficient shared project memory, adaptive planning, safe delivery workflow and resumable feature history.
- Expected scale (users/traffic/data): Lightweight local npm CLI; repository size varies from greenfield to large web codebases.
- Markets and locales: Global developer workflow; documentation currently English with Vietnamese creator context.
- Constraints (budget/time/compliance): Zero runtime dependencies, Node.js 20+, never index common secret files, do not over-engineer generated projects.
- Non-goals: Replacing human review, guaranteeing security, or automatically choosing costly infrastructure without requirements.

## Requirements

Record confirmed requirements and label assumptions explicitly. Prefer configurable content for business-managed areas (navigation, banners, events, news, pricing, feature flags); do not hard-code content that admins must change.
