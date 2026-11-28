# Plan

**Plan ID:** P-001
**Status:** Draft, waiting for the owner's "approved" on the import PR (Tier 2)
**Risk tier:** Tier 2: adds dependencies (React, Tailwind, Radix, recharts and others) and a build config, inside a new `design-system/` folder. Nothing here touches a live app.

## Goal
Give every TFRS Base44 app (Fleet Database, CPQ, job tracker, configurator, tx1rs.com) one shared, tested set of colors, type and screen parts, kept in this repo with a version number.

## Done looks like
- [ ] `design-system/` is in `main` and a clean install builds with no errors.
- [ ] Contrast check (58 pairs), raw-color check and the browser tests (accessibility plus 26 behavior tests) pass.
- [ ] Release `v1.2.0` is tagged.
- [ ] The Fleet Database has one real screen using the system (separate plan, needs the owner's approval).

## Out of scope
- Restyling any live app (a separate plan per app).
- Kanban, Gantt, sign-in screen, CPQ line-item editor (not built yet).
- Publishing anything on 21st.dev.

## Approach
The system started as a scratch project and lives in the TFRS project folder. This plan moves it here unchanged, so history and versions start now. Apps copy files from `design-system/src/components` (steps in `design-system/DESIGN-COMPONENTS.md`). It is not published as a package yet.

## Tasks
1. T-001 Import v1.2 into `design-system/`
2. T-002 Tag release v1.2.0
3. T-003 Install on a Fleet Database branch and rebuild one screen

Checkpoint after T-002: owner looks at the showcase and says go for T-003.

## Risks
| Risk | Impact | What we do about it |
|---|---|---|
| Base44's own Tailwind or font setup clashes with the system | Med | T-003 finds it on a branch before any live change |
| Two copies drift (project folder and repo) | Med | Repo is the source from now on; project folder copy is marked read-only in `design-system/DESIGN.md` |

## Skills used
agent-skills:planning-and-task-breakdown, agent-skills:documentation-and-adrs (no skill applied to the code itself: it was built and verified earlier in the project thread)

## Questions for the owner
- [ ] Approve the import PR (Option A, recommended) or ask for changes (Option B).
