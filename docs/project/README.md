# Project Tracking

This folder is the project's written memory. Agents keep it current *while they work*. Anything that exists only in a chat is lost when the session ends.

| File | Purpose | Update rule |
|---|---|---|
| `STATUS.md` | One-page current state | Rewrite before every session ends |
| `PLAN.md` | What is being built and why, with acceptance criteria | Write before building; owner approves |
| `TASKS.md` | Every task and its state | Update when a task starts, finishes, or blocks |
| `LOG.md` | History, newest at the top | Append one entry per session; never edit old entries |
| `READINESS.md` | What a production site needs | Update statuses as items are done or decided |

Rules:
- Use task IDs (`T-001`) everywhere: plan, tasks, log, PRs, and `TODO(T-001)` code comments.
- Write for a non-technical reader first. Technical detail goes after the plain-English line.
- Never put secrets, passwords, or customer personal data in any of these files.
- CI fails a PR that does not change `LOG.md`.
- `.planning/` is gitignored scratch space only. Nothing that matters lives there.

## Finding what is next

Answer "what's next?" from these files only, in this order:
1. A task in `doing` in `TASKS.md`: finish it. Its "Resume here" note is in `STATUS.md`.
2. Otherwise the first `todo` task whose `Depends on` tasks are all `done`.
3. Otherwise, if tasks are `blocked`, say what each waits on and who must act.
4. Otherwise, if `PLAN.md` is complete, say so and ask the owner for the next goal. If there is no plan, write one.
