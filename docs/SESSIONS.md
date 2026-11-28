# Sessions and Token Budget

Every message an agent sends re-reads the whole conversation so far, plus all instruction files and tool descriptions. Long sessions, big instruction files, and noisy output are what drive cost. They also make agents worse: a crowded context gets forgetful and sloppy. The cure is the same either way: **short, focused sessions, with memory kept in the repo, not in the chat.**

## The rules

1. **One topic per session.** Finish a task, record it, and in run mode move straight on to the next ready task of the same plan. Start a fresh session when the context gets heavy or the topic changes. Switching topics in one long session is the most common waste.
2. **The repo is the handoff.** Before a session ends, update `docs/project/STATUS.md` (especially "Resume here"), `TASKS.md`, and `LOG.md`. A new session reads those and picks up exactly where the last stopped. Nothing needs to be re-explained.
3. **Compact early, with instructions.** If a session must run long, compact the conversation around 50–60% full, telling it what to keep: the current task ID, decisions made, files changed, and the next step. Do not wait for it to fill up.
4. **Read narrowly.** Search for the one section you need instead of opening whole files. Never paste large logs or whole documents into chat. Quote the relevant lines.
5. **Send noisy work to a helper.** Broad searching, reading many files, or researching should be done by a sub-agent that returns a short summary, so the main session stays clean.
6. **Match the model to the job.** Use the strongest model for planning, security, and tricky bugs. Use a faster, cheaper one for routine edits, copy changes, and docs. Sub-agents doing simple lookups should use the cheaper tier. Do not use maximum effort settings unless the owner asks.
7. **Attach only the connectors the task needs.** Every connected service adds tool descriptions to every message. For a website task, Base44 and GitHub are enough. Leave accounting, CRM, and research connectors off unless the task uses them.
8. **Do not loop.** If the same fix fails twice, stop. Write what was tried, what was seen, and what you suspect into `LOG.md`, then tell the owner. Repeating a failing approach burns tokens and rarely works.
9. **Do not poll or wait.** Do not repeatedly check CI or a deploy. Check once, then end the turn; events wake the session when something changes.
10. **Batch pushes.** Each push to an open PR re-runs CI, which costs money too. Run checks locally, group changes, then push once.
11. **Keep the always-loaded files short.** `CLAUDE.md` is read on every message. Keep it under 80 lines and put detail in `docs/`, linked from it. `AGENTS.md` stays under 160 lines. CI enforces both. Link to a doc instead of copying it.

## Starting a session (agents)

Read only: `CLAUDE.md` → `docs/project/STATUS.md` ("Resume here") → the last 10 `LOG.md` entries → the open task in `TASKS.md` → the `docs/app/` files that task needs. Nothing else until the task requires it.

## Ending a session (agents)

Update `TASKS.md`, add the `LOG.md` entry, and rewrite "Resume here" in `STATUS.md`: the next step in one sentence, the files to read, and anything the next session must not forget. Then tell the owner: "Safe to start a fresh session for the next task."

## When the owner should start a fresh session

- the task is finished and recorded;
- the agent is repeating itself, forgetting decisions, or contradicting earlier work;
- you are switching to a different topic or project;
- the agent says the conversation is getting long.

You lose nothing. The record is in `docs/project/`. Say: "Start fresh. Read STATUS and continue."

## Keeping an eye on cost (owner)

- Ask any agent: "How big is this session getting? Should we start fresh?" It can check its context usage.
- Large tasks are cheaper as several small tasks. `TASKS.md` already splits work that way.
- If cost surprises you, ask: "Which connectors are attached, and which do we not need?"
