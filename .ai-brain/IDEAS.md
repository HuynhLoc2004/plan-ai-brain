# Idea ledger

Preserve the history of product and technical proposals without silently turning every suggestion into scope.

| Date | Source | Idea | User value / evidence | Cost or risk | Recommendation | Status |
|---|---|---|---|---|---|---|
| 2026-08-03 | User | Commit AI Brain memory with source | Shared plan/history across contributors and agents | Merge conflicts if logs are overly verbose | Keep entries concise and feature-scoped | accepted |
| 2026-08-03 | User | Use develop as integration base and main only for releases | Protect stable main while parallel features merge through develop | Requires disciplined PR gates | Adopt work branch → develop → release PR → main | accepted |
| 2026-08-03 | User | Read large existing codebases once and resume from compact Markdown | Major token savings and faster cross-session continuation | A summary can become stale or omit behavior | Use bounded high-signal sampling, fingerprints and progressive verification | accepted |

## Idea policy

- If the user has no clear idea, propose 3 differentiated directions suited to their users, market, constraints and existing assets—not generic clones.
- For each direction, explain target user, painful problem, unique hook, acquisition/retention loop, monetization possibility, smallest validation experiment and main risk.
- Suggest payments only when a credible paid value exchange exists; identify market/currency, one-time/subscription/usage model, refunds, taxes/compliance and provider trade-offs before implementation.
- Recommend engagement improvements from actual product behavior: faster time-to-value, onboarding, sharing/collaboration, personalization, notifications with consent, content loops or trust—not dark patterns.
- Anticipate growth with measurable thresholds. Start simple, then introduce indexing, caching, CDN, queues, partitioning, search or realtime only when load shape and failure requirements justify them.
- Record whether the user accepted, rejected, modified or deferred an idea. Accepted ideas must also update PROJECT and ROADMAP.
