# Repository Settings

GitHub defaults for repos created from this template. Nothing in this repo applies them automatically. A repo admin sets them once in GitHub (Settings → General / Branches), or has an agent do it with the owner's go-ahead (Tier 2).

## Repository defaults

| Setting | Default |
|---|---|
| Default branch | `main` |
| Issues, Projects, Wiki, Discussions | Off. Tracking lives in `docs/project/` |
| Auto-merge | On (agents only use it on Tier 1 PRs) |
| Delete head branches after merge | On |
| Squash merge | On |
| Merge commits, rebase merge | Off |

## `main` protection

- require a pull request before merging;
- require the status checks named exactly `validate` and `Project Tracking`. GitHub lists a check by its job name, not the workflow name, so pick them from the list in Settings → Branches after each has run once; typing a name that never appears blocks every merge;
- require 0 human approvals (the owner's approval for Tier 2 is given in conversation, and merging is done by the agent);
- block force pushes and branch deletion;
- use linear history;
- turn on "Do not allow bypassing the above settings", so a pending or failing check cannot be merged past, even by admins. Verify with a test PR before trusting it.

Optional hardening: if you want GitHub itself to stop Tier 2 changes without your click, require 1 approval and be the approver. The trade-off is that Tier 1 changes then need your click too.

## Branch policy

Use `main` and `agent/<task>` only. No persistent `develop`, `staging`, `qa`, or environment branches without a demonstrated need and a recorded decision.

## Deployment

Base44 is the deployment platform. The GitHub repo is history, collaboration, and the written record. Do not add another hosting platform (Railway, Vercel, etc.) without a concrete requirement and a decision in `docs/app/06-DECISIONS.md`.

## Security settings to turn on

Secret scanning, push protection, and dependency security alerts. Never commit secrets. Use Base44 connectors for third-party credentials.
