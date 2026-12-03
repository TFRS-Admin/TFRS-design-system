# TFRS design standards (v2)

The short list every screen in every TFRS app must meet. The gates in `scripts/` check most of it; the rest is a review checklist. Details: DESIGN.md (look), DESIGN-COMPONENTS.md (parts), MENUS.md (menus).

## Always (checked by scripts)
- **Tokens only.** No hex values or raw palette classes. `node scripts/lint-tokens.mjs` fails otherwise.
- **Contrast.** 4.5:1 for text, 3:1 for icons and input borders, light and dark. `node scripts/build-tokens.mjs` fails otherwise.
- **Accessibility.** WCAG 2.2 AA, 0 serious or critical axe findings, keyboard path for everything, visible focus. `verify.mjs`, `verify-shell.mjs`, `verify-kit.mjs`.
- **Phone.** Works at 390 px with no sideways page scroll. Wide tables and boards scroll inside their own box.
- **Four states** on every list, table, board and chart: loading, empty (says what to do next), error (says what to do next), full.

## Review checklist
- One h1 per page, sentence case titles, plain words ("Price review", not "Pricing governance workspace").
- Pages use a template (`ListPage`, `RecordPage`, `BoardPage`) and the app shell. No extra breadcrumb inside the shell.
- No cost or margin outside admin screens. Prices shown come from the catalog and are frozen on quotes.
- Real content (parts, vendors, prices). Placeholders say they are placeholders. No invented customers, agency names or ratings.
- Red only for failed or destructive. Gold never as text on white.
- Menus follow MENUS.md.

## Configurator (brand layer) standards
- **Render size:** every vehicle view is one locked square (about 1563 x 1563). A vehicle can swap in without re-tuning.
- **Stage:** light steel under the vehicle (`stage` tokens), dark chrome around it.
- **Flash patterns:** one shared pattern catalog (patterns, phases, timing) used by every vehicle. Animation is off until Travis says on; reduced motion always wins.
- **Placement:** where each light or part sits on each vehicle is stored data, computed up front, never nudged by hand in the page.
- **Prices:** live from the catalog. No price shows "Priced by sales". Whelen shows "Quote by sales". Totals say "Equipment only. Install is quoted separately."

## Performance budget
- Board of 7,200 rows: scrolls without lag (the app windows the rows); a cell edit shows within 100 ms.
- First screen of any page paints under 2 s on a mid-range phone over 4G.

## Data shapes the configurator shares (spec only; the data lives in the configurator and the catalog)
**Flash pattern catalog** (one file for every vehicle): `{ id, name, phases: [{ ms, on: [laneIndex] }] }`. Lanes are named per light group (left, right, front, rear). Timing is in milliseconds. The preview component reads this shape.

**Placement data** (per vehicle view and part): `{ vehicle, view, option_id, x, y, width, rotation }`, all as fractions of the locked square render (0 to 1), computed once from the render and stored. The admin Position tool only checks this data; it is not how parts are normally placed.
