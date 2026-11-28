# Owner Guide

For the person who owns the project and does not read code. Agents read this too, so they use the same words you do.

## Your job in four moves

1. **Say what you want** in plain words. Examples below.
2. **Approve the plan.** For anything new or risky, the agent writes a plan in `docs/project/PLAN.md` first. Reply "approved" or say what to change.
3. **Look at the preview.** The agent gives you a link and tells you what to look for. If it looks wrong, say so in plain words.
4. **Approve risky merges.** Low-risk changes are merged by the agent. Risky ones wait for you to say "approved".

You never need to read code. If an agent asks you to, tell it to explain differently.

## Things you can say

- "Plan a new site for [business]. Interview me first." (starts planning with questions)
- "What's the status?" (the agent reads `docs/project/STATUS.md` and answers)
- "Change the headline on the home page to ..." (small, low-risk)
- "Add a contact form that emails me." (risky: expect a plan and an approval request)
- "Is anything missing before we launch?" (the agent reviews `docs/project/READINESS.md`)
- "Which skill did you use for that?" (check the log)
- "You keep making me repeat X. Turn that into a skill."

## Keeping sessions short and cheap

Long conversations cost more and make agents forget. The fix: **one task per session**. When a task is done, start a fresh session and say "Start fresh. Read STATUS and continue." Nothing is lost, because the agents write everything into `docs/project/`. Ask "how big is this session getting?" any time. Full details: `docs/SESSIONS.md`.

## What "approved" means

Say "approved" about **a specific PR or plan**. "Looks good" about something else does not count. Approval for one PR does not carry over to the next.

## Where to see what's going on

| You want to know | Open |
|---|---|
| Where things stand right now | `docs/project/STATUS.md` |
| What's planned | `docs/project/PLAN.md` |
| What's done, in progress, blocked | `docs/project/TASKS.md` |
| What happened in each session | `docs/project/LOG.md` |
| What a launch-ready site still needs | `docs/project/READINESS.md` |
| Big decisions and why | `docs/app/06-DECISIONS.md` |

These are written by the agents as they work. If one looks out of date, tell the agent.

## What agents will always do

- Tell you what changed in plain English and give a preview link.
- Say exactly what was and was not checked.
- Ask you before anything risky (money, legal wording, customer data, sending messages, domain settings).
- Record a rollback point before going live so a bad change can be undone fast.

## Glossary

- **Repo (repository):** the project's folder on GitHub, with every past version saved.
- **Branch:** a safe side copy where a change is built without touching the live site.
- **PR (pull request):** a request to merge a branch into the real project. It shows what changed and the check results.
- **Merge:** accept the change into the real project (`main`).
- **`main`:** the official, working version of the project.
- **Checks / CI:** automatic tests that run on every PR and say pass or fail.
- **Preview:** a private copy of the site with the change applied, for you to look at.
- **Deploy:** publish the change so the public sees it.
- **Rollback:** undo a deploy by going back to the previous working version.
- **Base44:** the platform where this app is built and hosted.
- **Entity:** a type of stored information in Base44, such as "Lead" or "Appointment".
- **Connector:** a secure link to another service (email, CRM) that keeps passwords out of the project.
- **Secret / API key:** a password that lets software talk to a service. Must never appear in the repo.
- **Dependency:** outside software a project relies on. Adding one is a risk decision.
- **Tier 1 / Tier 2:** low-risk / needs-your-approval (see `AGENTS.md`).
- **Skill:** a saved procedure an agent follows for one kind of work (see `docs/SKILLS.md`).
- **Log / status / tasks / plan:** the written record in `docs/project/`.
