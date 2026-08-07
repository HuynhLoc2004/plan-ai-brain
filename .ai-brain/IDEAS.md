# Idea ledger

Preserve the history of product and technical proposals without silently turning every suggestion into scope.

| Date | Source | Idea | User value / evidence | Cost or risk | Recommendation | Status |
|---|---|---|---|---|---|---|
| 2026-08-03 | User | Commit AI Brain memory with source | Shared plan/history across contributors and agents | Merge conflicts if logs are overly verbose | Keep entries concise and feature-scoped | accepted |
| 2026-08-03 | User | Use develop as integration base and main only for releases | Protect stable main while parallel features merge through develop | Requires disciplined PR gates | Adopt work branch → develop → release PR → main | accepted |
| 2026-08-03 | User | Read large existing codebases once and resume from compact Markdown | Major token savings and faster cross-session continuation | A summary can become stale or omit behavior | Use bounded high-signal sampling, fingerprints and progressive verification | accepted |
| 2026-08-03 | User | Ask the active AI/model after `1` and install only its adapter | Avoid irrelevant skill files and use each AI's native strengths | Provider capabilities differ and switching can overwrite edits | Selective configure command; preserve edited files; record capability in AI.md | accepted |
| 2026-08-03 | User | Persist every out-of-plan request through feature completion without touching unrelated memory | Accurate resumable history with low token overhead | Duplicate/stale notes if every file is rewritten | Delta-only routing to IDEAS, plan, one feature log and CURRENT | accepted |
| 2026-08-03 | User | Let AI set up the optimal environment and dependencies for beginners | Faster time-to-working-site with fewer setup errors and tokens | Tool bloat, unsafe packages or Docker overhead | Inspect first; project-local installs; evidence-based native/Docker choice; verify every stage | accepted |
| 2026-08-03 | User | Prioritize powerful smooth UX and prevent key/log leaks | Better retention and safer production operation | Heavy visuals can cause jank; excessive logs can expose data | Performance budgets, low-end/slow-network tests and allowlisted redacted logging | accepted |
| 2026-08-03 | User | Speak Vietnamese after activation instead of making English recommendations | Accessible onboarding and decisions for Vietnamese non-programmers | Technical terms may be mistranslated | Vietnamese-first communication with original code/commands/identifiers preserved | accepted |
| 2026-08-03 | User | Empty projects must discuss ideas before branches; coded projects must plan from code | Prevent irrelevant feature state and wasted tokens | Incorrect state detection could skip needed discovery | Explicit NEW_EMPTY / EXISTING_CODE / READY_TO_BUILD activation states | accepted |
| 2026-08-03 | User | Check remote changes after coding breaks and synchronize safely before work | Avoid building on stale branches or missing teammates' changes | Blind pull can overwrite/conflict with local work | Session timestamps, fetch first, clean fast-forward-only pull and develop comparison | accepted |
| 2026-08-07 | User | Tối ưu token theo task nhưng giữ thuật toán tốt; log tiếng Việt và Mermaid theo chức năng/branch | Giảm chi phí AI, dễ hiểu và dùng trực tiếp cho báo cáo | Giới hạn cứng có thể làm thiếu context; log quá dày lại tốn token | Budget mềm có audit, log theo milestone, algorithm contract và flow có ý nghĩa | accepted |
| 2026-08-07 | User | Cho phép thư viện để tạo UI chuyển động đẹp, riêng theo từng chủ đề và không giống AI template | Tăng trải nghiệm, bản sắc và sức hút mà vẫn đủ chức năng | Library/bundle/3D quá nặng, motion gây lag hoặc asset/component lỗi | Concept riêng, bộ thư viện nhỏ có audit, progressive enhancement, asset/state QA và low-end fallback | accepted |

## Idea policy

- If the user has no clear idea, propose 3 differentiated directions suited to their users, market, constraints and existing assets—not generic clones.
- For each direction, explain target user, painful problem, unique hook, acquisition/retention loop, monetization possibility, smallest validation experiment and main risk.
- Suggest payments only when a credible paid value exchange exists; identify market/currency, one-time/subscription/usage model, refunds, taxes/compliance and provider trade-offs before implementation.
- Recommend engagement improvements from actual product behavior: faster time-to-value, onboarding, sharing/collaboration, personalization, notifications with consent, content loops or trust—not dark patterns.
- Anticipate growth with measurable thresholds. Start simple, then introduce indexing, caching, CDN, queues, partitioning, search or realtime only when load shape and failure requirements justify them.
- Record whether the user accepted, rejected, modified or deferred an idea. Accepted ideas must also update PROJECT and ROADMAP.
