# Saved component library

Anything saved here shows up in the private viewer (`npm run viewer`, then publish `dist-viewer/index.html` as an artifact).

## Where things go
`library/<where it came from>/<component name>/`
- `Component.jsx` (or any files the component needs): the code as downloaded.
- `preview.jsx`: a tiny file that shows the component with sample content (default export).
- `meta.json`: `{ "name", "source", "license", "tags", "notes", "bg" }`. `license` is required: write "paid, internal use" for bought components. `bg` is `light` or `dark`. Optional `"wide": true` shows the card full width (use for page layouts and wide rows).

## Catalog
Every part is listed in `catalog/` (start at `catalog/README.md`) with its category, slot, fit facts and Base44 rating. After adding or removing parts, run `npm run catalog` and commit the result; `npm run check:catalog` fails if a part has no category or the catalog is out of date. Categories and slots: `TAXONOMY.md`.

## Rules
- Paid or licensed components stay in this private repo and the private viewer. Never publish the viewer, or anything from `library/`, to a public page (the GitHub Pages demo builds only the public showcase, which does not include `library/`).
- Run `npm run check:library` to see what is missing (a package that is not installed, a missing preview). Installing a package is a dependency change, so it needs the owner's approval.
- To show a design system in the viewer, add `systems/<name>/system.json`.
