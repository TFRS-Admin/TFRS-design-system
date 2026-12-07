# Project design folder

This folder is where one project keeps its own look and the parts it chose. Copy it into the project's repo as `design/` (or make it with `npm run project:new` in the design-system repo).

| Item | What it is |
|---|---|
| `project.json` | The project's name, what it is for, and which design system shows first |
| `systems/<name>/` | One folder per design system for this project (colors, fonts, style). Start with `starter`; add a folder per brand, such as a client's colors next to a neutral draft |
| `picks.json` | The chosen parts, grouped by where each is used |
| `AGENTS-DESIGN.md` | The rules coding agents follow when building this project's screens |
| `viewer.html` | The picture of all this: built from the three items above, shown as a Claude artifact. Never edit by hand |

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

## Seeing it

In the design-system repo: `npm run project:viewer -- <this folder>`. The result is one small file of only this project's parts. Publish it as a private Claude artifact; republish after every change to the picks or systems.

## Checking it

`npm run project:check -- <this folder>` makes sure every part exists in the library, has a licence cleared for client work, and that each system folder is complete.
