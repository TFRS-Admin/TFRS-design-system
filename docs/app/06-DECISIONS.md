# Decisions

> AI TEMPLATE INSTRUCTION: This is not a development log. Record only consequential decisions a future agent could reasonably reconsider and get wrong without this context. Keep this file nearly empty when there are none.

### D-001 — design-system/ v1.x is the one TFRS design standard
**Status:** Active
**Decision:** The system in `design-system/` (v1.2) is the standard for every TFRS app. The earlier "kit" draft is retired. Apps copy components from here; it is not a published package yet.
**Why:** The owner chose v1 over the draft on 2026-11-27 and asked for it to be production-ready; one source avoids apps drifting apart.
**Implication:** Do not create a second palette or component set in an app. Change the system here, bump the version, then update apps. Never copy code from AGPL/GPL apps seen on 21st.dev.
**Supersedes:** none

---

Session-by-session history belongs in `docs/project/LOG.md`, not here. Do not record routine library choices, ordinary implementation details, completed tasks, bug fixes, or facts already authoritative elsewhere.
