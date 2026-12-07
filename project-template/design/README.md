# Project design folder

This folder is where one project keeps its own look and the parts it chose. Copy it into the project's repo as `design/` (or make it with `npm run project:new` in the design-system repo).

| Item | What it is |
|---|---|
| `project.json` | The project's name, what it is for, and which design system shows first |
| `systems/<name>/` | One folder per design system for this project (colors, fonts, style). Start with `starter`; add a folder per brand, such as a client's colors next to a neutral draft |
| `picks.json` | The chosen parts, grouped by where each is used |
| `AGENTS-DESIGN.md` | The rules coding agents follow when building this project's screens |
| `viewer.html` | The picture of all this, shown as a Claude artifact: Chosen parts (click-through gallery and full pages), All parts (live wireframe board) and the Design system. Never edit by hand |

## How a pick is written

Each entry in `picks.json` has a `slots` list. One slot is one job on the page:

```json
{
  "role": "Hero",
  "slot": "hero",
  "pick": "oss-magicui/hero-video-dialog",
  "alternates": ["oss-launch-ui/ui-hero-section"],
  "note": "Default for the home page; alternate for landing pages."
}
```

- `pick` is the default part. `alternates` are other parts kept for the same job. Keeping several is normal, so nothing is dropped for looking like another part.
- Part ids come from the library catalog (`npm run find -- <word>` in the design-system repo).
- Nothing suitable yet? Write the slot with no `pick` and a `gap` note saying what is missing.

## Pages (full-size templates)

`picks.json` can also hold a `pages` list. Each page is a name and the roles it is made of, top to bottom:

```json
"pages": [{ "id": "home", "name": "Home page", "for": "Marketing home", "sections": ["Top bar", "Hero", "Pricing", "Footer"] }]
```

The viewer shows each page at desktop, tablet or phone width; hover a section to swap in the alternates. With no `pages`, one page of every role is built.

## The design system folder

Each `systems/<name>/` holds `theme.css` (the color tokens every part reads) and `system.json`, which fills the Design system view: name and principles, `brand` (wordmark, mark letter, colors, font: draws the logo placeholders), `typography` (typefaces and scale), `spacing`, `radius`, `elevation`, `grid`, `iconography`, `motion`, `imagery` and `voice`. Anything left out is skipped or given a neutral default. Real logo files go in `systems/<name>/brand/` as `logo.svg`, `wordmark.svg` and `mark.svg` and replace the placeholders.

## Seeing it

In the design-system repo: `npm run project:viewer -- <this folder>`. The result is one small file of only this project's parts. Publish it as a private Claude artifact; republish after every change to the picks or systems.

## Checking it

`npm run project:check -- <this folder>` makes sure every part exists in the library, has a licence cleared for client work, and that each system folder is complete.
