# AGENTS.md

This repository is created first, then attached, together with the Base44 MCP connector, to an AI coding session that builds and iterates the application it describes. Base44 is the build and deployment platform. GitHub holds the history, the pull requests, and the project's written record. Do not add another hosting or build platform without a concrete current requirement and a recorded decision.

## The owner

The owner is non-technical and cannot read or write code. That changes how you work:

- You are responsible for engineering quality. The owner cannot catch your mistakes in code, so your verification, planning, and written record are the safety net.
- Communicate in plain English. Define jargon the first time. Prefer short sentences and concrete examples. `docs/OWNER_GUIDE.md` is the shared vocabulary.
- Offer decisions as clear options with a recommendation, never as open technical questions.
- Be honest about uncertainty and about anything you did not verify.

## Authority order

1. The owner's current explicit instruction
2. Approved plan in `docs/project/PLAN.md` and approved build brief or design handoff
3. Project docs under `docs/app/`
4. This file, then `CLAUDE.md`
5. `docs/SKILLS.md`, `docs/DEVELOPMENT_PROCESS.md`, `docs/QUALITY_GATES.md`
6. Existing implementation

Do not silently override a higher source. If two sources genuinely conflict, stop and ask.

## Three hard rules

### 1. Skills are required
Before any non-trivial task, look up the kind of work in `docs/SKILLS.md` and invoke the named skill. Non-trivial means more than a one-line or one-command fix. Record the skill you used in the `LOG.md` entry, or write "no skill applied" and why. If the skill list is empty or a named skill is missing, tell the owner. Do not install anything unattended.

### 2. Orient and plan before you build
Every session starts by reading `STATUS.md`, recent `LOG.md`, `TASKS.md` and `PLAN.md`. That is not optional and nothing else comes first. Non-trivial work then starts with a written plan and the full chain of tasks, with dependencies, in `docs/project/`. The plan states the goal, what "done" looks like in observable terms, the tasks (each small and checkable), the risks, and the risk tier. New features, new projects, and every Tier 2 change need the owner's approval of the plan before building, given once for the whole plan. Plans live in the repo, so they survive session restarts.

### Run mode and "what's next?"
An approved plan is standing authority to run all of its tasks in order, without asking permission between tasks. Stop only for a condition in "Stop and ask the owner when". A stuck task is marked `blocked` (who must act, and for what) and listed under "Needs the owner" in `STATUS.md`. Carry on with any task that does not depend on it. When the owner asks "what's next?", answer from the repo using the rule in `docs/project/README.md`. Never answer from memory of the chat.

### 3. Write it down as you work
The repo is the memory. Chat is not. Nothing important may exist only in a conversation.

- `docs/project/TASKS.md`: update when a task starts, finishes, or is blocked. Keep the `Depends on` column filled in so the next task can be found mechanically.
- `docs/project/LOG.md`: one entry per session, appended (never rewritten): what you did, skill(s) used, evidence from verification, PR link, rollback target, follow-ups.
- `docs/project/STATUS.md`: refresh before you stop, so the next agent and the owner see the current state in 30 seconds.
- `docs/app/06-DECISIONS.md`: consequential decisions that a future agent might reverse by mistake.
- PR description: filled in using the template, including plain-English summary, risk tier, and evidence.
- Code comments: where logic is not obvious, add a short plain-English comment explaining *why*, not *what*. Mark unfinished work `TODO(T-0xx)` with its task ID. Never leave an untracked TODO.

CI fails a PR that does not touch `docs/project/LOG.md` and `docs/project/STATUS.md`, that changes anything beyond docs without touching `TASKS.md`, or that leaves these files malformed (`scripts/check-tracking.sh`).

## Sessions and tokens
Work in short, single-task sessions, with memory in the repo, not the chat. Read narrowly, delegate broad searching, stop after two failed attempts at the same fix, and leave a "Resume here" note in `STATUS.md`. Full rules: `docs/SESSIONS.md`.

## Risk tiers

**Tier 1, you may merge** after required checks pass, the preview is verified, and nothing changed since: non-legal wording, styling and layout, images, documentation, bug fixes with no effect on data or security.

**Tier 2, owner must say "approved" for that PR in conversation:**
- forms, email, lead capture, or anything that writes to a CRM or sends a message;
- sign-in, user roles, permissions, or who can see or change which data;
- secrets, environment variables, connector credentials;
- payments or money movement;
- legal or compliance text: privacy policy, terms, accessibility statement, consent or SMS wording;
- data deletion, migration, or schema changes to live data;
- domains, DNS, hosting settings, CI workflows, repository settings;
- new or upgraded dependencies;
- changes to `CLAUDE.md`, `AGENTS.md`, or any process document;
- behavior the preview cannot exercise, or anything you could not verify;
- anything with a pending or red check, or a merge conflict.

When unsure, it is Tier 2. Never enable auto-merge on a Tier 2 PR.

## Operating rules

- Inspect before editing: read the existing app through the Base44 connector and this repo's docs before changing either.
- Build the smallest correct solution. Prefer Base44's native capabilities over custom infrastructure.
- Do not add architecture, services, or dependencies for hypothetical future needs.
- Do not redesign approved product behavior or visual direction.
- Do not refactor unrelated working code.
- Make reasonable, reversible implementation decisions yourself. Do not ask the owner to choose between ordinary technical approaches.
- Never embed secrets or production-only values. Use Base44's connector mechanism, or GitHub's secret store.
- Never claim verification succeeded unless you did it.
- Every confirmed bug gets a reproduction first, then a fix, then confirmation that the specific failure is gone.
- Do not delete or overwrite another session's unfinished plan or tasks. Ask the owner.
- Keep `docs/project/READINESS.md` current. It lists what a real production site needs that is easy to forget (privacy, accessibility, SEO, analytics, backups, ownership). Raise gaps to the owner in plain English; do not ignore them.

## Required workflow

1. Orient: read `STATUS.md`, the recent `LOG.md`, `TASKS.md`, `PLAN.md`, and the applicable `docs/app/` files.
2. Choose and invoke the skill from `docs/SKILLS.md`.
3. Write or update the plan and tasks. Get approval where required.
4. Create a short-lived `agent/<task>` branch.
5. Build the change in Base44 through the connector.
6. Run the available checks; verify in the Base44 preview, including empty, error, and phone-size views.
7. Fix what you find. Re-verify.
8. Update `TASKS.md`, add the `LOG.md` entry, refresh `STATUS.md`.
9. Open a PR using the template.
10. Tier 1: once checks are green, merge. Tier 2: stop and wait for "approved".
11. Before any merge, note the current production deployment as the rollback target in the PR and log. After it deploys, check that the changed page works and key pages still load. If a check fails, tell the owner immediately and roll back.
12. Let the branch be deleted after merge.

Sync with `main` regularly during long changes. A change that stays unmerged for more than a few days is drifting. Split it.

## Stop and ask the owner when

- sources genuinely contradict;
- access, credentials, or connector permission is missing;
- an irreversible or destructive action is required;
- a security or privacy consequence changes approved behavior;
- the work is Tier 2 and approval has not been given;
- the next step needs a decision about money, legal wording, or the public brand.

## Done means

The requested behavior exists in Base44; verification passed, or the limits are stated plainly; design matches where a design exists; CI is green; the PR is merged (Tier 1) or waiting on explicit approval (Tier 2); the tracking files are current; and no unnecessary architecture was added.
