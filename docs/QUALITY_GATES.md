# Quality Gates

Gates protect `main` because the owner cannot review code. Keep them small, reliable, and meaningful.

## Principle

A check should exist because it catches a real class of failure, not because mature engineering teams commonly have it.

## Automated pre-merge gates

| Gate | Purpose |
|---|---|
| Template/file validation | Proves the required docs and files exist and links work |
| Tracking check | Fails a PR that does not add a `docs/project/LOG.md` entry |
| Build | Proves the app produces a deployable build, when the project has one |
| Typecheck, lint | Catch code errors, when applicable |
| Tests | Run meaningful automated tests when the project has them |

A project does not need every gate if its platform makes one irrelevant. Add gates only with a reason, recorded in `docs/app/06-DECISIONS.md`. Changing gates is Tier 2.

## Verification the agent must do (CI cannot)

Verify the running Base44 preview against the plan: the requested workflow, the approved design, phone and desktop, and loading, empty, error, and restricted states. Record what was actually seen in the PR and the log. If something could not be verified, say exactly what and why. That makes the change Tier 2.

## Definition of done for a change

- [ ] Plan and tasks exist and are current
- [ ] The matching skill was used and named in the log
- [ ] Checks green; preview verified; evidence recorded
- [ ] Accessibility basics checked for any UI change (keyboard, contrast, labels, alt text)
- [ ] No secrets, no untracked TODOs
- [ ] `TASKS.md`, `LOG.md`, `STATUS.md` updated
- [ ] Rollback target recorded before merge
- [ ] Production checked after deploy

## Security defaults

- Never commit secrets, API keys, or production credentials. Use Base44 connectors, or GitHub's secret store.
- Never log or return sensitive data. Allowlist what is safe rather than redacting afterwards.
- Every entity action or endpoint that returns or changes data checks authorization, not just that a user is signed in.
- Treat any input from a user, an external service, or an AI response as untrusted. Validate it.
- If a secret is ever committed, treat it as compromised: change it first, then clean history.
- Security-relevant changes are Tier 2 and use the security skills in `docs/SKILLS.md`.

## Merge policy

- **Tier 1** (see `AGENTS.md`): the agent merges after required checks pass and the preview is verified.
- **Tier 2:** the agent never merges without the owner's explicit "approved" for that PR.
- Protected `main` requires a PR and the required checks, blocks force pushes and deletion, and uses linear history. See `docs/REPO_SETTINGS.md`.

## Failure behavior

If a required check fails, inspect it, fix the branch, rerun, and merge only after it is green. Do not bypass a failing check unless the check itself is broken and the repo configuration is being deliberately repaired. That repair is Tier 2.

## Keep it lean

Do not add by default: coverage percentages, release committees, long-lived integration branches, duplicate CI jobs, or heavyweight scanners with no actionable value for the project's risk.
