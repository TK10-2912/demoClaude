# Demo Plan: Add Example Feature

Date: 2026-06-02
Author: demo-agent

## Summary

This is a small demo plan to illustrate the `/ck:plan` → `/ck:cook` workflow in ClaudeKit Engineer.

## Goal

Implement a small feature: `example/hello` endpoint that returns `{"hello": "world"}`.

## Scope
- Create a minimal HTTP endpoint (Node.js/Express)
- Add unit test and simple integration test
- Add documentation snippet in `docs/`

## Steps
1. Research: pick minimal framework (Express) and test runner (Vitest)
2. Implement endpoint in `example/hello`
3. Add unit test
4. Run tests and fix failures
5. Commit with conventional commit `feat(example): add hello endpoint`
6. Open PR and request `code-review` agent

## TDD
This plan uses `--tdd` flag: tests are created before implementation.

## Handoff
After planning completes, handoff using the absolute path to this plan file:

Use inside Claude interactive session:
```
/ck:cook C:\Users\Admin\Downloads\claudekit-engineer-main\plans\260602-demo-plan\plan.md --tdd
```

Or, trigger cook by description (less deterministic):
```
/ck:cook "implement example hello endpoint" --tdd
```

## Artifacts
- `plans/260602-demo-plan/plan.md` (this file)
- `plans/260602-demo-plan/reports/` (agent reports and test results)
