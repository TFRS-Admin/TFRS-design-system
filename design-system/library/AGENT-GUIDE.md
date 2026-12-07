# How coding agents pick and use library parts

This is the DSG company library: 3,000+ saved parts (buttons, sections, whole pages, effects) for client and TFRS work. Read this once before you put a library part into an app. It is short on purpose.

## 1. Find candidates

Start from the most specific thing that exists:

1. **A kit for this app** (`design-system/kits/<id>/kit.json`): use its pick for the slot. Done.
2. **A pack for this kind of job** (`design-system/packs/<id>/pack.json`): use its pick, or one of its alternates.
3. **The catalog**: search it.

```
cd design-system
npm run find -- --slots                                  # every slot id
npm run find -- --slot pricing --app base44              # best fit first
npm run find -- --slot hero --app base44 --colors shadcn --motion no
npm run find -- --slot stat --app base44 --long --limit 40   # notes, fixed colors, folder
npm run find -- --slot chat --text glass --json          # every fact
```

Results show 15 at a time; the last line says how many more and the `--limit` to see them all. Use `--long` to tell look-alikes apart (for example a marketing stats section from a dashboard stat card), then open the part's folder and read its code. No Node handy? Read `library/catalog/<category>.md` (index: `library/catalog/README.md`). Every part has the same facts there.

## 2. Choose

Pick in this order. Stop at the first rule that separates the candidates.

1. **Right slot** for the job, and the brief's look (motion, dark, playful or calm).
2. **Licence cleared.** Everything in the library is cleared for client work. A part marked "check before client use" (the `licenceNote` fact, shown in the find output) needs the owner's OK before it ships to a client.
3. **App fit** (the `--app` rating): `ready` (drops in) > `swap` (one import line changes) > `packages` (needs packages installed) > `adapt` (Next.js or Tailwind 4 bits to rewrite) > `convert` (plain HTML to turn into a component).
4. **Same color system as the app.** shadcn-based apps (Base44, the TFRS apps) take `colors shadcn` parts as they are. `theme-ready` is best: no fixed colors to swap. `--long` lists a part's fixed colors.
5. **Fewer packages, and primitives the app already uses** (Radix in Base44 and TFRS apps).

6. **Still tied?** Pick the layout that best matches the brief. Brand feel (warm, bold, calm) comes from the app's theme, not from the part, so do not reject a theme-ready part for its demo colors.

Then **look at it** in the private library viewer (https://claude.ai/artifact/NkAUtKUPhX9EPDWqeiJSdw) before you commit to it. In the PR, name the part id and say in one line why you chose it.

Never skip a part for being unusual or "gimmicky". Every part was saved on purpose; choose by fit to the brief, not taste.

## 3. Copy it in

- Copy the part's own files (not `preview.jsx`, `meta.json` or `Demo.*`) into the app at `src/components/library/<source>/<part>/`. If the catalog says `needs stand-ins`, copy its `stand-ins/` folder too.
- Put this header at the top of the main file:
  `// From DSG library <part id> (<licence>, <url>). Changes: <list or "none">.`
- Allowed changes in the copy, and list each one in the header:
  - import paths to the app's own (`@/lib/utils`, `@/components/ui/...`)
  - `motion/react` to `framer-motion` (same API; Base44 has framer-motion)
  - `next/link` to the app's router link, `next/image` to `img`
  - fixed colors to the app's token classes (`bg-blue-500` to `bg-primary`), so the design system decides the colors. The app gets its colors from a system's `design-system/systems/<name>/theme.css` (TFRS, or neutral until a client has a brand); paste it into the app's `index.css`.
  - HTML parts: turn the markup into JSX (`class` to `className`, `for` to `htmlFor`, close every tag) and keep the classes
- Not allowed: changing what the part does, its layout or its animation. If it needs that, it is a new part (see step 5).

## 4. Packages and approvals

- `ready` and `swap` parts need nothing new. `needs stand-ins` is not a package: it means copy the part's `stand-ins/` folder of helper files too.
- `packages` parts list what is missing (`npm run find -- ... --app base44` shows "needs ..."). Base44 installs a package only when the owner names it, and in the TFRS repos a new package is Tier 2. Ask the owner once, with the exact package names and the part they are for.
- daisyUI parts need the daisyUI Tailwind plugin. Do not add it to an app that does not have it without the owner's OK; prefer a shadcn part for the same slot.

## 5. Nothing fits?

Do not build a look-alike inside the app. Write a gap note in the design system repo (`docs/project/ds-gap-list.md`, the `tfrs-component-intake` flow): the slot, the brief, the closest part ids and what is missing.

## 6. Keep the catalog right

- After adding or removing parts in this repo: `npm run catalog`, then commit. `npm run check:catalog` fails if a part has no category or the catalog is stale.
- A part in the wrong slot: add `"catalog": {"category": "...", "slot": "..."}` to its `meta.json` (ids in `library/TAXONOMY.md`) and rebuild. A new kind of part: add a slot to `library/taxonomy.json`.
- A new kind of app: add `library/targets/<app>.json` (what it already has installed) and rebuild; every part gets a rating for it.

## 7. Project design folders

Each project keeps its own choices in a `design/` folder in its own repo (template: `project-template/design/`, read its README). It holds `project.json`, one or more `systems/<name>/`, `picks.json` (same slot shape as a pack) and `AGENTS-DESIGN.md`. When you pick a part for a project, add it to that project's `picks.json` (several parts for one job are fine), then from `design-system/` run `npm run project:check -- <design folder>` and `npm run project:viewer -- <design folder> --out <file>`, and republish the page as the project's private artifact.

## Never

- Edit the library's own copy of a part from an app repo.
- Use a part whose licence is not cleared, or drop a part's licence header.
- Put library code on a public page.
