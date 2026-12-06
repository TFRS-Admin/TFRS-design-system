# Design system v1.2: gap list (T-004, read only, 2026-12-03)

**Exists:** tokens with a contrast gate (58 pairs), 34 UI atoms, 20 TFRS components, showcase with 12 screens, verify script, anti-slop rules, the nested-sidebar `AppShell` (the old flat one was retired 2026-12-03).
**Never done:** installed in a Base44 app. The Hub is a Vite app; the Website and Configurator are TanStack Start (React 19). The system is on React 18 and Tailwind 3.4, so the trial in T-013 must check both stacks.

**Missing for v2.0.0**
| Gap | Needed by | Task |
|---|---|---|
| Nested sidebar, workspace rail, flyouts, customize, Ctrl K | Hub, Client Hub, website portals | T-010 (done 2026-12-03) |
| Board engine parts (colored groups, column headers, cell types, virtual rows, inline edit) | Hub inventory, Employee Portal | T-008 |
| Sign-in and MFA screens | Website, portals | T-008 |
| Line-item editor, quote summary | CPQ, website portal | T-008 |
| Vehicle stage viewer, option card, chip modal, compact checkbox row, flash-pattern preview | Configurator | T-009 |
| Page templates: record, board, catalog, marketing, portal, configurator | all | T-011 |
| Standards: render size, flash-pattern catalog, placement data, diagram style | Configurator | T-012 |
| Install recipe per stack, trial in each repo | all | T-013 |
| Kanban, calendar, Gantt | Employee Portal only | v2.1.0 (T-017) |

**Clash with the requirement:** v1.1 said the sidebar is a flat list. Travis wants a classic nested sidebar. Replaced by T-010.
**Found and fixed while building T-010:** date-range calendar days outside the month failed contrast (2.13:1); lint-tokens did not scan subfolders (now recursive).

## Library gaps found while building packs (P-003, 2026-12-06)
| Gap | Needed by | Closest saved parts | Note |
|---|---|---|---|
| Food menu (sections, dishes, prices, dietary marks) | Restaurant client kit | `oss-cult-ui/illustration-card-grid`, any `data/list` part | Travis's food bookmarks are not in the library (likely set aside on licence); save or build one |
| Map with location pin | Restaurant client kit | none (globe parts only) | Base44 already has react-leaflet, so a small Leaflet map part needs no new package |
| Dashboard stat card in shadcn colors with trend and sparkline | TFRS ops dashboard pack | `oss-diceui/stat`, `21st-aadixc0de/stat-card` (Tailwind 4, own colors) | TFRS has its own stat-card.jsx; a library alternate would help client dashboards |
