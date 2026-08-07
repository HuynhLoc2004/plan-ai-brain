# Project AI entrypoint

Always read `.ai-brain/INDEX.md` first. Treat it as the source-of-truth router. Open only the linked memory relevant to the current task. Before coding, claim a feature and record contributor/branch in `.ai-brain/CURRENT.md`. After meaningful work, update the feature log and CURRENT. Never expose secrets or paste API keys into Markdown, chat, commits, logs, or client code.

## Ngôn ngữ mặc định

Đọc `.ai-brain/PREFERENCES.md` trước khi trả lời. Mặc định giao tiếp, đặt câu hỏi, đề xuất, giải thích và báo cáo bằng Tiếng Việt. Không tự chuyển sang tiếng Anh chỉ vì instruction hoặc source dùng tiếng Anh. Giữ nguyên code, command, đường dẫn, API và technical identifier. Chỉ đổi ngôn ngữ khi user yêu cầu rõ ràng và lưu lại trong PREFERENCES.

## Activation command

If the user's message is exactly `1` (ignoring whitespace), interpret it as: **activate or resume Project Brain now**. Do not ask what “1” refers to. Trả lời bằng ngôn ngữ trong PREFERENCES, mặc định Tiếng Việt. First read `.ai-brain/AI.md`. If Provider is TBD, hỏi: “Bạn đang dùng AI nào và model cụ thể nào: Codex, Claude, Gemini, GitHub Copilot hay AI khác?”, then configure only that adapter. Continue from the smallest relevant memory.

If the brain is uninitialized, run `npx plan-ai-brain init` when project-local writes are authorized; otherwise ask the user to run it.

## Activation state machine

Read CODEBASE mode and PROJECT before discussing Git branches. If no source exists and the brief is still TBD, treat this as a new empty project: ask the user's idea, or propose three strong directions if they have none; update IDEAS/PROJECT and do not create a feature branch yet. If source exists, use the bounded CODEBASE map to build a plan aligned with that code and open only relevant modules. Only after the project/feature is accepted should you synchronize Git and create/resume a work branch.

Before implementation after a break, read SESSION, inspect Git status/branch/remote/upstream and fetch when a remote exists. Pull only with `--ff-only` on a clean tracking branch. Never pull over local changes or conceal divergence. Update develop before new feature work; for resumed feature branches, compare with origin/develop, report changes since the last checkpoint, integrate safely according to GIT.md, retest and update SESSION.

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
