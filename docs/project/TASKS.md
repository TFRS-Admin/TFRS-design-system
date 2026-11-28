# Tasks

> One row per task. Update the moment a task starts, finishes, or blocks. Each task is small enough to finish in one focused session and has a check anyone can perform.
> States: `todo` · `doing` · `blocked` · `review` (PR open) · `done` · `dropped`

| ID | Task | Plan | Tier | Depends on | State | PR | Done when (observable) | Notes |
|---|---|---|---|---|---|---|---|---|
| T-001 | [short title] | P-001 | 1 | none | todo | | [e.g. "Home page shows new headline on phone and desktop"] | |

## Rules
- Rows are in the order to work on them. `Depends on` is `none` or a comma-separated list of task IDs.
- The next task is the first `doing` row, else the first `todo` row whose dependencies are all `done`.
- Never delete a task. Mark it `dropped` with a reason in Notes.
- Blocked tasks must say what they are waiting on and who must act.
- Found something unplanned? Add a new row. Do not hide it in a PR.
- Every `TODO(T-xxx)` code comment must match a row here that is not `done`.
