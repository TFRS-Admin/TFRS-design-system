# Tasks

> One row per task. Update the moment a task starts, finishes, or blocks. Each task is small enough to finish in one focused session and has a check anyone can perform.
> States: `todo` · `doing` · `blocked` · `review` (PR open) · `done` · `dropped`

| ID | Task | Plan | Tier | Depends on | State | PR | Done when (observable) | Notes |
|---|---|---|---|---|---|---|---|---|
| T-001 | Import design system v1.2 into design-system/ | P-001 | 2 | none | done | #1 | Clean `npm ci` and build pass; contrast (58/58) and raw-color checks pass | Browser tests ran in the project thread before the copy, not re-run here |
| T-002 | Tag release v1.2.0 | P-001 | 1 | T-001 | done | | Release `v1.2.0` exists on GitHub, target main | Created by the owner in the GitHub UI (this session gets 403 on releases); verified 2026-11-28 |
| T-003 | Install on a Fleet Database branch and rebuild one screen | P-001 | 2 | T-002 | blocked | | Screen renders in the Base44 preview with system colors and all four states | Likely replaced by P-002 T-013 (trial installs in every app repo once the v2 system exists); owner to confirm. Held: waiting for the design-system spec (SPEC-design-system.md in the project folder) to be approved. Needs its own approved plan |
| T-004 | Audit v1.2 against the inputs: gap list (read only) | P-002 | 1 | T-002 | done | | docs/project/ds-gap-list.md lists what exists, what is missing, what clashes with Travis's requirements | Read only Gap list: docs/project/ds-gap-list.md |
| T-005 | Collect inputs: configurator style, GHL recordings, board prototype, vibe-monday, monday-ui-style, funday.com, 21st saved list | P-002 | 1 | none | done | | docs/project/ds-inputs.md names each input, what we adopt and what we skip, with screenshots | Patterns only for AGPL/GPL apps Log started: docs/project/ds-inputs.md; board and configurator inputs still to review |
| T-006 | Draft ADR-004 and log decisions D1 to D5 | P-002 | 2 | T-004 | done | | ADR-004 in docs/app/06-DECISIONS.md; D1 to D5 in the project DECISIONS-LOG | Defaults used unless Travis answers |
| T-007 | Foundations: finalize tokens incl. configurator stage and marketing dark; run contrast and raw-color gates | P-002 | 2 | T-004, T-005 | done | | Gates pass; token changes listed in the changelog | Colors and type from tx1rs.com checked |
| T-008 | Components batch: board engine parts, sign-in and MFA, line-item editor, quote summary | P-002 | 2 | T-007 | done | | Each has all four states, keyboard path, axe 0; showcase page shows it | Vibe only inside boards if D1 stands |
| T-009 | Configurator kit: stage viewer, option card, chip modal, compact checkbox row, flash-pattern preview (animation off) | P-002 | 2 | T-007 | done | | Rebuilds the Tahoe screen look from the configurator style; axe 0, 390 px | Style Travis likes, captured in T-005 |
| T-010 | App shell v2 (GHL layout from Travis's recording): rail, main menu, section panel, recents and pins, breadcrumb menus, customize | P-002 | 2 | T-007 | done | | Collapses to icons; customize mode saves per user; drawer at 390 px; keyboard and screen reader pass |  18 behavior and axe checks in scripts/verify-shell.mjs; full verify, contrast and lint pass |
| T-011 | Page templates: record, board, catalog table, marketing, portal, configurator | P-002 | 2 | T-008, T-009, T-010 | done | | One template per page type in the showcase with sample data | Demo data only, no real agency names |
| T-012 | Standards docs and checks: render standard, flash-pattern catalog format, placement data schema, diagram style | P-002 | 2 | T-005 | done | | docs in design-system/standards/ plus a script that checks an image set against the render standard | Used by the configurator plan |
| T-013 | Install recipe per stack and trial install on a branch in each app repo (no merge) | P-002 | 2 | T-011 | done | | Builds and shows one system-built screen in tfrs-ops-hub, tx1rs-website-new and tfrs-vehicle-configurator-1 branches; Base44 setup clashes written down | Local branches `agent/ds-v2-trial` only, not pushed or merged. Result: all three build clean (install-into-app.sh). Clash: the install overwrites each app's 50ish shadcn ui files, index.css and tailwind config (originals kept as .pre-ds); app screens not yet restyled or visually checked |
| T-014 | Review artifact: one screen per app, light, dark, phone, plus shell; run verify.mjs | P-002 | 2 | T-012, T-013 | done | | All gates green; artifact published privately for Travis | Review page: https://claude.ai/artifact/UddqsCQyWnqjMutunpaWB1 . Before and after for the Hub not done (app screens not restyled yet) |
| T-015 | Travis approval: design system approved | P-002 | 2 | T-014 | done | | Travis says "design system approved" | Travis said "Approved" twice on 2026-12-03 after the premium redo. App plans are unblocked |
| T-016 | Tag v2.0.0 and publish the changelog | P-002 | 1 | T-015 | done | | Release v2.0.0 exists | Travis published it 2026-12-03 23:23 UTC; tag points at 8658d8e (verified) |
| T-017 | v2.1.0: kanban, calendar, Gantt for the Employee Portal | P-002 | 2 | T-016 | todo | | Each passes the gates; jobs board performance check | Needed only by the website Employee Portal |
| T-018 | Sidebar menu fix to match Travis's GHL recording (v2.0.1) | P-002 | 1 | T-016 | doing | | Three levels, one Recents list, flat rows; verify-shell green; Travis confirms the look | PR #5. Release v2.0.1 is created automatically on merge (release workflow); apps on v2.0.0 re-run install-into-app.sh |
| T-019 | Prepare repo for 21st.dev template listing (demo site workflow, previews, listing text) | P-002 | 2 | T-016 | review | | Template-21st/SUBMISSION.md has every field; Pages demo URL loads after owner steps | Adds CI workflow (Tier 2). Not submitted to 21st.dev; owner submits |
| T-020 | Component library page in the showcase: every component by name with a live example, search, groups, light and dark | P-002 | 1 | T-016 | done | | Page opens at `#library`, shows 64 entries, no console errors | Optional later: publish to a 21st.dev team library (needs paid team plan and API key) |
| T-021 | Private viewer: saved library folder, design systems list, check script | P-002 | 1 | T-020 | done | | `npm run viewer` shows 3 tabs; `npm run check:library` passes; public showcase build has no library code | Paid components must stay private; installing their packages is Tier 2 |

## Rules
- Rows are in the order to work on them. `Depends on` is `none` or a comma-separated list of task IDs.
- The next task is the first `doing` row, else the first `todo` row whose dependencies are all `done`.
- Never delete a task. Mark it `dropped` with a reason in Notes.
- Blocked tasks must say what they are waiting on and who must act.
- Found something unplanned? Add a new row. Do not hide it in a PR.
- Every `TODO(T-xxx)` code comment must match a row here that is not `done`.
| T-022 | Open-source list: untouched source copies and a curated first batch of parts in the viewer | P-002 | 1 | T-021 | review | | 86 licence-checked repos in the private sources repo; index merged; first batch of parts shows in the viewer | Copies done; parts in the viewer: Magic UI 7, Kokonut UI 121, Motion Primitives 33, Cult UI 141, Kibo UI 40; more kits next. Parked: tauri-ui, gluestack-ui (no LICENSE file) |
