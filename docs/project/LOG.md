# Log

> Newest entry first. Append one entry per session and never rewrite old ones. CI fails a PR that does not change this file. Plain English first, detail after.

## Entry template

```
## YYYY-MM-DD — [short title]
**By:** [agent/session]   **Tasks:** T-xxx   **PR:** [link or none]   **Tier:** 1 / 2
**Skills used:** [names from docs/SKILLS.md, or "none applied: reason"]
**What happened (plain English):** [what changed and why]
**Verification:** [what was actually run or looked at, and the result. Say what was NOT checked.]
**Rollback target:** [production deployment ID before merge, or "not applicable"]
**Decisions:** [anything recorded in 06-DECISIONS.md, or "none"]
**Follow-ups / needs owner:** [list, or "none"]
**Session notes:** [did it run long or get compacted? anything tried that failed twice?]
```

---

## 2026-11-21 — Enforced orient/plan, run mode, and "what's next" rule
**By:** claude session   **Tasks:** n/a (template repo)   **PR:** this PR   **Tier:** 2 (changes process docs and CI), approved by the owner in conversation on condition that CI is green
**Skills used:** agent-skills:planning-and-task-breakdown
**What happened (plain English):** Made reading the repo and planning the mandatory first step of every session. Added "run mode": once the owner approves a plan, the agent works through all its tasks without stopping to ask, and stops only for the existing stop-and-ask conditions. Added a `Depends on` column to `TASKS.md` and a written rule for answering "what's next?" from the repo alone. The Project Tracking check now also requires `STATUS.md` to change, requires `TASKS.md` to change when more than docs change, and checks the tracking files are well formed (`scripts/check-tracking.sh`).
**Verification:** Ran `scripts/check-tracking.sh` locally on the template (passes) and with an invalid task state (fails as intended). Confirmed `CLAUDE.md` is 45 lines and `AGENTS.md` 112 (limits 80 and 160). Hosted CI result recorded on the PR. NOT checked: behavior of a real agent session on a repo created from this template.
**Rollback target:** not applicable
**Decisions:** Tracking stays in markdown files, not GitHub issues. One approval of a plan covers all its tasks.
**Follow-ups / needs owner:** Try the flow in a new repo created from the template and report where an agent skipped a step.
**Session notes:** none

---

## 2026-11-21 — Template reworked for a non-technical owner
**By:** claude session   **Tasks:** n/a (template repo)   **PR:** this PR   **Tier:** 2 (changes process docs)
**Skills used:** agent-skills:planning-and-task-breakdown
**What happened (plain English):** Rewrote `CLAUDE.md` and `AGENTS.md`, added the skills table, owner guide, project-tracking folder, readiness checklist, risk tiers for merging, and a CI check that every PR updates the log.
**Verification:** Reviewed every doc for consistency and ran the file-presence and tracking checks locally. Hosted CI result recorded on the PR.
**Rollback target:** not applicable
**Decisions:** Merge rule is risk-based (Tier 1 agent merges; Tier 2 needs owner approval). Tracking lives in markdown files in the repo.
**Follow-ups / needs owner:** Apply the GitHub settings in `docs/REPO_SETTINGS.md` once; approve this PR.
**Session notes:** Added `docs/SESSIONS.md` (short sessions, resume note, narrow reading, no-loop rule, model and connector choice) plus a CI check that keeps `CLAUDE.md` under 80 lines and `AGENTS.md` under 160.
