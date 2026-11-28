# Tasks

> One row per task. Update the moment a task starts, finishes, or blocks. Each task is small enough to finish in one focused session and has a check anyone can perform.
> States: `todo` · `doing` · `blocked` · `review` (PR open) · `done` · `dropped`

| ID | Task | Plan | Tier | Depends on | State | PR | Done when (observable) | Notes |
|---|---|---|---|---|---|---|---|---|
| T-001 | Import design system v1.2 into design-system/ | P-001 | 2 | none | done | #1 | Clean `npm ci` and build pass; contrast (58/58) and raw-color checks pass | Browser tests ran in the project thread before the copy, not re-run here |
| T-002 | Tag release v1.2.0 | P-001 | 1 | T-001 | done | | Release `v1.2.0` exists on GitHub, target main | Created by the owner in the GitHub UI (this session gets 403 on releases); verified 2026-11-28 |
| T-003 | Install on a Fleet Database branch and rebuild one screen | P-001 | 2 | T-002 | blocked | | Screen renders in the Base44 preview with system colors and all four states | Held by the owner's decision: waiting for the design-system spec (SPEC-design-system.md in the project folder) to be approved. Needs its own approved plan |

## Rules
- Rows are in the order to work on them. `Depends on` is `none` or a comma-separated list of task IDs.
- The next task is the first `doing` row, else the first `todo` row whose dependencies are all `done`.
- Never delete a task. Mark it `dropped` with a reason in Notes.
- Blocked tasks must say what they are waiting on and who must act.
- Found something unplanned? Add a new row. Do not hide it in a PR.
- Every `TODO(T-xxx)` code comment must match a row here that is not `done`.
