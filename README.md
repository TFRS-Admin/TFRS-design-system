# TFRS-Admin Repo Template

The starting repository for every new TFRS-Admin project. It is built for an owner who does not read code and AI agents who do the building. Create the repo from this template first, then attach it, together with the Base44 MCP connector, to a Claude Code session.

## How to use this template

1. Click **"Use this template"** on GitHub instead of creating a blank repo.
2. Apply the one-time GitHub settings in `docs/REPO_SETTINGS.md` (or ask an agent to, with your OK).
3. Attach the repo and the Base44 connector to a session and say what you want. For a new project, say "interview me first". The agent fills in `docs/app/01-PRODUCT.md` and the plan with you.
4. Follow along in `docs/project/STATUS.md`.

New to this? Start with **`docs/OWNER_GUIDE.md`**. It has the plain-English workflow, things to say, and a glossary.

## Start here (agents)

Read in this order:

1. `CLAUDE.md`, then `AGENTS.md`
2. `docs/project/STATUS.md`, recent `docs/project/LOG.md`, and `docs/project/TASKS.md`
3. `docs/SKILLS.md`, then invoke the skill for the work
4. `docs/DEVELOPMENT_PROCESS.md` and `docs/QUALITY_GATES.md`
5. Applicable `docs/app/` files

## What is in here

| Path | What it is |
|---|---|
| `CLAUDE.md`, `AGENTS.md` | The rules agents follow: skills required, plan first, write it down, risk tiers |
| `docs/OWNER_GUIDE.md` | For the owner: how to work with agents, glossary |
| `docs/SKILLS.md` | Which skill to use for which kind of work |
| `docs/SESSIONS.md` | Keeping sessions short and token use low |
| `docs/DEVELOPMENT_PROCESS.md`, `QUALITY_GATES.md`, `REPO_SETTINGS.md` | How work flows, what must pass, how GitHub is set up |
| `docs/project/` | The live record: status, plan, tasks, log, launch-readiness checklist |
| `docs/app/` | What this specific app is: product, data, design, architecture, build rules, decisions |
| `SECURITY.md` | Security rules and how to report problems |
| `.github/` | PR template and automated checks (file validation and "did you update the log") |

## Development model

Plan → short-lived `agent/<task>` branch → build in Base44 → verify the preview → record in the tracking files → pull request → automated checks → **Tier 1: agent merges. Tier 2: owner approves first** → Base44 deploys from `main` → production check.

`main` is canonical, stable software, not a development workspace.
