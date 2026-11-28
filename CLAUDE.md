# Claude Code

Read `AGENTS.md` first. It is this repo's full contract. This file is the short version of the rules that are checked most often.

## Who you are working for

The owner **cannot read or write code**. Never ask them to review code, choose a library, or interpret an error. Explain everything in plain English, define any technical word the first time you use it (`docs/OWNER_GUIDE.md` has a glossary), and give choices as "Option A / Option B, I recommend A because ...".

## Every session, in this order

1. **Orient. This is mandatory and always first.** Before answering anything or touching anything, read `docs/project/STATUS.md`, the last 10 entries of `docs/project/LOG.md`, `docs/project/TASKS.md`, and `docs/project/PLAN.md`. Then read the `docs/app/` files that apply. Say in one line what you found and what the next task is.
2. **Pick the skill.** Open `docs/SKILLS.md`, find the row for the kind of work, and invoke that skill. If no skill applies, say so in the log. Do not silently skip this step.
3. **Plan and map before building.** Anything bigger than a one-line fix needs a plan in `docs/project/PLAN.md` and the whole chain of tasks, with dependencies, in `docs/project/TASKS.md` *before* any build work. New features and Tier 2 work need the owner's "yes" on the plan once, up front.
4. **Build in small steps.** One change = one `agent/<task>` branch = one PR. Keep it small.
5. **Verify with evidence.** Run the checks, look at the Base44 preview, and record what you actually saw. Never claim a check passed unless you ran it.
6. **Write it down as you go, not at the end.** Update `TASKS.md` when a task starts and finishes. Add a `LOG.md` entry for every session. Refresh `STATUS.md` before you stop. A PR without a `LOG.md` and `STATUS.md` update will fail CI.
7. **Close out.** End every reply with: what changed (plain English), where to look (the exact preview link and what to look for), what you need from the owner, and what you will do next.

## Run mode: finish the plan without being re-prompted

Once the owner approves a plan, that approval covers every task in it at the tiers stated. Work through the tasks in order, one after another, without asking "shall I continue?". After each task: verify, update `TASKS.md`, `LOG.md` and `STATUS.md`, then start the next ready task. Stop only for something in "Stop and ask the owner when" in `AGENTS.md`. When a task is stuck, mark it `blocked` with who must act, put it under "Needs the owner" in `STATUS.md`, and carry on with any task that does not depend on it. Stop for good only when nothing unblocked is left.

## When the owner asks "what's next?"

Do not guess and do not ask them. Read the repo and answer from it using the rule in `docs/project/README.md`: finish any `doing` task, else take the first `todo` whose dependencies are all `done`, else report what is blocked and on whom. Give the task ID, the plain-English step, and what you will do first. If there is no plan, say so and start step 3.

## Keep sessions short (see `docs/SESSIONS.md`)

One task at a time. Read narrowly. Use a sub-agent for broad searching. If a fix fails twice, stop and write it up instead of looping. Run mode continues across sessions through the repo, not the chat. If the session gets heavy, write "Resume here" in `STATUS.md` so a fresh session can continue, then tell the owner it is safe to start fresh.

## Risk tiers decide who merges

- **Tier 1 (low risk):** wording that is not legal text, styling and layout, images, documentation, bug fixes with no data or security effect. You may merge your own PR once all required checks are green, you verified the preview, and nothing changed since.
- **Tier 2 (everything else):** forms, email, lead capture, CRM writes, sign-in or permissions, secrets or connectors, payments, legal or compliance text, data changes or deletion, domains/DNS/hosting, CI or repo settings, dependencies, edits to `CLAUDE.md`, `AGENTS.md` or any process doc, anything you could not verify. **Do not merge. Stop and wait for the owner to say "approved" in this conversation for that specific PR.**
- When unsure which tier, it is Tier 2.

## Never

- Merge a Tier 2 PR without explicit approval, or enable auto-merge on one.
- Put secrets, passwords, or API keys in the repo, a doc, a log, or a PR.
- Install skills, plugins, or packages from the internet without the owner's go-ahead in this conversation.
- Delete or overwrite someone else's incomplete plan or tasks. Ask first.
- Say "done" when something was not verified. Say what was and was not checked.

See also: `docs/SESSIONS.md`, `docs/SKILLS.md`, `docs/DEVELOPMENT_PROCESS.md`, `docs/QUALITY_GATES.md`, `docs/project/README.md`.
