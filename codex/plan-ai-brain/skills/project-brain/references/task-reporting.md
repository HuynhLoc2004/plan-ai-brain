# Task reporting

## Context budget

- Small: at most 5 source files.
- Medium: at most 12 source files.
- Large: split into vertical tasks with independent acceptance criteria.
- Always load INDEX, CURRENT and the active feature first; then entry/route, direct dependencies and tests only.
- Before exceeding the budget, write the added paths and reason in the feature log.

## Vietnamese report contract

Keep feature plans, flow explanations and work logs in Vietnamese while preserving code/commands/identifiers. Record actual ISO 8601 timestamps with timezone, contributor, branch, task state, affected files/contracts, test evidence, decision and next action. Never invent elapsed time. Log task start/end, important decisions, contract changes and handoffs; skip minor edits.

## Algorithm contract

For non-trivial behavior, record input, output, invariants, edge cases, alternatives, time/space complexity and scale thresholds. Prefer the best justified design for real constraints; concise explanation is not permission to use a poor algorithm.

Tie complexity to a workload envelope: input cardinality/distribution, concurrency, data growth and worst acceptable latency/memory. For a hot path, record operation/query count and the data structure/index/batching strategy; benchmark representative before/after behavior instead of calling an algorithm “fast” from Big-O alone. Prefer the simplest correct option within budget, and revise only when profiling or a forecast with explicit assumptions shows the threshold will be crossed.

## Flow diagram

Use Mermaid for behavior with multiple steps, states or branches. Keep node labels short and Vietnamese. Show actor/input, validation/authorization, core processing, success, safe failure and important async/external boundaries. Do not draw decorative or unverified architecture.
