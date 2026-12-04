# Changelog

## v2.0.1 (menu fix)
- Sidebar rebuilt to match Travis's GHL recording (2026-12-03): one Recents list (pinned pages first with a filled pin, current page highlighted, Alt+1 to Alt+6 shortcuts), flat dense rows (13px, light gray active fill, no raised card), thin outlined Launchpad box, no divider lines, round account logos in the far-left rail, section arrow only on hover.
- Three levels everywhere: section, group (opens and closes in place), page. Same tree in the side panel and in the top breadcrumb menus (side menus cascade, third crumb shows).
- Hub demo menu now has real groups (Catalog > Parts, Products; Vendors > Directory, Price lists; Inventory > Stock; Purchasing > Orders).
- verify-shell updated for the one Recents list and three levels.
- New `sidebarTone="dark"` option on the shell keeps a dark navy sidebar (Hub). Default stays light.
- Rail workspace icons are light gray rounded squares with blue letters (were circles).
- New components from 21st.dev picks (rebuilt clean, no new dependencies): NotificationInbox, ActivityTimeline, TagInput, TreeBrowser, each with loading, empty, error and full. Showcase view "Inbox, timeline, tags, tree".
- Launchpad replaced by a "Needs attention" queue (`attention` prop, role-aware) with per-workspace quick actions.
- Releases now create themselves: merging a change to `design-system/package.json` version publishes the tag and release (.github/workflows/release.yml). Nobody creates releases by hand.

## v2.0.0 (2026-12-03, approved by Travis)
- Premium pass: warm canvas, white raised cards (hairline ring, soft shadow), soft pill badges, sentence-case labels, rounded radius 0.625rem, no uppercase eyebrows.
- One nested sidebar (workspace rail, Pinned and Recent, sections with panels, customize, icon collapse, breadcrumb menus, phone drawer) for the Hub, the portal and every internal app. The old navy shell is removed.
- Stat figures with sparklines in one raised group (`StatCardGroup`).
- Board engine, approval queue, filter bar, data table, document and media grids, request inspector, sign-in, MFA, reset.
- Quote editor and summary with automatic hardware and mounting lines (`autoLines`) and `InstantQuote` ("Get an instant quote"; quotes are made and sent from QuickBooks behind the scenes).
- Configurator view on the existing layout (stage, option tabs, total bar) with vertical tabs at the top.
- Page templates (list, record, board), standards, install script `scripts/install-into-app.sh`.
- Gates: contrast 60/60, 0 raw colors, axe 0 violations, shell and kit checks.

Not in this version: kanban, calendar, Gantt (v2.1.0, Employee Portal only); the 22 missing components in the inventory.
