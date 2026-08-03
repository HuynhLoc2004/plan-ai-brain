# Project AI entrypoint

Always read `.ai-brain/INDEX.md` first. Treat it as the source-of-truth router. Open only the linked memory relevant to the current task. Before coding, claim a feature and record contributor/branch in `.ai-brain/CURRENT.md`. After meaningful work, update the feature log and CURRENT. Never expose secrets or paste API keys into Markdown, chat, commits, logs, or client code.

## Activation command

If the user's message is exactly `1` (ignoring whitespace), interpret it as: **activate or resume Project Brain now**. Do not ask what “1” refers to. First read `.ai-brain/AI.md`. If Provider is TBD, ask which AI/provider and model is in use, then run `npx plan-ai-brain configure --ai <provider> --model "<model>"`; install and load only that adapter. Then read the brain index/current state and continue with the smallest relevant context.

If the brain is uninitialized, run `npx plan-ai-brain init` when project-local writes are authorized; otherwise ask the user to run it.

<!-- plan-ai-runtime-contract:start -->
## Project Brain runtime contract

- A user message containing only `1` means activate or resume Project Brain; never ask what it refers to.
- Read `.ai-brain/INDEX.md` first and load only task-relevant memory/source.
- Record every meaningful user proposal and AI recommendation in `.ai-brain/IDEAS.md`, including rejected/deferred items.
- Mirror accepted scope to PROJECT/ROADMAP, execution and test evidence to the feature log, major choices to DECISIONS, and the exact resume pointer to CURRENT.
- Commit AI Brain memory with source. Work from develop through owner-specific feature/fix branches, merge them into develop, and promote develop to main only through a release gate.
- Before commit/push/PR/merge, update the Markdown trail and verify tests/evidence.
- If the idea is unclear, propose differentiated directions and a validation path. Add payments or scaling technology only when justified by user value and measurable needs.
<!-- plan-ai-runtime-contract:end -->
