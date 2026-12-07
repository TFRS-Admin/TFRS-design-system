# Status

**Last updated:** 2026-12-07 by claude project thread (project viewer moved to tfrs-ai-os DSG Dev Hub; this PR now holds only the shared card file and shims)
**Project:** TFRS design system
**Active plan:** P-002 (Stage 0: design system V2; P-001 still has T-003 open)
**Phase:** Building (import merged)

## Resume here
- **Next step (one sentence):** Page templates (T-011), standards (T-012), ADR (T-006), trial installs (T-013), review screens (T-014).
- **Task:** T-011 next; T-004, T-008, T-009, T-010 done
- **Read only these:** `design-system/DESIGN.md`, `design-system/DESIGN-COMPONENTS.md`, `design-system/reports/critique-2026-11-28.md`
- **Do not forget:** Never copy code from the AGPL/GPL apps on 21st.dev (Immich, Metabase, paperless-ngx); patterns only. Do not restyle the Fleet Database until T-003 is approved. Nothing goes public on 21st.dev without the owner's OK.

## Where things stand
The design system (colors, type, 55 component files, a showcase) is imported under `design-system/`. Merged in PR #1. A clean install builds and the color checks pass. It has not yet run inside a real Base44 app.

## Live site
- **Production deployment (rollback target):** not applicable (no app lives in this repo)
- **Preview link:** https://claude.ai/artifact/QmwGoEk5wrEtCghcLtdN4x (showcase, version 6)

## In progress
- P-004 project design folder template: built (T-033 to T-035), draft PR open. Pilot page (TFRS ops hub): https://claude.ai/artifact/SpkoHpBBFcUmyJMG6pBE66. Next: Travis looks at it; T-036 copies `design/` into tfrs-ops-hub and the restaurant client repo.
- P-003 library catalog: catalog built (T-023 to T-025), agent guide done (T-027), picker skill merged in tfrs-ai-os (#7), color switch done (T-029). The catalog rebuilds itself on every library PR (update-catalog workflow). Packs and kits done (T-030 to T-032): design-system/packs/README.md and kits/README.md. Plan P-003 is complete except republishing the viewer artifact.
- T-022 Open-source list: source copies done; parts in the viewer so far: Magic UI 7, Kokonut UI 121, Motion Primitives 33, Cult UI 141, Kibo UI 40. Next: load parts lazily (file is 22 MB), then fancy, uilayouts, tablecn, the rest.
- Resume here: T-022 part 2 (stock photos are in the private sources repo, see library/_media/STOCK-PHOTOS.md) (next kits: HyperUI, Flowbite, HeroUI and the rest of the list; tablecn needs its own newer table package). Done so far: Magic UI, Cult UI, Motion Primitives, Kokonut UI, Kibo, UI Layouts, Fancy, Eldora UI, Easy UI, Smooth UI, Shadcn UI Blocks, Tailark, Launch UI, Shadcn UI Expansions, Prompt Kit, Syntax UI, Intent UI, Tremor, Dice UI, HyperUI, TailGrids, Meraki UI, daisyUI, Flowbite React, HeroUI, Radix Themes, Base UI, Ark UI 59, React Email 62, Uiverse 100, shadcn-chat 6, cmdk 4, icon sets 4, Paper Shaders 30 (3650 parts; app-style kits stay as full source copies, see OSS-SOURCES.md).

## Blocked or waiting
- T-003 waits on the owner approving the design-system spec

## Needs the owner
- [ ] 21st.dev template: approve the PR, turn on GitHub Pages (Source: GitHub Actions), then submit using `template-21st/SUBMISSION.md`. Also decide a license.
- [ ] Review the sidebar menu fix PR (side-by-side pictures in the thread), then merge. The v2.0.1 release is created automatically on merge (new release workflow, Tier 2 so it needs his approval).

## Next up
1. T-003

## Known problems or risks
- Never installed in a real Base44 app yet (T-003 will show any clash).
- Kanban, Gantt, sign-in screen and the quote line-item editor are not built. Nested sidebar (App shell v2) is built and verified in the showcase only.
