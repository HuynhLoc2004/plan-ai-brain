# Plan AI Brain

A local, token-efficient memory and planning layer for Codex, Claude, Gemini and GitHub Copilot. It inventories an existing codebase without reading secrets, creates compact Markdown memory, routes agents to only relevant context, and keeps feature ownership, security, UX, testing and deployment decisions visible.

## Install and start

```bash
npm install --save-dev plan-ai-brain
```

Installation automatically creates the project-local AI instructions and brain memory without overwriting existing files. Start a new AI task/session in the repository and send:

```text
1
```

The AI must interpret it as “activate or resume Project Brain.” If lifecycle scripts are disabled, initialize manually with `npx plan-ai-brain` and choose `1`. For automation:

```bash
npx plan-ai-brain init --yes --name "your-name" --role developer
```

Then tell the coding agent: `Read AGENTS.md and start/resume the project brain.`

Commands: `init`, `sync`, `status`, `doctor`. AI Brain files are committed with source so every plan, decision, test result and handoff travels with the project. The default flow is work branch → `develop` → gated release PR → `main`.

Set `PLAN_AI_NO_AUTO_INIT=1` before installation to disable postinstall bootstrap.

This tool supplies process guardrails, not a security guarantee. Keep secrets in a real secret manager and retain human review for production changes.
