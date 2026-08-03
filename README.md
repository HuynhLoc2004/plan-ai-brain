# Plan AI Brain

A local, token-efficient memory and planning layer for Codex, Claude, Gemini and GitHub Copilot. It inventories an existing codebase without reading secrets, creates compact Markdown memory, routes agents to only relevant context, and keeps feature ownership, security, UX, testing and deployment decisions visible.

## Install and start

```bash
npm install --save-dev plan-ai-brain
```

Installation automatically creates only the universal entry instruction and brain memory. It does not install every AI adapter. Start a new AI task/session in the repository and send:

```text
1
```

The AI interprets it as “activate or resume Project Brain,” asks which AI/model you use, then installs only its matching adapter. If lifecycle scripts are disabled, initialize manually with `npx plan-ai-brain` and choose `1`. For automation:

Default user-facing language is Tiếng Việt. The AI must ask questions and make recommendations in Vietnamese after `1`; code and technical identifiers remain unchanged. Override with `--language en` or another explicit language.

```bash
npx plan-ai-brain init --yes --name "your-name" --role developer
npx plan-ai-brain configure --ai codex --model "your-model"
```

Then tell the coding agent: `Read AGENTS.md and start/resume the project brain.`

Commands: `init`, `sync`, `status`, `doctor`. AI Brain files are committed with source so every plan, decision, test result and handoff travels with the project. The default flow is work branch → `develop` → gated release PR → `main`.

For beginners, the selected AI inspects the project and machine, recommends one setup, installs required project-local dependencies when authorized, and verifies install/start/smoke-test commands. Docker is recommended only when it improves reproducibility or multi-service development; environment decisions are saved in `.ai-brain/ENVIRONMENT.md`.

Set `PLAN_AI_NO_AUTO_INIT=1` before installation to disable postinstall bootstrap.

This tool supplies process guardrails, not a security guarantee. Keep secrets in a real secret manager and retain human review for production changes.
