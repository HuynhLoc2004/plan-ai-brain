# Plan AI Brain

A local, token-efficient memory and planning layer for Codex, Claude, Gemini and GitHub Copilot. It inventories an existing codebase without reading secrets, creates compact Markdown memory, routes agents to only relevant context, and keeps feature ownership, security, UX, testing and deployment decisions visible.

## Requirements

- Node.js 20 or newer
- A coding AI opened at the project root: Codex, Claude, Gemini, GitHub Copilot or another agent that reads `AGENTS.md`

## Install and start

```bash
npm install --save-dev plan-ai-brain
```

Run the install command inside the web project you want the AI to work on. Installation creates local brain memory and one universal entry instruction; it does not install every provider adapter. Start a new AI task/session at that same project root and send:

```text
1
```

The AI interprets it as “activate or resume Project Brain,” asks which AI/model you use, then installs only its matching adapter. A new empty project enters idea discovery; an existing project gets a bounded code map; an initialized project resumes the smallest relevant memory.

If lifecycle scripts are disabled, initialize manually:

```bash
npx plan-ai-brain init
```

For non-interactive setup:

Default user-facing language is Tiếng Việt. The AI must ask questions and make recommendations in Vietnamese after `1`; code and technical identifiers remain unchanged. Override with `--language en` or another explicit language.

```bash
npx plan-ai-brain init --yes --name "your-name" --role developer
npx plan-ai-brain configure --ai codex --model "your-model"
```

Then tell the coding agent: `Read AGENTS.md and start/resume the project brain.`

## Commands

- `npx plan-ai-brain init` — initialize or repair missing local memory
- `npx plan-ai-brain configure --ai codex --model "your-model"` — install only one provider adapter
- `npx plan-ai-brain sync` — refresh the bounded source map after structural code changes
- `npx plan-ai-brain status` — print the current resume pointer
- `npx plan-ai-brain doctor` — verify required memory and code-map freshness
- `npx plan-ai-brain privacy --untrack` — remove private brain/env files from Git index without deleting local copies

AI Brain and provider instructions stay local and are excluded from Git and Docker build context. Source follows work branch → `develop` → gated release PR → `main`.

For beginners, the selected AI inspects the project and machine, recommends one setup, installs required project-local dependencies when authorized, and verifies install/start/smoke-test commands. Docker is recommended only when it improves reproducibility or multi-service development; environment decisions are saved in `.ai-brain/ENVIRONMENT.md`.

Set `PLAN_AI_NO_AUTO_INIT=1` before installation to disable postinstall bootstrap.

Before publishing a package build, maintainers run `npm run release:check`. It tests the source, inspects the real tarball, installs that tarball into a clean project, configures the Codex adapter and requires `doctor` to pass.

This tool supplies process guardrails, not a security guarantee. Keep secrets in a real secret manager and retain human review for production changes.
