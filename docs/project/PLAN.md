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


---

# Plan

**Plan ID:** P-002
**Status:** Draft 2026-12-03, waiting for Travis's "design system approved" (Stage 0 for all four apps)
**Risk tier:** Tier 2: adds components and standards used by every app; touches no live app.

## Goal
One design system Travis has approved, that the Vendor and Catalog Hub, Client Hub, Website and Configurator all install by version tag. No app build task runs until it is approved.

## Done looks like
- [ ] A review artifact shows one real-looking screen per app (plus the app shell) in light, dark and phone, and Travis says "design system approved".
- [ ] Trial install builds in each app repo branch; Base44 setup clashes are written down.
- [ ] Gates green: axe 0, 390 px, contrast, raw-color lint, keyboard tests.
- [ ] ADR-004 saved; v2.0.0 tagged by Travis.

## Out of scope
Any app feature; restyling a live app; publishing a public 21st.dev library. Kanban, calendar and Gantt ship in v2.1.0 (T-017), only the Employee Portal needs them.

## Approach
Full spec: `SPEC-design-system-v2.md` (build with `/agent-skills:build auto` after approval). Start from v1.2, bring in the named inputs (21st.dev saved list, vibe-monday, monday-ui-style, funday.com, the configurator style, GHL recordings, board prototype), add what is missing, prove it on screens for all four apps, then tag.

## Tasks
T-004 to T-017 in `TASKS.md`. Checkpoint after T-014: Travis reviews the artifact; T-015 is his approval.

## Risks
| Risk | Impact | What we do about it |
|---|---|---|
| Base44's own Tailwind or font setup clashes | Med | Trial install on a branch in each repo (T-013) |
| Looks generic again | High | Anti-slop rules, design-review pass, Travis reviews real screens not tokens |
| Board look drifts from monday | Med | Vibe inside boards (D1), compare against the prototype |
| Scope grows | Med | Kanban, calendar and Gantt are v2.1.0 |

## Skills used
design-superpowers:ds-consumer, ds-manage, design-review; design-skills:design-systems; agent-skills:frontend-ui-engineering, accessibility-engineering, documentation-and-adrs, planning-and-task-breakdown; 21st:21st-ui.

## Questions for the owner
See the end of `SPEC-design-system-v2.md`. Defaults apply unless Travis answers.

---

# Plan

**Plan ID:** P-003
**Status:** Draft 2026-12-06, waiting for Travis's yes on `SPEC-library-catalog.md`
**Risk tier:** Tier 1 for docs, catalog files and scripts; Tier 2 only where it adds a CI check or touches tfrs-ai-os skills.

## Goal
Coding agents can find, pick and use the right library part on their own: every part indexed with fit facts, written picking rules, and ready-made packs and kits that are proven to work together.

## Done looks like
- [ ] `catalog.json` and `CATALOG.md` cover every part; `check:catalog` passes.
- [ ] `AGENT-GUIDE.md` and the `dsg-library-picker` skill exist; the 5-brief agent test passes.
- [ ] TFRS and neutral `theme.css`; the viewer switches systems.
- [ ] Five packs and two kits; `check:packs` passes; Packs tab in the viewer.

## Out of scope
Editing downloaded part code; grading parts; a public or paid registry; copying parts into live apps.

## Approach
Full spec: `SPEC-library-catalog.md`. Build order: taxonomy, catalog, agent guide and theme bridge, packs, kits.

## Tasks
T-023 to T-032 in `TASKS.md`.

## Risks
| Risk | Impact | What we do about it |
|---|---|---|
| Scripted categories are wrong for some parts | Med | Agent review of anything unplaced, 30-part hand spot-check |
| "Theme-ready" test misses parts that use CSS variables differently | Med | Spot-check; the fact is regenerated so the test can be improved later |
| Packs mix parts that clash (two motion libraries, two primitive libraries) | Med | Family rule enforced by check:packs |

## Skills used
agent-skills:spec-driven-development, planning-and-task-breakdown; tfrs-core:tfrs-component-intake, tfrs-design-system; design-how-component-docs, design-how-token-mapping.

## Questions for the owner
See the end of `SPEC-library-catalog.md`. Defaults apply unless Travis answers.


---

# Plan

**Plan ID:** P-004
**Status:** Approved by Travis 2026-12-07 (plan sent in the project thread; he answered: folder lives in the project repo, viewer is a private Claude artifact, picks are recorded by agents)
**Risk tier:** Tier 1: a template folder, one script, one small viewer page and docs. No new packages, nothing live.

## Goal
Every project keeps its own design folder (`design/`) with its own design systems and the parts it chose, and Travis can open a small page that shows exactly that.

## Done looks like
- [ ] `project-template/design/` exists with project.json, picks.json, a starter system and agent rules.
- [ ] `npm run project:new`, `project:check` and `project:viewer` work; check fails on an unknown part or an uncleared licence.
- [ ] The TFRS ops hub example builds into one page and is published as a private artifact.
- [ ] The full library viewer still builds.

## Out of scope
Copying the template into other repos (tfrs-ops-hub and the restaurant client repo are outside this session's access); a save button in the Railway browser (still waits on the A/B/C answer).

## Approach
Packs already describe "role, slot, pick, alternates", so `picks.json` uses the same shape. The viewer is a new small entry that loads only the chosen parts.

## Tasks
T-033 to T-036 in `TASKS.md`.

## Risks
| Risk | Impact | What we do about it |
|---|---|---|
| A project with heavy parts makes a big page (the ops hub example is 7.5 MB) | Med | Page is a single file; if an artifact will not open, view it on the Railway site instead |
| Remote pictures do not load inside an artifact | Low | Parts that need photos show blank images in the artifact; the Railway browser swaps in stock photos |

## Skills used
agent-skills:planning-and-task-breakdown, incremental-implementation; tfrs-core:tfrs-design-system.

## Questions for the owner
None open.
