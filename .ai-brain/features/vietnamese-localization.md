# Feature: Vietnamese-first activation

- Owner: Huynh Tan Loc
- Branch: feat/huynh-tan-loc/vietnamese-localization
- Status: implemented; verification pending
- Updated: 2026-08-03

## Goal and user value

Ensure activation command `1`, discovery questions, recommendations and progress reports use Vietnamese by default instead of inheriting English from source instructions.

## Scope / non-scope

- Add persistent language preference with Vietnamese default.
- Require every AI adapter to read the preference before communicating.
- Ask AI/provider/model in Vietnamese after `1`.
- Preserve code, commands, paths, API names and exact technical identifiers.
- Allow explicit language override through `--language` and persist it.
- Do not translate source code or identifiers mechanically.

## Acceptance criteria

- [x] Fresh installation creates PREFERENCES with `vi` / Tiếng Việt.
- [x] Universal AGENTS explicitly requires Vietnamese questions and recommendations.
- [x] Activation `1` includes the Vietnamese provider/model question.
- [x] Codex/project skill follows the stored language.
- [x] Configure supports an explicit language override.
- [x] Tests, syntax, sync, doctor and package checks pass.

## Design and flow

Postinstall creates the small PREFERENCES file. Universal AGENTS reads it before any reply. The selected adapter inherits the same rule. A user-requested language change rewrites only PREFERENCES, avoiding repeated language negotiation and extra token use.

## Test plan

- Assert fresh init stores Tiếng Việt.
- Assert AGENTS contains Vietnamese-first instruction.
- Configure with `--language en` and verify persistence.
- Run full tests, syntax, sync, doctor and package dry-run.

## Work log

- 2026-08-03: Added Vietnamese-first preference, activation wording, adapter rules and explicit language override.
- 2026-08-03: Verification passed: 3/3 tests including Vietnamese default and English override, syntax checks, sync, doctor and npm package dry-run.
- 2026-08-03: Committed implementation as `93ab42c` (`feat: default AI onboarding to Vietnamese`). Push/PR remains pending because no remote is configured.
