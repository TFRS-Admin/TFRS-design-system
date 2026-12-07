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







## 2026-12-07 — Project viewer moved to tfrs-ai-os
**By:** claude session   **Tasks:** T-033 to T-037   **PR:** #39   **Tier:** 1
**Skills used:** agent-skills:spec-driven-development
**What happened (plain English):** Travis wants the project viewer (now "DSG Dev Hub", with a calm project tracker) to live in the AI OS repo so every project can use it. Removed the template, build script and viewer screens from this PR. Kept the two enabling changes: the shared card file and the browser shims, so the Hub can borrow the library from here.
**Verification:** Hub built from the tfrs-ai-os repo against this checkout; its smoke test passes (see tfrs-ai-os PR #14). Library checks not re-run after removal.
**Rollback target:** not applicable
**Decisions:** none
**Follow-ups / needs owner:** Merge this PR before the Hub can pin a design-system commit.
**Session notes:** none

## 2026-12-07 — Project viewer v2 (T-037)
**By:** claude project thread   **Tasks:** T-037   **PR:** #39 (same branch)   **Tier:** 1
**Skills used:** agent-skills:incremental-implementation; web-artifacts-builder guidance (design rules only; kept the repo's own Vite build because it already handles the 3,650 parts); tfrs-core:tfrs-design-system
**What happened (plain English):** Travis asked for three changes. Chosen parts is now a click-through gallery (one part at a time, arrows or keys, backdrop and device-width switches) plus a full-page view that stacks parts into a page at desktop, tablet or phone width and lets you swap in the alternates. All parts is a wireframe-style board with every part live and moving, grouped by what it does, with sizes marked. The Design system view now covers logo and wordmark (placeholder lockups until real files are added), color tokens with contrast, typography, space, radius, elevation, icons, motion, imagery and voice. The viewer's own tabs and title use library parts (Motion Primitives animated tabs and text effect).
**Verification:** Built the ops hub example and opened it in headless Chromium: all four views rendered, arrow keys stepped through parts, zero page errors. Fixed a motion-curve bug found in that run. Screenshots reviewed for gallery, pages, board (paper and dark) and the color, type and motion sections. NOT checked: the artifact inside claude.ai; phone-width pages; the logo shown is a placeholder drawn from the TFRS type and red, not a real logo file; "Ui Command" renders empty on the board (a library part issue).
**Rollback target:** not applicable
**Decisions:** none
**Follow-ups / needs owner:** Send or point me to the real TFRS logo files so they replace the placeholder.
**Session notes:** none

## 2026-12-07 — Project design folder template and viewer (T-033 to T-035)
**By:** claude project thread   **Tasks:** T-033, T-034, T-035   **PR:** this branch   **Tier:** 1
**Skills used:** agent-skills:incremental-implementation, planning-and-task-breakdown; tfrs-core:tfrs-design-system
**What happened (plain English):** Travis asked to turn the big component library page into a template for projects. Each project now gets a `design/` folder (made from `project-template/design`) that holds its own design systems and the parts it picked, grouped by where they are used, with similar parts kept as "Also kept". A script checks the folder (every part exists and is licensed for client work) and builds one small page showing only those parts. The TFRS ops hub example is built from the existing ops dashboard pack and published as a private artifact. The cards used by the big viewer moved into their own file so both pages share them.
**Verification:** Ran `project:check` on the example (14 slots, 26 parts, 2 systems, OK); built the page and opened it in headless Chromium: 26 parts rendered, 13 "Also kept" labels, colors switch worked. Re-ran the full viewer build, check:packs, check:library and check:catalog after moving the shared cards: all passed. NOT checked: opening the published artifact inside claude.ai; the page loads 5 remote pictures that the artifact blocks (those images show blank); a check with an unknown part id correctly failed; the uncleared-licence path was not run.
**Rollback target:** not applicable
**Decisions:** Folder lives in each project's own repo; viewer is a private artifact (Travis, 2026-12-07).
**Follow-ups / needs owner:** Open the pilot artifact and say what to change. T-036: copy the folder into tfrs-ops-hub and the restaurant client repo (not in this session's access).
**Session notes:** none

## 2026-12-06 — Packs, kits and the Packs tab (T-030 to T-032)
**By:** claude session   **Tasks:** T-030, T-031, T-032   **PR:** this branch   **Tier:** 1 (catalog data, viewer, docs; the workflow edit only adds the pack rebuild to the step Travis approved in #29)
**Skills used:** agent-skills:incremental-implementation, tfrs-core:tfrs-design-system
**What happened (plain English):** Five packs of parts that work together (one pick and alternates per slot, one family rule each: color system, Base44 fit, headless library) and two kits (TFRS ops hub, restaurant client) that tie a design system, packs, templates and steps to one app. npm run packs checks them against the catalog and writes a readable summary per pack and kit. The viewer has a Packs tab. The auto-update workflow now also refreshes pack and kit summaries. Fixed the catalog missing imports written over several lines (motion parts were showing no packages); Base44 ratings now: ready 666, swap 379, packages 325, adapt 376, convert 1,479.
**Verification:** check:packs passes on the real packs and failed as expected on a pack naming a part that does not exist; the first run also caught 6 real rule breaks (fixed). check:catalog and check:library pass. Viewer build and Packs tab: see the next entry or PR.
**Rollback target:** not applicable
**Decisions:** Packs list "import swaps" (motion to framer-motion) separately from packages to install.
**Follow-ups / needs owner:** gaps logged in ds-gap-list.md (food menu, map, shadcn stat card). check-library.mjs has the same one-line import pattern; it may miss packages imported over several lines.
**Session notes:** none

---

## 2026-12-06 — Color switch: theme files and viewer switch (T-029)
**By:** claude session   **Tasks:** T-029   **PR:** this branch   **Tier:** 1 (viewer and docs)
**Skills used:** design-how-token-mapping, tfrs-core:tfrs-design-system
**What happened (plain English):** Each design system now has a theme.css with the shared color names (systems/tfrs from the approved tokens, systems/neutral from shadcn's default for client work). An app pastes it into its index.css. The private viewer has a Colors switch that re-colors every theme-ready part (and the viewer itself) in the chosen system, in light and dark.
**Verification:** Built the multi-file viewer (2 min 44 s) and drove it with Playwright: switch found, --primary goes from TFRS navy (213.6 42.4% 11.6%) to neutral (0 0% 9%), 0 page errors; screenshots of Pricing 04 in both systems looked right. NOT checked: every part; daisyUI and HTML parts use their own frames and themes, so the switch does not change them.
**Rollback target:** not applicable
**Decisions:** theme.css files are plain :root/.dark (app-ready); the viewer scopes them itself.
**Follow-ups / needs owner:** republish the viewer artifact after the packs land (one republish).
**Session notes:** none

---

## 2026-12-06 — Catalog check in CI (T-026)
**By:** claude session   **Tasks:** T-026   **PR:** this branch   **Tier:** 2 (CI change)
**Skills used:** agent-skills:ci-cd-and-automation
**What happened (plain English):** Travis turned down a blocking check (and leaving it manual), and approved an automatic update instead: a new workflow (update-catalog.yml) rebuilds the catalog on every PR that touches the library and saves it to that PR. It never blocks; parts it cannot place show under "Not yet placed" for an agent to sort. `--check` no longer fails on unplaced parts.
**Verification:** Ran the same command locally on main: passes; with a test part that has no category it fails with a plain message (logged under T-024).
**Rollback target:** not applicable
**Decisions:** none
**Follow-ups / needs owner:** none (Travis approved the auto-update on the decision card, 2026-12-06 10:23 CT).
**Session notes:** Library import PRs from other threads must run npm run catalog once this merges.

---

## 2026-12-06 — Agent picking guide and part finder (T-027)
**By:** claude session   **Tasks:** T-027   **PR:** #28   **Tier:** 1
**Skills used:** agent-skills:documentation-and-adrs, agent-skills:context-engineering
**What happened (plain English):** Wrote design-system/library/AGENT-GUIDE.md (find, choose, copy in, packages, gaps, keep the catalog right) and `npm run find` (filters the catalog by slot, app, colors, motion, text; best fit first). A fresh agent with only the guide picked a part and an alternate for 5 briefs (restaurant hero, ops data table, agency pricing, AI chat input, TFRS stat cards); all picks were licence-cleared and rated ready for Base44.
**Verification:** Test agent run once; it reported 7 gaps, all fixed: --limit and a "more" line, --long shows notes, fixed colors and folder, prompt-kit parts now land in chat (kit name was stripped from part names), marketing stats sections from section kits moved out of the dashboard stat slot, "cn" no longer counted as a package, tie-break and stand-ins explained. check:catalog passes after the rebuild. NOT checked: a second test run after the fixes.
**Rollback target:** not applicable
**Decisions:** none
**Follow-ups / needs owner:** none
**Session notes:** none

---

## 2026-12-06 — Library catalog built (T-023 to T-025, T-026 script)
**By:** claude session   **Tasks:** T-023, T-024, T-025, T-026   **PR:** this branch   **Tier:** 1
**Skills used:** agent-skills:incremental-implementation, tfrs-core:tfrs-component-intake
**What happened (plain English):** Every part in the library now has a category, a slot and fit facts in one generated catalog (design-system/library/catalog/: catalog.json plus one table per category). Categories and slots live in library/taxonomy.json; TAXONOMY.md is generated from it. Each part also gets a Base44 rating (ready, one-line swap, needs packages, needs adapting, plain HTML to convert) from library/targets/base44.json, built from Base44's own list of installed packages. No part code was changed; 123 meta.json files gained a "catalog" block where the name did not say what the part is.
**Verification:** npm run catalog (3,225 parts, 0 unplaced); npm run check:catalog passes, and fails as expected with a test part that has no category (also reports stale files); npm run check:library passes. Hand spot-check of 20 parts' fit facts against their code: color names and fixed colors right in all 20 after one fix (daisyUI parts follow the daisyUI theme even without color classes). NOT checked: Base44 ratings inside a real Base44 app; CI does not run check:catalog yet (separate Tier 2 PR).
**Rollback target:** not applicable
**Decisions:** Catalog files live in library/catalog/ (one file per category so agents read only what they need), not a single CATALOG.md.
**Follow-ups / needs owner:** approve the small CI PR that adds the catalog check.
**Session notes:** Another thread imports kits in parallel; new parts need npm run catalog before merge.

---

## 2026-12-06 — Spec for the library catalog, picking guide, packs and kits (P-003)
**By:** claude session   **Tasks:** T-023 to T-032 (planned)   **PR:** draft, this branch   **Tier:** 1 (docs only)
**Skills used:** agent-skills:spec-driven-development (Phase 0 capability map, then the spec), planning-and-task-breakdown
**What happened (plain English):** Travis asked for the library to be indexed and catalogued so coding agents know how to pick and use parts, plus packs and kits of parts that fit together. Wrote SPEC-library-catalog.md (taxonomy, catalog, agent guide, theme bridge, packs, kits; registry later), plan P-003 and tasks T-023 to T-032. No code yet.
**Verification:** Profiled the library first: 1,557 parts, 52 sources; 849 use the shared shadcn color names (theme-ready), 522 import a motion library; most common tags are source names, not part types. NOT checked: anything built, since nothing is built yet.
**Rollback target:** not applicable
**Decisions:** none until Travis answers the spec's open questions
**Follow-ups / needs owner:** Travis's yes on the spec and plan
**Session notes:** none

---

## 2026-12-03 — Board, quote lines, sign-in and configurator kit (T-008, T-009)
**By:** claude session   **Tasks:** T-008, T-009   **PR:** #4   **Tier:** 2 (shared design system)
**Skills used:** tfrs-core:tfrs-design-workflow, tfrs-core:tfrs-component-intake, agent-skills:frontend-ui-engineering
**What happened (plain English):** Built the board (colored vendor groups, click to edit, status menus, totals), the quote line editor and summary (prices come from the catalog and freeze; unpriced parts say "Priced by sales"), sign-in, code check and password reset screens, and the configurator kit (steel stage viewer, option cards, compact rows, chip dialog, flash-pattern preview with animation off). Added three stage color tokens. New showcase view "Boards, quotes, sign-in".
**Verification:** verify-kit.mjs behavior and accessibility checks pass (light, dark, 390 px); full verify, shell checks (34), token lint (0) and contrast (60 of 60) pass. NOT checked: windowing at 7,200 rows (app-side), use inside a real app.
**Rollback target:** not applicable
**Decisions:** Board group colors use the chart tokens; stage stays light steel in both modes.
**Follow-ups / needs owner:** none yet
**Session notes:** Board group rows needed cell wrappers to pass the table accessibility rule.

---

## 2026-12-03 — Sidebar: Pinned and Recent on top, menu structure rules
**By:** claude session   **Tasks:** T-010   **PR:** #4   **Tier:** 2 (shared design system)
**Skills used:** tfrs-core:tfrs-design-workflow
**What happened (plain English):** Travis asked for Pinned and Recent at the top of the menu, with those items still in the normal menu below, and for logical, intuitive menus. The top block is now two lists: Pinned (his own shortcuts) and Recent (last 4 pages). Every item also stays in its section. Rewrote the showcase menus for the Vendor and Catalog Hub, Client Hub and client portal, and wrote `design-system/MENUS.md` (rules: one job per section, max 7 sections and 3 levels, same words everywhere, admin-only hidden, badges only for waiting work).
**Verification:** verify-shell.mjs 34 checks pass; full verify, token lint (0) pass. NOT checked: Travis's reaction to the menu names.
**Rollback target:** not applicable
**Decisions:** Pinned up to 6, Recent 4. Menu names follow the module specs.
**Follow-ups / needs owner:** Review the menu lists in MENUS.md; rename anything that is not how you say it.
**Session notes:** none

---

## 2026-12-03 — Sidebar rebuilt to match Travis's GHL recording (T-010 revised)
**By:** claude session   **Tasks:** T-010   **PR:** #4   **Tier:** 2 (shared design system)
**Skills used:** tfrs-core:tfrs-design-workflow, agent-skills:frontend-ui-engineering
**What happened (plain English):** Travis sent a screen recording of the exact sidebar he wants and said "editable and all". Replaced my first sidebar with that layout: far-left workspace rail, main menu (Launchpad, Quick actions, Recents with pins, sections, Settings), a section panel that opens beside it, breadcrumb crumbs that are menus with fly-outs, and collapse to icons. Editable per person: pin, rename, hide, reorder. Added submenu parts to the dropdown menu component.
**Verification:** verify-shell.mjs 30 checks pass (panel, in-place submenu, pin and unpin, breadcrumb follows page and fly-outs, Escape, collapse, workspace switch, rename and hide, Ctrl K, accessibility scan in every state, phone drawer); full verify, token lint (0) and contrast pass. NOT checked: inside a real app; reviewer agents.
**Rollback target:** not applicable
**Decisions:** Menu follows the light page tokens (as in the recording) instead of navy; menus are non-modal so the page scan stays clean. Arrow-key walking of the menu was dropped in favor of normal Tab order.
**Follow-ups / needs owner:** Compare screenshots with the recording.
**Session notes:** Panel was hidden behind the top bar until the sidebar got its own layer.

---

## 2026-12-03 — T-010 nested sidebar (App shell v2) built and verified
**By:** claude session   **Tasks:** T-004, T-010 (T-005 started)   **PR:** #4   **Tier:** 2 (shared design system, new dependencies none)
**Skills used:** tfrs-core:tfrs-design-workflow, tfrs-core:tfrs-component-intake, agent-skills:frontend-ui-engineering
**What happened (plain English):** Built the classic nested sidebar Travis asked for: several menu groups, submenus that open and close at the bottom level, collapse to icons (submenus become a pop-out), a far-left workspace switcher, a "customize menu" dialog, Ctrl K search and a phone drawer. Added Sidebar and Portal views to the showcase. Fixed two older problems found on the way: date-range contrast and the token check skipping subfolders.
**Verification:** verify.mjs: all checks pass. lint-tokens: 0 raw colors. verify-shell.mjs: 18 of 18 (inline submenu, role filter, keyboard, collapsed pop-out, workspace switch, customize, search, axe in every state, phone drawer). NOT checked: use inside a real app (T-013); reviewer agents not run yet.
**Rollback target:** not applicable
**Decisions:** Up to 3 menu levels; roles filter the menu; per-person hide and reorder.
**Follow-ups / needs owner:** Look at the shell screenshots.
**Session notes:** Horizontal overflow on phone came from two new header buttons; fixed with a scrolling nav.

---

## 2026-12-03 — Design system V2 spec and plan (Stage 0 for all four apps)
**By:** claude session   **Tasks:** T-004 to T-017 (added, none started)   **PR:** this PR   **Tier:** 2 (process docs)
**Skills used:** agent-skills:spec-driven-development, agent-skills:planning-and-task-breakdown
**What happened (plain English):** The owner said no design system has been touched yet. Added `SPEC-design-system-v2.md` and plan P-002: build one approved design system first, then every app installs it. Nothing was built or changed in any app.
**Verification:** Docs only. Read the existing STATUS, TASKS and PLAN first. Not checked: any component or screen (nothing built).
**Rollback target:** not applicable
**Decisions:** defaults D1 to D5 proposed in the spec, not yet approved
**Follow-ups / needs owner:** say "design system approved" after reviewing the screens (T-015); confirm T-003 can be replaced by T-013
**Session notes:** none

## 2026-11-28 — Release v1.2.0 verified
**By:** claude session   **Tasks:** T-002, T-003   **PR:** this PR   **Tier:** 1 (tracking files only)
**Skills used:** none applied: bookkeeping only
**What happened (plain English):** The owner created release v1.2.0 on GitHub. Checked it exists, published, targeting main. T-002 is done. T-003 (install on a Fleet Database branch) is on hold until the owner approves the design-system spec.
**Verification:** Fetched the release from GitHub: tag v1.2.0, published 2026-11-28, not a draft. `scripts/check-tracking.sh` passes. NOT verified: nothing else changed.
**Rollback target:** not applicable
**Decisions:** none
**Follow-ups / needs owner:** Approve the design-system spec.
**Session notes:** none

---

## 2026-11-28 — Import merged, tag blocked
**By:** claude session   **Tasks:** T-001, T-002   **PR:** this PR   **Tier:** 1 (tracking files only)
**Skills used:** none applied: bookkeeping only
**What happened (plain English):** The owner approved PR #1 in conversation ("merge when green") and both checks were green, so it was merged (squash, commit 9f1b8e8). Tried to tag v1.2.0: tag push and release creation both returned 403 from this session, so T-002 is blocked on the owner.
**Verification:** Checked PR #1 was mergeable with Project Tracking and validate passing before merging. Confirmed no tag exists on the remote. NOT verified: nothing else changed.
**Rollback target:** not applicable
**Decisions:** none
**Follow-ups / needs owner:** Create release v1.2.0 on GitHub (steps in STATUS.md).
**Session notes:** none

---

## 2026-11-28 — Import design system v1.2
**By:** claude session   **Tasks:** T-001   **PR:** this PR   **Tier:** 2 (new dependencies; waiting for owner approval)
**Skills used:** agent-skills:planning-and-task-breakdown (plan and tasks); no skill applied to the code, which was built and tested earlier in the project thread
**What happened (plain English):** Moved the TFRS design system into `design-system/` so it has a home, history and versions. Added plan P-001 and three tasks, and a note in the design doc pointing to it.
**Verification:** In a fresh install here: `npm ci`, token build (58/58 contrast pairs pass, lowest 3.60), raw-color check (0), and `vite build` (succeeded). Earlier, in the scratch copy: accessibility scan (0 violations across 12 screens, light and dark, desktop and phone) and 26 behavior tests all passed. NOT re-run here: the browser tests (they need a running preview). NOT checked: use inside a real Base44 app.
**Rollback target:** not applicable
**Decisions:** D-001 in 06-DECISIONS.md
**Follow-ups / needs owner:** Approve the PR; then T-002 tags v1.2.0.
**Session notes:** The repo template is app-oriented; this repo holds a shared library, so the system sits in one folder and the template docs are left as they are.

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

## 2026-12-03 Page templates, standards, ADR, trial installs
- Added page templates (ListPage, RecordPage, BoardPage), STANDARDS.md (render standard, flash-pattern catalog shape, perf budget), ADR D-002 (one internal app), scripts/install-into-app.sh.
- Trial install on local branch `agent/ds-v2-trial` in tfrs-ops-hub, tfrs-vehicle-configurator-1, tx1rs-website-new: `vite build` passes in all three. Not pushed, not merged. Not checked: how existing app screens look after the swap (no visual check yet).
- T-014: all gates re-run and green (contrast 60/60, lint 0, verify, verify-shell, verify-kit). Review page published privately: https://claude.ai/artifact/UddqsCQyWnqjMutunpaWB1. Now waiting for Travis (T-015).

## 2026-12-03 Premium redo after "does not look like the workflow I built" (Travis)
- Cause: earlier ports stripped the premium traits and the system's own rules forced a flat, uppercase, bordered look; Hub screens still ran on the old navy shell.
- Foundation: radius 0.625rem, `shadow-card` and `shadow-raised`, white raised cards, soft pill badges, sentence-case labels, softer inputs/menus/dialogs, no uppercase eyebrows. `StatCardGroup` (figures with sparklines in one raised card) replaces tiles.
- One sidebar: Hub screens, the portal and the configurator all use `shell/app-shell.jsx`. Old `tfrs/app-shell.jsx` is no longer used by the showcase. Portal and configurator share `FamilyShell` (same nav and brand layer; configurator opens collapsed to icons).
- Decision (Travis): quotes are created and sent from QuickBooks, not from our apps. Quote editor ends in `QuickBooksHandoff` (Create estimate in QuickBooks, then review and send there). Configurator CTA is now "Send this build to sales". No app-sent quote email.
- Gates re-run green: contrast 60/60, 0 raw colors, verify, verify-shell, verify-kit (plus 2 new QuickBooks handoff checks). T-014 re-opened by this redo; T-015 still waits for Travis and has not been asked for.

## 2026-12-03 Configurator gets its own identity (not a copy of FountFleet)
- Travis: do not rebuild the configurator, only update styling and the design system. Reverted to the existing layout (stage, tabs right, total bar) and added top tabs for the 3 verticals (Law enforcement, Fire and EMS, Municipal and commercial; to confirm).

## 2026-12-03 Quote wording and automatic hardware lines (Travis)
- Customer-facing action is "Get an instant quote" (was "Create estimate in QuickBooks" / "Send build to sales"). `InstantQuote` replaces `QuickBooksHandoff` (old name kept as an alias). QuickBooks stays behind the scenes; no app-sent quote email and no QuickBooks wording on customer screens.
- Hardware and mounting brackets are added to the quote automatically: `QuoteSummary` takes `autoLines`, shown as "Included hardware and mounting (added automatically)" and counted in the total. They are not options in the configurator; the configurator build breakdown lists them as "(included)". Real part numbers and quantities come from the Hub per vehicle and option (to specify).
- verify-kit has checks for both. All gates green.

## 2026-12-04 Sidebar menu fix (Travis: "looks and acts nothing like" his recording)
- Cited 10 differences against the recording (posted in the project thread). Fixed: one Recents list, flat dense rows, outlined Launchpad, no dividers, round rail logos, hover-only arrows, Alt+N hints, three-level demo menus, cascading breadcrumb menus with the third crumb.
- Gates green: contrast 60/60, 0 raw colors, verify, verify-shell (new checks for three levels and the single Recents list), verify-kit. Side-by-side proof in the project files (design-system/menu-fix/).
- Release needed: v2.0.1 (styling and behavior of the shell only). Travis creates it in GitHub. Hub trial branch ds-v2-trial must re-run install-into-app.sh at v2.0.1.

## 2026-12-04 Dark sidebar option (Travis: "I don't want to change color scheme")
- Added `sidebarTone="dark"` to the shell (navy sidebar tokens, sidebar only; default light). Hub uses it on its trial branch. verify-shell has a new axe check for it (green).

## 2026-12-04 Rail tiles and automatic releases (Travis)
- Rail workspace icons: light gray rounded squares with blue letters (`.ws-tile`, tokens only).
- Travis does not want to create releases by hand. Added `.github/workflows/release.yml`: a merge that changes the version in design-system/package.json creates the tag and release with the CHANGELOG notes. Tier 2 (CI change): needs his approval on PR #5. Version set to 2.0.1.

## 2026-12-04 Needs attention box, vendor alerts menu, component batch 1
- Replaced Launchpad with a role-aware Needs attention queue and per-workspace quick actions; Hub menu is Option A (by object) with a Vendor alerts group aligned to SPEC-hub-vendor-catalog. Stock-level queue removed at Travis's request.
- Sourced batch 1 from 21st.dev (NotificationInbox, ActivityTimeline, TagInput, TreeBrowser), rebuilt clean on our parts, four states each. Picks list: COMPONENT-SOURCING-BATCH-1.md in project files; private 21st list "TFRS Component Picks (to review)".
- Gates green: contrast 60/60, 0 raw colors, verify (axe, 390 px, keyboard), verify-shell.

## 2026-12-04 Vendor profile redesign (Travis: "feels sloppily put together")
- Designed the vendor profile in the showcase (`Vendor profile` view): header with status and Verified, one facts strip (markup admin-only), tabs Overview, Catalog, Price files, Contacts (admin), Alerts, Activity. Overview leads with Needs attention, then Terms and pricing, with contact, portals and notes beside it.
- Gates green: contrast 60/60, 0 raw colors, verify (axe, 390 px, keyboard), verify-shell. Hub page not changed yet; waiting on Travis's approval of the layout.
- Reworked the vendor profile around the supplier we deal with (Travis: Whelen comes through GT Distributors, call for every price). Profile is GT Distributors with "How to order", "Waiting on GT", who to call, a Price requests log and Whelen under Brands and parts. Gates green.
- Vendor profile rebuilt from the "TFRS Vendor Profiles (from Gmail)" Drive sheet (Travis): sections follow its columns (how we order, contacts, terms to confirm, lead time, open items, payment-change warning, gaps, recent activity). Price data (discounts, dealer pricing, amounts) is admin-only; the preview has Vendor and Viewing-as switches (GT Distributors, MS Distribution, Metra). Contacts shown as placeholders. Gates green.
- Fixed a real bug found by adding lint to the apps: CompactCheckRow in configurator-kit called a React hook conditionally. Now always called. Copied into the three apps.

## 2026-12-06 Prepare repo for a 21st.dev template listing (Travis)
- Checked 21st.dev docs: a template is a listing (name, live demo URL, cover image, description, tags), saved as a draft for moderation. No config file is needed in the repo.
- Added `template-21st/` (listing text, step list, five 2880x1800 preview images) and `.github/workflows/pages.yml` (publishes the showcase to GitHub Pages). Configurator image path now uses the build base so it works under the Pages sub-path.
- Verified: `vite build` of the showcase passes with the Pages base; served locally and captured all five screenshots with no page errors. Not verified: the Pages deploy itself (needs Travis to turn Pages on), the full verify scripts (not re-run, only one image path changed).
- Nothing submitted to 21st.dev. Tier 2 (CI change), needs Travis's approval.
- Follow-up (Travis): replaced company name, phone, emails, contract number and user name in the showcase with generic demo data and retook the five previews.

## 2026-12-06 Component library view in the showcase (Travis: "I want to build a component library and I need to be able to see the components")
**By:** claude session   **Tasks:** T-020   **PR:** this PR   **Tier:** 1 (showcase page only, no CI or dependency change)
**Skills used:** agent-skills:incremental-implementation, 21st:21st-ui (research on what a 21st.dev library needs)
**What happened (plain English):** Added a "Component library" page to the showcase: 64 entries across 6 groups, each with its name, where it is imported from, one plain line, and the live component you can click. Search box, group tabs, light and dark. The earlier idea of publishing to 21st.dev as a team library is parked (needs a paid team plan and an API key); Travis wants to see the parts first.
**Verification:** `vite build` of the showcase passes. Opened the page in a browser with no console errors; looked at screenshots of the quote editor, board, approval queue, sign-in cards and choice cards in light and dark. Not checked: the full verify scripts (axe, 390 px, keyboard) were not re-run on the new page; the 21st.dev publishing was not attempted.
**Decisions:** None needed. 21st.dev library kept as an option for later.

## 2026-12-06 Private viewer for saved components and design systems (Travis)
**By:** claude session   **Tasks:** T-021   **PR:** #7   **Tier:** 1 (new folders and a build config; no dependency, CI or live-app change)
**Skills used:** agent-skills:incremental-implementation
**What happened (plain English):** Travis will save high-end components from paid libraries here and wants to look at them, across several design systems. Added `design-system/library/<source>/<name>/` (drop-in folders with a preview file and a meta file that must state the license) and `design-system/systems/<name>/system.json`. A new private viewer build (`npm run viewer`) shows three tabs: TFRS parts, Saved library, Design systems. A check script (`npm run check:library`) reports in plain words what is missing, such as a package a downloaded component needs. The public GitHub Pages showcase does not include `library/` (verified: 0 matches in its build), so paid code cannot leak there.
**Verification:** Built the viewer and the public showcase; opened the viewer in a browser with no console errors; looked at the Saved library and Design systems tabs; check script passes on the example entry; token lint 0. Not checked: a real paid component (none saved yet), phone size and axe on the new tabs.
**Follow-ups / needs owner:** Installing any package a paid component needs is a dependency change (Tier 2) and needs Travis's OK. Keep the repo private. Republish the viewer artifact after saving new components.

## 2026-12-06 First downloaded components in the saved library (Travis: "a library should have more than one of things")
**By:** claude session   **Tasks:** T-021   **PR:** #7   **Tier:** 1 (library folder, viewer, a names-only addition to the Tailwind config)
**What happened (plain English):** Travis wants variety (several tables, several sidebars), so duplicates of parts we already have are welcome. Downloaded three 21st.dev components with the connector into `design-system/library/`: File Dropzone, Stat Card group, Marquee Logo Scroller. Added `library-compat.cjs`: extra color and shadow names so parts from other libraries render in TFRS colors in the viewer (adds names only; no TFRS color changes). Fixed the check script so it no longer mistakes code for package names.
**Verification:** Built viewer; opened in a browser, no console errors; uploaded a real file and a blocked file type into the dropzone and saw progress and the reject message; stat cards render. Not checked: the marquee logos (the test browser could not load 21st's image links), dark mode on the new parts, the other ~45 bookmarks (not imported yet), and none of these three needed new packages.
**Follow-ups:** Parts that need new packages (framer-motion, base-ui, tabler icons, gsap) need Travis's OK before install (Tier 2). Parts using other libraries' own token names need a small mapping each.

## 2026-12-06 Second round of downloaded components (Travis: "continue", one at a time, no helpers)
**By:** claude session   **Tasks:** T-021   **PR:** #7   **Tier:** 1 (library folder only)
**What happened (plain English):** Downloaded three more 21st.dev components by hand with the connector: Dashboard with Collapsible Sidebar, Hover Reveal Cards, Notched Project Card. All need only lucide-react, which is already installed. In the dashboard I replaced random prices with fixed ones and merged repeated tiles into one helper; behavior is the same.
**Verification:** `npm run check:library` passes (7 parts); viewer built and opened in a browser; dashboard and sidebar render; card photos did not load in the test browser (21st's image links are blocked there), so photo look is unchecked. Not checked: dark mode, phone size.
**Follow-ups:** About 40 bookmarks remain; those needing new packages wait on Travis's OK.

## 2026-12-06 Installed animation and icon packages (Travis: "I already gave you my okay")
**By:** claude session   **Tasks:** T-021   **PR:** #7   **Tier:** 2 (dependency change; Travis approved in chat)
**What happened (plain English):** Added framer-motion, @tabler/icons-react, @remixicon/react and gsap so saved components that use them can render in the viewer. The public showcase only bundles what it imports, so its size does not change. Still not installed: base-ui, react-aria, next.
**Verification:** `npm run check:library` passes. Not yet re-built the public showcase after the install.

## 2026-12-06 Third round of downloaded components
**By:** claude session   **Tasks:** T-021   **PR:** #7   **Tier:** 1 (library folder only)
**What happened (plain English):** Downloaded Coverflow Carousel (drag-able 3D photo rack) and Filesystem Item (folder tree, plain and animated, uses the newly installed framer-motion). Reading Morph Card is long and measurement-heavy, so it is queued for its own pass.
**Verification:** `npm run check:library` passes (9 parts); viewer builds. Not looked at in a browser this round; not checked: photo loading, dark mode.

## 2026-12-06 Fourth round of downloaded components
**By:** claude session   **Tasks:** T-021   **PR:** #7   **Tier:** 1 (library folder, names-only additions to the compat file)
**What happened (plain English):** Added Badge, Input, Empty State, Tags Input, Combobox and Dock (15 saved parts). Extended the compat names (ink, panel, border-input, spacing names) so parts from other kits render in TFRS colors.
**Verification:** `npm run check:library` passes; viewer builds. Not looked at in a browser this round.

## 2026-12-06 Viewer overhaul and fifth round of components (Travis: use web-artifacts-builder to overhaul the library)
**By:** claude session   **Tasks:** T-021   **PR:** #7   **Tier:** 1 (viewer page and library folder only)
**Skills used:** anthropic-skills:web-artifacts-builder (single-file artifact approach; the repo already had the same stack, so its init script was not needed)
**What happened (plain English):** Saved library tab redone: filter chips by kind with counts, Gallery or Stacked layout, per-card Light/Gray/Dark backdrop, Copy path, and a Full screen view (Esc closes). Wide parts (dashboards, rows, carousels) take the full width via `"wide": true` in meta.json. Also added Tree View, Logo Cloud Marquee and Toast (18 saved parts) and fixed a bad svg height in the dashboard.
**Verification:** viewer and public showcase both build; `npm run check:library` passes; opened in a browser: no page errors, filter, layout and full-screen buttons work. Not checked: dark backdrop on every part, phone width, axe on the new controls.

## 2026-12-06 Sixth round of downloaded components
**By:** claude session   **Tasks:** T-021   **PR:** #7   **Tier:** 1 (library folder only)
**What happened (plain English):** Added Feature Grid Spotlight Cards, Activity Timeline and Data Table (21 saved parts). Skipped for now: Dashboard Shell (its download is missing a helper file it imports, so it cannot run), and the ones built on base-ui or react-aria (Sidebar, Form, Complex Data Table, Modal), which need a rewrite. Still to import by hand: Filter Token Bar, Spin Ring Stats, Reading Morph Card, Scroll Stacking Cards, Card Deal, Arc Gallery, Choice Cards, Stepper, Booking Split, Notification Popover, Approval Queue, File Viewer.
**Verification:** `npm run check:library` passes (21 parts); viewer and public showcase build; opened in a browser, no page errors. Not checked: dark backdrop on each part, phone width.

## 2026-12-06 — Library round 7: Filter Token Bar, Spin Ring Stats
- Added `21st-laziekiki/filter-token-bar` and `21st-systra-tools/spin-ring-stats` (framer-motion and lucide only). 23 saved parts.
- Checked: `check:library` passes, viewer builds, no page errors in a headless browser. Photos and web fonts could not load in the sandbox. Dark mode and phone widths not checked.

## 2026-12-06 — Library round 8: Booking Split, Notification Popover
- Added `21st-olewandowski1/booking-split` and `21st-ruixen.ui/notification-inbox-popover`, both rewritten onto the repo's own Field, Select, RadioGroup, Popover, Tabs, Badge and Button. 25 saved parts.
- Checked: `check:library` passes, viewer builds, opened the notification popup in a headless browser with no page errors. Booking Split built and loaded without errors but I did not look at it closely.

## 2026-12-06 — Packages for unchanged imports
- Installed `@base-ui/react`, `react-aria-components` and `motion` (viewer dependencies, Travis's package OK) so downloaded parts that use them can be saved unchanged instead of rewritten.

## 2026-12-06 — Library round 9: Sidebar (as downloaded)
- Added `21st-wensity/sidebar` unchanged, using the newly installed `@base-ui/react`. 26 saved parts. Builds and loads with no page errors; not looked at closely in dark mode or on a phone.

## 2026-12-06 — Library round 10: Form Layout (as downloaded)
- Added `21st-clevision/form-layout` unchanged (base-ui). 27 saved parts. Loads with no page errors. It was written for Tailwind 4 and the viewer runs Tailwind 3, so some state styles may look plainer; noted in its meta.json.

## 2026-12-06 — Library round 11: Modal Dialog (as downloaded)
- Added `21st-boardui/modal` unchanged (react-aria). Its download left out six helper files, so plain stand-ins sit in `modal-utils/` beside it, wired by one extra alias in `vite.viewer.config.js`; `library-compat.cjs` gained some color names. 28 saved parts. Opens and closes with no page errors. The Tailwind 4 backdrop height does not apply here (noted in meta).

## 2026-12-06 — Library round 12: Complex Data Table (as downloaded)
- Added `21st-felipemenezes098/complex-data-table` unchanged. Its download left out six helper files, so stand-ins (base-ui menu and checkbox, plain table, button, badge, input) sit in `table-20-utils/`, wired by another alias in `vite.viewer.config.js`. 29 saved parts. Loads and a sort click ran with no page errors; menus and paging not clicked through.

## 2026-12-06 — Library round 13: Card Deal (as downloaded)
- Added `21st-reacthive/card-deal` unchanged. 30 saved parts. It is a full-page scroll piece, so its motion may not play right in the small preview box; noted in meta. Loads with no page errors. Note from Travis: this library is for his agency DSG's client work, not TFRS only.

## 2026-12-06 — Library round 14: Configuration Stepper (as downloaded)
- Added `21st-shadcnspace/configuration-stepper` unchanged (uses `motion/react`). 31 saved parts. Loads with no page errors.

## 2026-12-06 — Library rounds 15-16: Scroll Stacking Cards, Choice Cards (as downloaded)
- Added `21st-aakashmehra/scroll-stacking-cards` (the author's own demo is its preview) and `21st-felipemenezes098/choice-cards`. Choice Cards needed shadcn field sub-parts the download left out: a stand-in sits beside it and a small rule in `vite.viewer.config.js` gives it only to that part. 33 saved parts. Both load with no page errors.

## 2026-12-06 — Library rounds 17-18: Arc Gallery, Approval Queue (as downloaded)
- Added `21st-reacthive/arc-gallery` (WebGL; needs internet for its pictures and font) and `21st-my/approval-queue` unchanged. Approval Queue's download left out nine helper files; stand-ins sit in `approval-queue-utils/` with one more alias. 35 saved parts. Clicked approve and reject in the queue: the toast and the reject dialog appeared, no page errors.

## 2026-12-06 — Library rounds 19-20: Reading Morph Card, File Viewer (as downloaded)
- Added `21st-kedhareswer/reading-morph-card` unchanged (needs internet for its pictures and font) and `21st-bankkroll/file-viewer` unchanged. File Viewer needed two more common packages (`next-themes`, `react-resizable-panels`, installed) plus a standard shadcn `resizable` stand-in beside it. The author ships the colour-highlighting line switched off, so code shows plain; noted in meta. The part-checker now lets a part list import lines that only appear inside sample text (`sampleTextImports`). 37 saved parts. Clicking a file in the viewer worked, no page errors.

## 2026-12-06 — Library round 21: Dashboard Shell (as downloaded)
- Added `21st-isaiahbjork/app-dashboard-shell` unchanged. Its download left out one helper file (buttons, drawer, colours, avatar and small hooks); a stand-in sits in `app-dashboard-shell-utils/` and its colours are a best guess. The viewer gained the container-queries Tailwind plugin and one font name. 38 saved parts, no page errors on load. Travis confirmed every bookmark is intentional (ideas to remake, and food parts for a client site); nothing in the library is labelled low value.

## 2026-12-06 — Library round 22: Warp Carousel, Pendulum Wipe Hero, Product Rail Gallery, Frosted Folder Lookbook (as downloaded)
- Added four self-contained parts unchanged: `21st-louisstudios/warp-carousel`, `21st-kedhareswer/pendulum-wipe-hero`, `21st-dhxwhy/product-rail-gallery`, `21st-kedhareswer/frosted-folder-lookbook` (pictures need internet). 42 saved parts, no page errors on load.

## 2026-12-06 — Library round 23: six more parts (as downloaded)
- Added unchanged: Dropdown Navigation, What's New Changelog Timeline, File Card Collections, Not Found Page, Dual Column FAQ, Rounded Top Footer (MIT), Pagination. Dual Column FAQ's download left out three helper files; plain stand-ins sit beside it with sample question text. 49 saved parts, no page errors on load.

## 2026-12-06 — Library round 24: last bookmarks (as downloaded)
- Added unchanged: Liquid Glass Expandable Sidebar (MIT; installed `@gsap/react` and `@fontsource-variable/manrope`), Animated Bento Features, Feature Section with Hover Effects (Aceternity, check terms before client use), Hero Section. Hero Section's download left out its Glow part and uses `next/image`: small stand-ins sit in `hero-section-utils/` with aliases in the viewer config; the author's mockup and icons files are used as they came. The viewer's Tailwind gained the `appear` animations and `max-w-container` name. 53 saved parts, no page errors on load. Every bookmarked part that is a single component is now in; the full-app templates are not component parts.

## 2026-12-06 — Library licence clean-up, stand-ins rule, picture slots
- Checked all 53 parts against their 21st.dev pages. Kept 42 shown as MIT or MIT-0. Removed 11: ten show no licence and Complex Data Table is AGPL-3.0. Their names and reasons are in `design-system/library/THIRD-PARTY.md`. The part-checker now refuses any licence that is not MIT, MIT-0, Apache, BSD, ISC or Ours.
- Missing helper files: one rule in `library/STAND-INS.md`; the viewer build looks in each part's `stand-ins/` folder automatically, so per-part aliases are gone.
- Picture slots listed in `library/_media/MANIFEST.md`. No photos saved: this session cannot download images.

## 2026-12-06: Parked parts, bookmarked templates
- Parts with unclear licences are labelled "parked" in library/THIRD-PARTY.md for a later recreate workflow.
- Checked the 11 bookmarked templates: 7 MIT, 3 no licence shown (parked), listed in library/TEMPLATES.md.
- Saved the 6 MIT templates with public repos as full copies in design-system/library-templates/ (LICENSE kept). The link checker skips that folder. Settle needs the paid download.

## 2026-12-06: Open-source list, source copies
- Read every LICENSE file for the 88 repos on Travis's list: 86 MIT, Apache-2.0 or ISC; 2 parked (tauri-ui, gluestack-ui have no LICENSE file). Trimmed GPL and CC BY-NC sub-folders from two kits.
- Untouched copies pushed to private repo TFRS-Admin/dsg-library-sources (branch claude/project-thread-izsd56). Index and licence record: design-system/library/OSS-SOURCES.md.
- Next: curated first batch of parts from the major kits into the viewer.

## 2026-12-06: First batch of open-source parts in the viewer
- 7 Magic UI parts (marquee, shimmer button, animated list, number ticker, terminal, orbiting circles, border beam) and all 121 Kokonut UI parts added under design-system/library/oss-*. Component files are exactly as in the repos; each is its own example or uses the repo's own example.
- Stand-ins now also cover next/link, next/navigation and @/hooks/*; author-supplied helper files (drawer, dropdown menu, textarea hook) sit in the part's stand-ins/ folder. Magic UI's animation CSS is in library/_shared/magicui.css.
- Installed vaul. Check passes, viewer builds, no page errors.

## 2026-12-06: Second batch of open-source parts
- Added all 33 Motion Primitives and all 141 Cult UI parts (344 parts in the viewer). Components untouched; helpers are the authors' own files in each part's stand-ins/ folder; five parts have a small viewer example written because the repo has none (marked in their notes). Two Cult UI parts show the component alone because their example needs a file the repo does not contain.
- Installed packages the parts need (hugeicons, paper-design shaders-react, three, jotai, cobe, react-player 2, embla, radix extras, next-themes and others). Viewer builds; only missing repo pictures show errors (listed in library/_media/MANIFEST.md).

## 2026-12-06: Third batch of open-source parts (Kibo UI)
- Added all 40 Kibo UI parts (384 in the viewer). Kibo is a monorepo, so its own shared files (button, field, scroll area and others) sit in each part's stand-ins/ folder, and its shared cn helper is aliased to the viewer's own. Pinned react-icons 5.5.0 (newer versions dropped an icon Kibo uses). Installed tiptap, dnd-kit, shiki, sandpack and the other packages Kibo needs.
- Viewer file is now about 22 MB. Next: load parts one at a time so it stays fast.

## 2026-12-06: UI Layouts parts and the multi-file viewer
- Added all 203 UI Layouts parts (587 in the viewer). Components untouched; helpers are the authors' own files in each part's stand-ins/ folder.
- One 25 MB file broke at runtime, so the viewer now also builds as many small files (npm run viewer:multi, one file per kit, loaded only when you open it). The private artifact is published this way and shows all 587 parts. Known gaps: repo pictures not bundled, and the Kibo gantt example has a date error.

## 2026-12-06: Fancy parts
- Added all 45 Fancy parts (632 in the viewer). Components untouched; each uses the repo's own example. Installed lenis, lodash, matter-js, svg-path-commander and uuid; next/image has a plain stand-in. Viewer builds; only the known Kibo gantt date error remains.
- Fixed the public demo deploy: its install step (npm ci) failed because the lock file was out of step after installing kit packages. Added design-system/.npmrc (legacy-peer-deps) and refreshed the lock file.

## 2026-12-06: Eldora UI parts
- Added all 46 Eldora UI parts (678 in the viewer). Components untouched; each uses the repo's own example. Installed headlessui, react-three-fiber 8 (v9 needs React 19), ogl, react-spring and react-tweet. Public demo build now passes; its final "deploy to GitHub Pages" step still fails, which is a repo Pages setting for the owner.

## 2026-12-06: Easy UI, Smooth UI, and a blank-page fix
- Added all 24 Easy UI and 231 Smooth UI parts (933 in the viewer). Smooth UI is a monorepo, so its own shared files sit in each part's stand-ins/ folder; relative imports and a few extra package names are now resolved from there too. Parts that need props and have no repo example got a small example written for the viewer (marked in their notes).
- Found and fixed a real problem: the faker package (fake data in five Kibo examples) was too new and threw an error on load, which blanked the whole library page. Pinned @faker-js/faker 10.3.0. Also added a plain fix for one Fancy part that calls require, and an older lucide-react (installed as lucide-react-legacy) for parts that use icons the new one dropped.
- Smoke test: opened all 933 saved parts in a real browser; every one shows except one Cult UI part whose example file is missing from the repo.

## 2026-12-06: 169 blocks, entry files untouched; also a React 18 stand-in for use().
- Added all 169 Shadcn UI Blocks (1102 parts in the viewer). Each block's entry file is untouched and its own helper files sit in stand-ins/. Added a small React 18 stand-in for use() (some parts are written for React 19) and older lucide icons for parts that use brand icons. All 1102 parts open in a real browser except one Cult UI part whose example file is missing.

## 2026-12-06: Tailark 140 blocks and landing pages (radix version, three themes) and Launch UI 37 parts, all untouched.
- Added Tailark (140 blocks and landing pages in its three themes, the radix version) and Launch UI (37 sections, ui parts and logos); 1242 parts in the viewer. Files untouched, helpers in stand-ins/. Three Launch UI ui parts needed props, so they have small examples written for the viewer (marked in notes). All parts open in a real browser except one Cult UI part whose example file is missing.

## 2026-12-06: Expansions 34, Prompt Kit 20, Syntax UI 96; files untouched.
- Added Shadcn UI Expansions (34), Prompt Kit (20) and Syntax UI (96); 1430 parts in the viewer. Files untouched with the repo's own examples where they exist; helpers in stand-ins/. Left out of the viewer (kept in the private source copy): Expansions' steppers file, which is a server-side docs helper that reads files and cannot run in a browser. Parts that are only building blocks with no example show a plain note listing what they provide.

## 2026-12-06: Intent UI (88 parts) and React 19 patterns
Added 88 Intent UI parts. The viewer now lets React 19 style code (a context used as its own provider, and use()) run on React 18, which fixed 11 failing parts. Sidebar and navbar have small written demos; chart, color thumb and dropdown show their building blocks. Smoke test: 1518 parts, only the Cult UI animated gradient fails (its example file is missing upstream).

## 2026-12-06: Tremor (39 components)
Added 39 Tremor components (Apache-2.0), each with the repo's own Storybook examples shown in the preview. Installed react-day-picker 8 beside 9 for Tremor's calendar and the date picker (a one-line stand-in points at it). Smoke test: 1557 parts, only the known Cult UI gradient fails.

## 2026-12-06: Dice UI (83 parts)
Added 83 Dice UI parts (MIT, Radix version) with the repo's own examples. Dice UI marks its parts with cn-* style hooks that its own build expands; library/_shared/diceui-style.js does the same expansion in the browser (from its style-new-york.css). Installed @base-ui/utils, the @diceui packages and @videojs/react. Smoke test: 1640 parts, only the known Cult UI gradient fails.

## 2026-12-06: HyperUI (660 examples) and dialog fix
Added all 660 HyperUI examples (MIT): each is the repo's own HTML file, shown in an isolated frame with the repo's own stylesheet so it cannot affect the rest of the library. Fixed four Shadcn UI Blocks parts (invite-member 1 and 2, login 05, signup 05) whose examples open a dialog on load and covered the whole library page; their helper dialog file now starts closed. Smoke test: 3273 cards, only the known Cult UI gradient fails.

## 2026-12-06: TailGrids (60) and Meraki UI (228)
Added 60 TailGrids components with all their documentation examples, and 228 Meraki UI examples (both MIT). Meraki pages are shown in isolated frames with a Tailwind stylesheet generated ahead of time. The part stand-in finder now prefers a relative file that really exists next to the importing file. Added react-resizable-panels 4 beside 2, plus @tailgrids/icons and react-aria. Smoke test: 3600 cards, only the known Cult UI gradient fails.

## 2026-12-06: daisyUI imported
591 daisyUI 5 examples from the repo's docs pages, each shown in an isolated frame with a pre-generated stylesheet (library/_shared/daisyui.css.txt). Library now 3179 parts; smoke test shows only the known Cult UI part failing.

## 2026-12-06: Flowbite React imported
46 of the repo's own Storybook files, run with the installed flowbite-react 0.12.17 package. Flowbite's blue primary scale added to the viewer's Tailwind setup (names only); storybook/actions stood in. Library now 3225 parts; smoke test shows only the known Cult UI part failing.

## 2026-12-06: HeroUI imported
73 HeroUI v3 components (709 of the repo's own demo files, untouched). HeroUI needs React 19 and Tailwind 4, so a separate sandbox build (design-system/sandbox) shows them in isolated frames; check-library accepts the sandbox's packages. All 73 render in a headless-browser scan.

## 2026-12-06: Stock photo note
Added library/_media/STOCK-PHOTOS.md: where the 107 private stock photos live and how an app should map them to slots. Photos stay out of this repo. The artifact viewer is being replaced by a new app, so no viewer wiring was done.

## 2026-12-06: Stock photo note
Added library/_media/STOCK-PHOTOS.md. Photos stay in the private sources repo.

## 2026-12-06: Radix Themes imported
50 Radix Themes playground pages (apps/playground sink/*, one per component, untouched) shown with the installed @radix-ui/themes 3.3.0 package and its styles.css. 12 HeroUI/Radix parts placed by hand in the catalog. Library now 3,348 parts.

## 2026-12-06: Base UI imported
37 Base UI components: the repo's own docs demos (CSS-modules and Tailwind versions, untouched) with the installed @base-ui/react 1.9.0. password-field and the select filter demos wait for the next Base UI release (listed in OSS-SOURCES.md). react-use.js gets a useActionState stand-in. Library now 3,385 parts.

## 2026-12-06: Ark UI, React Email, Uiverse, shadcn-chat
Added Ark UI 59, React Email 62 (own email frame), Uiverse 100 pages (3,802 snippets, each in its own frame), shadcn-chat 6. Library is 3,612 parts; catalog rebuilt, check passes. All scanned in the viewer: every card renders except one Ark tree-view example that needs its own provider. Stand-in plugin gained bare-path stand-ins and a @shadcn-chat mapping.

## 2026-12-06: cmdk, icon sets, Paper Shaders
Added cmdk 4 command menus (needs sass package), Lucide, Tabler (outline, filled) and Phosphor icon sets with search, Paper Shaders 30 (Apache-2.0). New Icon sets slot in the taxonomy. Library is 3,650 parts, catalog rebuilt, check passes, every new card renders in the viewer scan. Set aside with reasons in OSS-SOURCES.md: vaul and sonner (test pages only), Lenis (playgrounds only), drei (docs-only examples), big-calendar (whole app). Viewer build needs a bigger memory limit now (NODE_OPTIONS=--max-old-space-size=11000).

## 2026-12-06: App kits kept as source copies
Travis chose to keep Novel, Plate, Puck, assistant-ui, fumadocs, tablecn and the templates and app kits as full untouched source copies in the private sources repo (they need keys, databases or servers). Noted in OSS-SOURCES.md. Library import complete at 3,650 parts.

## 2026-12-06: App kits kept as source copies
Travis chose to keep Novel, Plate, Puck, assistant-ui, fumadocs, tablecn and the templates and app kits as full untouched source copies in the private sources repo (they need keys, databases or servers). Noted in OSS-SOURCES.md. Library import complete at 3,650 parts.
