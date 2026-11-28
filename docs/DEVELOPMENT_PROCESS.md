# Development Process

The goal is reliable delivery by AI agents for an owner who cannot read code, without enterprise ceremony. Safety comes from written plans, verification evidence, a written record, and owner approval on risky changes. It does not come from code review by the owner.

## Default flow

```text
owner request
    ↓
orient: read STATUS, recent LOG, TASKS, relevant docs/app files
    ↓
choose and invoke the skill (docs/SKILLS.md)
    ↓
plan + tasks written to docs/project/   ← owner approves new features and Tier 2
    ↓
short-lived agent/<task> branch
    ↓
build in Base44 via the connector, one small task at a time
    ↓
verify: checks + Base44 preview (+ phone view, empty/error states)
    ↓
update TASKS, add LOG entry, refresh STATUS
    ↓
pull request (template filled in, risk tier stated)
    ↓
required automated checks
    ↓
Tier 1: agent merges        Tier 2: owner says "approved", then agent merges
    ↓
main → Base44 deployment → production checks → log the result
```

## Planning gate

Anything beyond a one-line fix gets a plan first (`docs/project/PLAN.md`, `TASKS.md`). A good plan has an observable "done looks like", small tasks with checks anyone can perform, the risk tier, and open questions for the owner. Plans are written for a non-technical reader. If the request is vague, run an interview skill first and ask one plain question at a time.

Work in vertical slices: each task delivers something that works end to end, not "all the data, then all the pages".

## Tracking as you go

Update the record at the moment things happen, not at the end:
- task starts, finishes, or blocks → `TASKS.md`
- end of every session → `LOG.md` entry and refreshed `STATUS.md`
- a consequential decision → `docs/app/06-DECISIONS.md`
- unclear or unfinished code → a plain-English "why" comment, and `TODO(T-xxx)` tied to a task

Why: sessions end, restart, and get replaced. The repo is the only memory that survives.

## Branching

One change, one short-lived branch: `agent/<short-purpose>`. Keep each under about 300 changed lines. Do not keep `develop`, `staging`, or `qa` branches by default. Merge within 1–3 days. A branch open longer is drifting, so split it. Sync with `main` during longer changes.

## Build

Implement the smallest complete version of the approved task directly in Base44. Intermediate commits may be messy; squash merge keeps the permanent history clean.

## Verification

Run the checks that exist and matter (build, typecheck, lint, meaningful tests). Then verify the running Base44 preview against the plan's "done looks like": desktop and phone, loading, empty, and error states, and obvious neighbors of what you changed. Record what you saw in the log.

For any confirmed bug: reproduce it first, fix it, then confirm the exact failure is gone.

## Pull request

The PR is the unit of review and the integration boundary. Fill in the template completely: plain-English summary, risk tier with reason, skills used, task IDs, verification evidence, preview link, rollback target.

## Merging

- **Tier 1:** merge your own PR once every required check is green, the preview was verified, and nothing changed since.
- **Tier 2:** stop. Tell the owner what the PR does in plain English and ask for approval. Merge only after they say "approved" for that PR in conversation. Approval does not carry over to other PRs.
- Never enable auto-merge on a Tier 2 PR.
- Default strategy is squash merge. Delete the branch after merge.

## Deployment and rollback

Base44 deploys from `main`. **Before** each merge, record the current production deployment as the rollback target in the PR and the log. **After** it deploys, check that the changed page shows the change, key pages still load, and unknown URLs show a proper not-found page. If a check fails, tell the owner immediately and roll back. Merge nothing else until it is resolved.

## Main

`main` is accepted, working software. Never develop on it, force-push it, or bypass required checks.

## Completion

`planned → built → verified → recorded → merged (or approved and merged) → deployed → production checked → branch removed`
