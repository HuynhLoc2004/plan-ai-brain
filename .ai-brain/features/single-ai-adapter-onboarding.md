# Feature: Single-AI adapter onboarding

- Owner: Huynh Tan Loc
- Branch: feat/huynh-tan-loc/single-ai-adapter
- Status: verified
- Updated: 2026-08-03

## Goal and user value

After npm installation, activation command `1` asks which AI/model is in use and installs only its matching adapter, avoiding unnecessary instruction files and token usage.

## Scope / non-scope

- Install universal AGENTS and brain memory during init/postinstall.
- Defer Codex/Claude/Gemini/Copilot adapter creation until provider selection.
- Support `configure --ai ... --model ...` and safe switching of unchanged generated adapters.
- Preserve user-edited adapter files and never pretend every AI supports the same tools.
- Do not auto-detect private model/account information.

## Acceptance criteria

- [x] Fresh init creates no provider-specific adapter.
- [x] `1` instructs the AI to ask provider and exact model when AI.md is TBD.
- [x] Configure creates only the selected adapter.
- [x] Switching Codex to Claude removes unchanged generated Codex adapter and creates only Claude files.
- [x] New/changed requests update only affected Markdown through the full feature lifecycle.
- [x] Automated tests and syntax checks pass.

## Design and flow

Postinstall initializes common memory and AI.md=TBD. On `1`, universal AGENTS asks for provider/model. The AI runs configure, which writes the selected native adapter and AI.md capability record. Work then follows INDEX progressive disclosure.

## Data/API/security

Provider/model labels are project metadata only. Configuration performs local file writes, preserves edited files, and does not access credentials or remote APIs.

## Test plan

- Assert init/postinstall produce no provider adapter.
- Configure Codex and assert only Codex skill exists.
- Switch to Claude and assert Codex is removed, Claude exists, Gemini does not.
- Run full test suite, syntax checks, sync and doctor.

## Work log

- 2026-08-03: Implemented provider/model onboarding, selective adapters and delta-only memory rules. Tests: 3/3 pass including adapter isolation/switching; syntax check pass.
- 2026-08-03: Pack check and doctor passed. Committed implementation as `d040797` (`feat: configure one AI adapter on activation`). Push/PR awaits a configured remote.
