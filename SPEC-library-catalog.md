# Spec: DSG component library catalog, picking guide, packs and kits

Status: APPROVED by Travis 2026-12-06 ("build it as written"). Spec stage only (agent-skills:spec-driven-development). Plan P-003, tasks T-023 to T-032 in `docs/project/TASKS.md`.

## Why this exists
Travis, 2026-12-06: "I'm gonna have all these components but I still need some instructions for my coding agents on how to pick and use them, we should have everything indexed and catalogued in the repo. Maybe assembling our own potential packs and kits based on tokens or compatible assets."

Today the library holds 1,557 parts from 52 sources (`design-system/library/`), each with a `meta.json` (name, source, licence, tags, notes). That is enough for a person browsing the viewer, but not for an agent choosing a part:
- Tags are uneven: the most common tags are source names ("smoothui", "ui layouts", "src"), not what a part *is*.
- Nothing records whether a part will match a design system's colors, what packages it drags in, or whether it needs Next.js or React 19.
- There are no ready-made sets ("everything a restaurant site needs, all of which work together").
- There are no written rules for how an agent finds, checks, copies and restyles a part.

## Words used here (plain English)
- **Part**: one saved component in the library (a button, a pricing section, a whole page).
- **Catalog**: one generated file listing every part with facts an agent can filter on. Like a store's product database.
- **Design tokens**: the named colors, fonts, spacing and corner sizes of a design system ("primary", "background", "radius").
- **Theme-ready part**: a part that colors itself with the shared token names (shadcn's names: `bg-background`, `text-foreground`, `bg-primary` and so on). Swap the theme and it changes to match. Today 849 of 1,557 parts are theme-ready by this test.
- **Pack**: a hand-picked set of parts for one kind of job (a SaaS landing page, an ops dashboard), one pick per slot plus alternates, all checked to work together.
- **Kit**: a pack plus a design system plus page templates, ready to drop into one app (for example "TFRS ops hub kit" or "Restaurant client kit").
- **Registry**: the standard software way to share parts so a coding tool can install one with one command (shadcn's registry format).

## Assumptions (correct any of these and the plan changes)
1. The agents using this are Claude Code sessions building React + Tailwind apps (Base44 Vite apps, TanStack Start sites). Shopify themes and GoHighLevel pages can use the catalog for ideas, but copying code into them is out of scope.
2. The catalog lives in this repo (TFRS-design-system), beside the parts. No new repo, no rename.
3. Downloaded part code is never edited. Every new fact goes into metadata or a generated file.
4. No part is graded down, ranked as low value, or labelled gimmicky. The catalog records *fit facts* (what it needs, how it colors itself), never opinions on worth. Every bookmark is intentional.
5. Everything stays private, like the viewer. Nothing is published to a public page or a public registry.
6. Apps get parts by copying the files in (the shadcn way: the app owns the copy), not by installing a package.
7. Licence rule stays as it is: only parts free to use and resell to clients. The catalog carries the licence and any "check before client use" flag forward.
8. This work needs no new packages and no paid tools.

## Capability map (Phase 0: the request has several separate pieces)

| Module id | What it does | Depends on |
|---|---|---|
| taxonomy | A fixed list of categories and slots (hero, pricing, data table, chat input...) and the fit facts every part gets | none |
| catalog | `npm run catalog` builds `library/catalog.json` and `library/CATALOG.md` from every `meta.json` plus a scan of the code; a check fails when a part is missing facts | taxonomy |
| agent-guide | The rules agents follow to search, pick, check, copy and restyle a part, as `library/AGENT-GUIDE.md` plus a `dsg-library-picker` skill in tfrs-ai-os | catalog |
| theme-bridge | Each design system gets a `theme.css` that fills the shared token names, so any theme-ready part matches it; the viewer gets a "show in system X" switch | catalog |
| packs | `packs/<id>/pack.json`: slots, pick, alternates, combined package list; a check proves every member exists, is licence-cleared and fits together; a Packs tab in the viewer | catalog, theme-bridge |
| kits | `kits/<id>/kit.json`: design system + packs + page templates + install steps for one kind of app | packs |
| registry (later) | The same parts served in shadcn registry format, private, so an agent can search and install with one command or through the shadcn MCP | catalog |

Build order: taxonomy, then catalog, then agent-guide and theme-bridge side by side, then packs, then kits. Registry waits until the first kit has been used in a real app.

## Module details

### taxonomy
- `library/TAXONOMY.md` lists the categories, each with slots. First draft: Navigation (navbar, sidebar, breadcrumb, command menu), Marketing sections (hero, features, pricing, testimonials, logo cloud, FAQ, call to action, footer, team, stats, contact), Forms and inputs, Buttons, Data display (table, card, list, timeline, stat), Charts, Feedback (toast, alert, progress, empty state), Overlays (dialog, drawer, popover, tooltip), Media (carousel, gallery, video), Text effects, Backgrounds and shaders, Motion and scroll effects, AI and chat, Commerce (product card, cart, checkout), Food and hospitality (menu, booking), Pages and layouts (sign-in, 404, dashboard, landing).
- Fit facts recorded per part, found by scanning the code where possible:
  - `themeReady` (uses the shared token names) and `hardCodedColors` (has fixed colors such as `#0ea5e9` or `bg-blue-500`)
  - `packages` it imports, and `motion` (motion, framer-motion, gsap, react-spring), `threeD` (three, ogl, shaders)
  - `primitives` (Radix, Base UI, React Aria, Headless UI, none)
  - `needs`: Next.js-only imports, React 19, a stand-in helper, client-only
  - `bg` light or dark, `wide`
  - `licenceNote` copied from meta.json ("check before client use" where it applies)
- Category and slot come from a scripted first pass on tags, names and notes, then an agent review of anything the script could not place. Curated values go in `meta.json` under `catalog`; scanned values are regenerated every build so they never go stale.

### catalog
- `npm run catalog` writes `library/catalog.json` (one entry per part: id, name, source, path, category, slot, fit facts, licence, url) and `library/CATALOG.md` (one table per category, readable by a person or an agent without running anything).
- `npm run check:catalog` fails when a part has no category or slot, or when `catalog.json` is older than the parts. It joins the existing `check:library`.
- Part id = `<source>/<folder>` (for example `oss-magicui/marquee`), stable forever.

### agent-guide
The picking rules, short enough for an agent to load in one read:
1. Start from the kit or pack for the app if one exists; use its pick for the slot.
2. Otherwise filter `catalog.json`: category and slot, licence cleared, theme-ready first, packages the app already has first, nothing that needs Next.js unless the app is Next.js.
3. Look at the part in the viewer before choosing. Say which part id was used and why, in the PR.
4. Copy the files as they are into the app's `components/library/<part id>/`, keep the licence line at the top, never rewrite the part's logic.
5. Restyle only through tokens: the app's `theme.css` does the colors; hard-coded colors are swapped for token names in the copy and the change is listed in the PR.
6. If nothing fits, do not build a look-alike inside the app: write a gap note to the design system repo (the existing tfrs-component-intake flow).
- Lives as `library/AGENT-GUIDE.md` here and as the `dsg-library-picker` skill in tfrs-ai-os (plugin tfrs-core), linked from `docs/SKILLS.md`, `tfrs-design-workflow` and `tfrs-component-intake`.

### theme-bridge
- `systems/<name>/theme.css` sets the shared token names (background, foreground, primary, muted, accent, border, ring, radius, chart colors) for light and dark.
- First two: `tfrs` (navy and gold, from the approved v2 tokens) and `neutral` (shadcn's default, for client work before a brand exists). A new client brand = one new `theme.css`.
- The viewer gets a switch that re-colors theme-ready parts with any saved system, so Travis can *see* a part in TFRS colors or a client's.

### packs
- `packs/<id>/pack.json`: name, what it is for, the family rule (for example "theme-ready, Radix, motion"), slots with one `pick` and up to three `alternates` each, and the combined package list.
- `npm run check:packs`: every member exists in the catalog, every licence is cleared, every member follows the family rule, packages are listed.
- First packs (Travis can swap any): Agency SaaS landing page; Ops dashboard (TFRS); Restaurant and food site (for the home restaurant client); AI chat app; Creative motion portfolio (the novelty and effect parts).
- The viewer gets a Packs tab showing each pack's parts together in one chosen system.

### kits
- `kits/<id>/kit.json`: system, packs, page templates (from the v2 templates or the saved full-app templates), and the copy-in steps for the app's stack.
- First kits: TFRS ops hub kit (system tfrs, Ops dashboard pack) and Restaurant client kit (system neutral until the client's colors exist, Restaurant pack).

### registry (later, not in this plan's approval)
shadcn's CLI supports private, signed-in registries and an MCP server that lets agents browse and install from them. Once a kit is proven in a real app, the catalog can be published in that format to a private address so agents run one install command instead of copying folders. Decided then, as its own plan.

## Commands
```
cd design-system
npm run catalog          # build library/catalog/ (catalog.json + one table per category) and TAXONOMY.md
npm run check:catalog    # fails if a part lacks a category, slot or fit facts
npm run check:packs      # fails if a pack member is missing, not cleared, or breaks the family rule
npm run check:library    # existing: previews, meta.json, packages installed
npm run viewer:multi     # existing: private viewer, gains the system switch and Packs tab
```

## Project structure
```
design-system/library/taxonomy.json      categories, slots and keywords (edit this)
design-system/library/TAXONOMY.md        generated from taxonomy.json
design-system/library/targets/<app>.json what a kind of app already has (base44.json first)
design-system/library/AGENT-GUIDE.md     picking and use rules for agents
design-system/library/catalog/catalog.json   generated, never hand-edited
design-system/library/catalog/<category>.md  generated, one table per category, README.md is the index
design-system/library/<source>/<part>/meta.json   gains a "catalog": {category, slot} block
design-system/systems/<name>/theme.css   token values per design system
design-system/packs/<id>/pack.json
design-system/kits/<id>/kit.json
design-system/scripts/build-catalog.mjs, check-catalog.mjs, check-packs.mjs
```

## Style
Scripts follow `scripts/check-library.mjs`: plain Node, no new packages, messages in plain words. Example catalog entry:
```json
{
  "id": "oss-magicui/marquee",
  "name": "Marquee",
  "category": "Marketing sections",
  "slot": "logo cloud",
  "themeReady": true,
  "hardCodedColors": false,
  "packages": ["clsx", "tailwind-merge"],
  "motion": false,
  "primitives": "none",
  "needs": [],
  "license": "MIT",
  "licenceNote": "",
  "path": "design-system/library/oss-magicui/marquee"
}
```

## Testing
- Scripts: run `check:catalog` and `check:packs` against the real library; also run them once with a deliberately broken part and pack to show they fail with a clear message.
- Fit facts: spot-check 30 parts by hand (theme-ready, hard-coded colors, packages) and record the result in the log.
- Agent test: a fresh agent with only `AGENT-GUIDE.md` and the catalog gets 5 sample briefs (restaurant hero, ops data table, SaaS pricing, AI chat input, TFRS stat cards) and must return part ids that pass the rules. Picks recorded in the log.
- Viewer: open it, switch systems, open each pack; no console errors.

## Boundaries
- Always: keep downloaded code untouched; keep the licence with every copy; record fit facts, not opinions; update `TASKS.md`, `LOG.md`, `STATUS.md`.
- Ask first: installing any package; adding a CI workflow; publishing anything outside the private viewer; adding a registry.
- Never: grade or drop a part for being unusual; put a part with an uncleared licence in a pack; publish library code publicly.

## Success criteria
1. Every part (1,557 today, and every new one) has a category, slot and fit facts in `catalog.json`; `check:catalog` passes.
2. `CATALOG.md` lets a person or agent find every hero (or any slot) in one table.
3. Five packs and two kits exist, and `check:packs` passes.
4. In the viewer, Travis can switch a theme-ready part between TFRS colors and neutral, and see each pack together.
5. The agent test picks valid parts for all 5 briefs using only the guide and catalog.
6. The `dsg-library-picker` skill is in tfrs-ai-os and linked from the design workflow skills.

## Open questions (defaults apply if Travis does not answer)
1. Which packs first? *Suggested: Agency SaaS landing, TFRS ops dashboard, Restaurant site, AI chat app, Creative motion portfolio.*
2. Should the restaurant client get its own design system now? *Suggested: not yet; use neutral until we have their colors and logo.*
3. Registry (one-command installs): now or later? *Suggested: later, after the first kit is used in a real app.*
