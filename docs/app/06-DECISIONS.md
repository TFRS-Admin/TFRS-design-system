# Decisions

> AI TEMPLATE INSTRUCTION: This is not a development log. Record only consequential decisions a future agent could reasonably reconsider and get wrong without this context. Keep this file nearly empty when there are none.

### D-001 — design-system/ v1.x is the one TFRS design standard
**Status:** Active
**Decision:** The system in `design-system/` (v1.2) is the standard for every TFRS app. The earlier "kit" draft is retired. Apps copy components from here; it is not a published package yet.
**Why:** The owner chose v1 over the draft on 2026-11-27 and asked for it to be production-ready; one source avoids apps drifting apart.
**Implication:** Do not create a second palette or component set in an app. Change the system here, bump the version, then update apps. Never copy code from AGPL/GPL apps seen on 21st.dev.
**Supersedes:** none

---

### D-002 — Design system v2: one sidebar, one board, same tokens (ADR-004)
**Status:** Active
**Decision:** v2 adds (1) the GHL-layout sidebar Travis recorded (rail, main menu with Pinned and Recent, section panel, breadcrumb menus, collapse to icons; per-person pin, rename, hide, reorder) for every app except the configurator; (2) one board engine for inventory and jobs, built on our own primitives (no Vibe components were needed, so D1 "Vibe only inside boards" has not been used); (3) light steel `stage` tokens for the configurator; (4) role-based workspaces so one internal app can hold the hubs like sub-accounts (Travis, 2026-12-03). Defaults applied: D2 one system, light internal and dark public; D3 staff customize their own menu and admin defaults use the same shape; D4 kanban, calendar and Gantt ship in v2.1; D5 flash animation off.
**Why:** The owner chose this layout from a recording and asked for editable menus; one set of parts keeps four apps consistent.
**Implication:** Apps never build their own sidebar or board. Menu content follows MENUS.md. New parts go through component intake here first.
**Supersedes:** none

---

Session-by-session history belongs in `docs/project/LOG.md`, not here. Do not record routine library choices, ordinary implementation details, completed tasks, bug fixes, or facts already authoritative elsewhere.
