# Spec: Design system V2 — one system for all four apps (Stage 0)

Status: DRAFT 2026-12-03, waiting for Travis's "design system approved". Spec stage only. Replaces the install-only scope of SPEC-design-system.md (V1, approved 2026-11-28) with the full system Travis expects. Inherits SPEC-tfrs-platform.md. Home: GitHub TFRS-Admin/TFRS-design-system.

## Why this exists
Travis, 2026-12-03: "we haven't even touched a design system." True in practice: v1.2 exists in the repo and a showcase, but no app uses it, it was never installed in a Base44 app, and it is missing things Travis asked for (the board look, GHL-style shell, the configurator style he likes, kanban and Gantt, sign-in, render and flash standards). V2 makes the design system the first piece of work. No app build task runs until Travis approves it.

## Objective
One shared system (rules, tokens, components, page templates, standards) that the Vendor and Catalog Hub, Client Hub, Website (public, client portal, employee portal) and Configurator all install by version tag. It meets WCAG 2.2 AA, works at 390 px in light and dark, and does not look AI-generated.

Done = Travis sees real-looking screens for all four apps built from the system, says "design system approved", and v2.0.0 is tagged with an install recipe tested in each app's repo.

## Inputs to bring in (named, so nothing is skipped)
| # | Input | What we take from it |
|---|---|---|
| 1 | TFRS-design-system v1.2 (repo; DESIGN.md, DESIGN-COMPONENTS.md, 55 component files, anti-slop rules, critique report) | The base: tokens, atoms, TFRS components, verify gates |
| 2 | 21st.dev: Travis's saved list "TFRS Design System" (20 components), private theme, get_component for anything new | Component starting points. AGPL/GPL apps (Immich, Metabase, paperless-ngx) are patterns only |
| 3 | vibe-monday (@vibe/core, MIT), monday-ui-style, funday.com (monday clone) | Board look and behavior: colored named groups, column headers, cell types, status pills. Vibe use decided in D1 |
| 4 | Travis's configurator artifact and the reverse-engineered website configurator doc | The visual style he likes: vehicle stage, option cards, tabs, chip modals, compact checkbox rows. Becomes the "configurator kit" |
| 5 | GHL screen recordings (project files) | App shell: workspace rail, collapsible nested menu, customize mode |
| 6 | HubSpot company page reference and the Hub board prototype (project prototypes/) | Record page template, board page |
| 7 | tx1rs.com public brand and TFRS company facts | Marketing look (dark), logo and agency-name rules |
| 8 | Skills: design-superpowers (ds-consumer, ds-manage, design-review), design-skills, agentic-bundle-design-how, frontend-ui-engineering, 21st-ui, accessibility-engineering | How the work is done and checked |

## Scope
**A. Foundations.** Tokens (color, type, space, radius, motion) with the contrast gate; light for internal apps, dark for marketing; configurator stage tokens (light steel); fonts Archivo, Archivo Narrow, JetBrains Mono. Rules in DESIGN.md including the anti-slop list.
**B. Components.** Keep the v1.2 set. Add: board engine parts (group header, colored group, column header, cell types, virtualized rows hook, inline edit), kanban, calendar, Gantt, sign-in and MFA screens, CPQ line-item editor, quote summary, vehicle stage viewer, option card, chip modal, compact checkbox row, flash-pattern preview.
**C. App shell v2.** WorkspaceRail (TFRS / TFRSupply), SideNav collapsible to icons with nested flyouts, NavCustomizer, top bar with Ctrl K search, role-aware items, drawer at 390 px.
**D. Page templates.** Record page (HubSpot style), board page, catalog table page, marketing page (dark), portal page, configurator page.
**E. Standards (documents plus checks, not UI).** Render standard (about 1563 x 1563, naming, folder), flash-pattern catalog format, per-vehicle placement data schema, planning-diagram style (the configurator's).
**F. Delivery.** Install by version tag, never edit copied files in an app. One recipe per stack: the Hub is a Vite app, the Website and Configurator are TanStack Start apps (Cloudflare Worker). Trial install on a branch in every app repo (no merge). Update path and changelog.
**G. Governance.** ADR-004 (this system is the standard), change flow (PR in the design repo first, then tag), design review checklist, `verify.mjs` as the gate.

## Phasing
- **v2.0.0 (this approval):** A, C, D, E, F, G, and the B parts needed by the four apps' first builds: board engine, sign-in, record and catalog parts, option card and stage viewer, chip modal, compact rows, line-item editor.
- **v2.1.0 (before the Employee Portal job views only):** kanban, calendar, Gantt. Reason: only the Employee Portal needs them and they are the heaviest; they do not block any other app.

## Approval screens (what Travis reviews)
A single review artifact, light, dark and phone, with one real-looking screen for each app: Hub catalog table and a vendor-grouped inventory board; Client Hub municipality record page; Website home and agency portal; Configurator on the Tahoe with option tabs. Plus the shell with menu collapsed and customize mode. Before and after against the current Hub screen.

## Decisions to log (defaults used unless Travis changes them)
D1 Vibe components only inside boards, own components everywhere else (default).
D2 One design system for internal and public: light for internal tools, dark for marketing and configurator public pages, same tokens.
D3 Staff may reorder and hide their own menu items; admin sets defaults.
D4 Kanban, calendar and Gantt ship in v2.1.
D5 Flash animation stays off in the system until Travis says on.

## Testing
`verify.mjs` on every showcase and app trial screen: 0 axe violations, no horizontal scroll at 390 px, keyboard path, light and dark. Token contrast gate and raw-color lint pass. Trial install builds in all three app repos. Screenshots saved to reports/.

## Boundaries (in addition to platform)
- **Always:** change components in the design repo first, then tag; keep an inputs log naming where each component came from.
- **Ask first:** publishing anything on 21st.dev; adding a UI library dependency; changing any live app's UI.
- **Never:** copy AGPL/GPL code; edit copied components inside an app; use raw colors; invent agency names or logos.

## Success criteria
1. Review artifact approved by Travis ("design system approved").
2. Trial install builds and shows one system-built screen in each app repo branch (Hub, Website, Configurator; Client Hub when its repo exists).
3. All gates green: axe 0, 390 px, contrast, raw-color lint, keyboard tests.
4. ADR-004 saved and logged; v2.0.0 tagged by Travis in the GitHub UI (sessions get 403 on releases).
5. Each app plan's first tasks reference v2.0.0.

## Out of scope
Building any app feature, publishing a public 21st.dev library, restyling any live app before its own approved plan.

## Open questions for Travis
1. **Dark or light for the configurator?** Default: public configurator in the marketing dark chrome with the light steel stage under the vehicle.
2. **Anything in the Hub today you want kept as it looks?** Default: no, the system replaces it screen by screen.
3. Confirm D1 to D5 above (defaults apply otherwise).
