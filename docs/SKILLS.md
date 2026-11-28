# Skills: which one for which job

A skill is a saved, tested procedure for one kind of work. Using one means the agent follows a proven sequence instead of improvising. **Using the matching skill is required** (see `AGENTS.md`).

## How to use this table

1. Find the row that matches the work.
2. Invoke the skill (a session lists them; agents run them with the Skill tool).
3. Write the skill's name in your `LOG.md` entry. If none fit, write "no skill applied" and why.
4. Several rows can apply to one task. Use each at its own step.

## The table

| Kind of work | Required skill | Notes |
|---|---|---|
| Idea is vague or the request is unclear | `agent-skills:idea-refine`, `agent-skills:interview-me`, or `mattpocock-skills:grilling` | Run before planning. Asks the owner one plain question at a time. |
| New feature or new project: decide what to build | `agent-skills:spec-driven-development` | Produces the spec the plan is built from. |
| Break work into steps | `agent-skills:planning-and-task-breakdown` | Output goes to `docs/project/PLAN.md` and `TASKS.md`. |
| Build, step by step | `agent-skills:incremental-implementation` | Small slices, each working. |
| Screens, pages, layout, styling | `agent-skills:frontend-ui-engineering` | Plus `design-skills:*` or `frontend-design:frontend-design` when a design is needed. |
| Logic, forms, calculations, bug fixes | `agent-skills:test-driven-development` or `mattpocock-skills:tdd` | Prove it fails, fix it, prove it passes. |
| Something is broken | `agent-skills:debugging-and-error-recovery` or `mattpocock-skills:diagnosing-bugs` | Reproduce first. |
| Review before PR | `agent-skills:code-review-and-quality` or `/code-review` | Agents review their own work first. |
| Tidy changed code | `agent-skills:code-simplification` or `/simplify` | Only code touched in this change. |
| Forms, sign-in, data, secrets, anything Tier 2 | `agent-skills:security-and-hardening` and `/security-review` | Mandatory for every Tier 2 change. |
| Accessibility (screen readers, keyboard, contrast) | `agent-skills:accessibility-engineering` | Part of "done" for any UI change. |
| Speed and page-load | `agent-skills:performance-optimization` | |
| Search visibility (titles, descriptions, schema) | `searchfit-seo:seo-audit`, `searchfit-seo:on-page-seo`, or `claude-site-audit:site-audit` | If installed. |
| Branches, commits, PRs | `agent-skills:git-workflow-and-versioning` or `mattpocock-skills:pr` | |
| Recording decisions and documents | `agent-skills:documentation-and-adrs` | For `06-DECISIONS.md` and doc updates. |
| Large or long task, context getting full | `agent-skills:context-engineering` | |
| CI, automation, checks | `agent-skills:ci-cd-and-automation` | Tier 2. |
| Going live, launch, post-launch checks | `agent-skills:shipping-and-launch` | Uses `docs/project/READINESS.md`. |
| Removing or migrating something | `agent-skills:deprecation-and-migration` | Tier 2. |

If a skill name above is not installed in your session, find the closest equivalent in the session's skill list and say which one you used. If the list is empty, tell the owner. Do not install skills from the internet without their explicit go-ahead; installing one is like adding any other outside software.

## Keeping this table useful

When the owner repeats the same step-by-step instructions to an agent more than twice, propose turning that sequence into a skill and add a row here. That is the point of a skill.
