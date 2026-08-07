---
name: project-brain
description: Initialize, plan, resume, implement, test, secure, coordinate, or deploy this web project using token-efficient local Markdown memory. Use for new projects, unfamiliar existing codebases, feature work, handoffs, architecture, dynamic content, modern responsive UX, security, quality, or deployment.
---

# Project Brain

1. Read `AGENTS.md`, `.ai-brain/INDEX.md` and `.ai-brain/CURRENT.md`.
   Read PREFERENCES and use its user-facing language for all communication. Default to Tiếng Việt; preserve code and technical identifiers.
2. If absent, run `npx plan-ai-brain init`. Run `doctor`; use `sync` only when the code structure changed.
   Classify from CODEBASE/PROJECT: NEW_EMPTY, EXISTING_CODE or READY_TO_BUILD. For NEW_EMPTY, discuss/propose ideas and update IDEAS/PROJECT without creating a branch. For EXISTING_CODE, plan from the bounded code map and do not invent an unrelated product. Create/resume a branch only at READY_TO_BUILD.
3. Open only indexed memory and source relevant to the task. For existing code, verify from CODEBASE → manifests → routes → direct dependencies → tests. Do not rescan everything by default.
   For a large repository, expand one dependency layer at a time only when saved evidence is insufficient. Summarize verified stable flows, contracts and module responsibilities in the feature file or ARCHITECTURE so later sessions do not rediscover them.
4. Confirm contributor, feature and branch. Ask only questions that change scope, safety, architecture, cost or acceptance; recommend a default when possible.
   Before implementation or resuming after a break, inspect SESSION and Git. Fetch when a remote exists; fast-forward pull only a clean tracking branch. Update develop before new work, compare resumed features with origin/develop, safely integrate relevant changes, retest and checkpoint SESSION. Missing remote must not block idea discovery.
   When setup is needed, inspect manifests/lockfiles/runtime first, choose the simplest maintained environment, install required dependencies project-locally, and verify install → start → smoke test. Use Docker only when reproducibility, native dependencies or multiple services justify it. Record exact commands and decisions in ENVIRONMENT. Guide beginners in plain language.
5. Create/update one feature file with owner, scope, criteria, flow, contracts, security, algorithm, tests and concise work log.
   Trước mỗi task, khai báo context budget trong TASKS/feature: nhỏ ≤5 source files, vừa ≤12, task lớn phải tách; ghi lý do trước khi vượt. Không đọc file không liên quan. Feature Markdown và log phải dùng Tiếng Việt, có thời gian ISO 8601 + timezone, branch, Mermaid flow, input/output/invariant/edge case, time/space complexity, test evidence và bước tiếp theo. Cập nhật khi bắt đầu/kết thúc hoặc có quyết định quan trọng, không log từng edit nhỏ và không bịa thời gian.
6. Implement the smallest vertical slice; verify relevant types, lint, build, tests, responsive/accessibility states, security, performance and rollback.
   Với UI task, chỉ đọc DESIGN/UX và source giao diện liên quan. Tạo concept riêng theo sản phẩm, semantic tokens, layout khác biệt giữa page nhưng cùng ngôn ngữ, motion/page transition/loading/micro-state đầy đủ. Được cài thư viện project-local nhưng chỉ chọn bộ nhỏ phù hợp, ghi bundle/SSR/lazy-load/fallback. Kiểm tra mọi image/icon/font và state của form/button/navigation; không dùng emoji làm icon mặc định, không tạo giao diện template/AI-generic. 3D/parallax phải mượt, reduced-motion và có 2D fallback.
7. Update feature memory, CURRENT, ROADMAP, DECISIONS and run `sync` after structural changes. Propose the next highest-value step.

Compare each new request with the saved plan. Record only new or changed information and update only affected Markdown. Keep one feature file current from proposal through implementation, test evidence and completion; never load or rewrite unrelated memory.

Keep secrets out of prompts, Markdown, Git, logs and client code. Enforce server-side authorization and validation. Make admin-owned business content dynamic, but keep true constants in code. Add caches, queues, payments, realtime or immersive effects only when requirements justify their cost and failure modes.

Redact secrets, tokens, authorization/cookie headers, passwords and sensitive user data from logs/errors; never dump environment variables or request bodies by default. Set measurable UI performance budgets and verify heavy visuals on slow networks and low-end devices.

If the idea is missing or weak, propose differentiated product directions with target user, unique hook, acquisition/retention loop, monetization option, validation experiment and risk. Recommend useful ideas proactively, but avoid unnecessary technology. Record every meaningful user proposal and AI recommendation in IDEAS; record acceptance in PROJECT/ROADMAP, implementation and test evidence in the feature log, major choices in DECISIONS, and the next resume action in CURRENT. Never use chat history as the only record.
