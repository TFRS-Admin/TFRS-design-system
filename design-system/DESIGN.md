# TFRS Design System v1.0

One system for every TFRS app: the Fleet Database (Hub), CPQ, job tracker, configurator and tx1rs.com. It is shadcn (new-york, JSX) on Radix and Tailwind 3.4, so it drops into any Base44 app as file replacements.

Showcase: `showcase/tfrs-design-system.html` (also published as a private artifact). Six reference screens: System, Hub dashboard, SKU catalog, Price review, SKU record, Configurator.

## 1. How it's built

```
tokens/tokens.json  ──build-tokens──▶  src/styles/tfrs-tokens.css  ──▶ tailwind.config.cjs ──▶ components
  Tier 1 primitives                     (HSL channels, light + .dark)     (semantic names only)
  Tier 2 semantic (light / dark)
  Tier 3 component (radius, heights)
```

- **Edit tokens only in `tokens/tokens.json`.** Run `node scripts/build-tokens.mjs`. It writes the CSS and refuses to finish if any text pair drops below 4.5:1 or any focus ring, input border or control edge drops below 3:1.
- **Components never use a primitive or a raw color.** `node scripts/lint-tokens.mjs` fails on any hex value, `text-white`/`bg-black`, or raw palette class (`bg-teal-400`).
- **Every change runs the verification loop:** `node scripts/verify.mjs` against a running build. It screenshots all six screens in light and dark at desktop and phone widths, runs axe-core (WCAG 2.2 AA) on each, checks for horizontal overflow and console errors, and runs keyboard tests (dialog focus trap, combobox type-to-filter, approval queue j/a/r, data-table select-all, skip link).

### Results at release (2026-11-27)
| Gate | Result |
|---|---|
| Contrast pairs (light + dark) | 58 of 58 pass. Run 1 failed 3: the light input border (2.9:1), the dark input border (2.9:1) and the gold focus ring on white (2.3:1). All three were fixed in tokens. |
| axe-core, 20 screen/theme combos + open dialogs, lightbox, filtered catalog, document selection and quote form errors | 0 violations. Run 1 found 9 issues: tabs used as filters with no panel, Select not receiving its Field label, a 63px phone overflow in the review screen, and a skip-link test. All fixed, and the Field fix changed the kit API (see Field below). |
| Raw-color lint | 0 raw colors in 49 component files |
| Behavior tests | 14 of 14 pass (adds filter bar, quote form, document select, lightbox arrow keys, inspector tabs) |

## v1.1 polish (2026-11-27)

Travis picked v1.0 over the kit and said it still read as AI-generated. A screen-by-screen critique found 13 causes (full list and before/after screenshots on the showcase "Before / after" tab). The rules that came out of it:

- **Titles:** sentence case, `type-h1` (text-2xl semibold). A plain breadcrumb above, one line of facts below. Uppercase Archivo Narrow (`type-display`) only for the logo and one brand headline per page.
- **Eyebrows:** `type-eyebrow` is for column and group labels, not decoration above every heading.
- **Tags:** square corners, no dot by default (`<Badge dot>` to opt in).
- **No decoration without a job:** no radial glows, cursor spotlights, icon-in-a-square tiles, icons on primary CTAs, fake thumbnails or scrolling marquees (LogoCloud is static unless `scroll`).
- **Dashboards:** compact metric strip plus a work queue (type, item, detail, age, action). Counts show absolute change, rates show points, money shows %. Chart titles state the finding.
- **Content:** real part numbers, vendors and prices. No slogans in software. No invented customers on public pages.
- **Shape:** card radius 6px. Lists are tables or divided rows; cards only for things that are things.
- **Underline tabs** scroll sideways on narrow screens.

## 2. Two layers, one token set

| Layer | Where | Look |
|---|---|---|
| **Operations** (light, `:root`) | Hub, CPQ, job tracker, employee portal | Warm off-white canvas, white cards, navy primary buttons, navy sidebar in both modes. Gold appears only as fills, rules and focus. |
| **Brand** (dark, `.dark` on `<html>`) | tx1rs.com, configurator, customer portal | Navy canvas, gold primary CTAs, Archivo Narrow display type in uppercase, 16px body. |

The components are the same in both layers. Only the tokens change.

## 3. Color rules

1. **Red is for emergencies.** `destructive` covers deletes, rejects, failed syncs, out of stock and the logo, nothing else. Status uses tinted badges (`bg-*-subtle` with `text-*-text`), never solid red fills.
2. **Gold is never text on white** (2.3:1). In light mode gold is a fill with navy text (`bg-brand text-brand-foreground`), the active-nav rule, or a link underline. The light-mode focus ring is dark gold `gold.700` (5.4:1). Bright gold is used only in dark mode.
3. **Status is one map in every app.** `StatusBadge status="pending"` renders the same chip in the Hub, CPQ and job tracker. Keys: approved, in_stock, active, synced, complete, pending, low_stock, in_progress, scheduled, draft, quoted, rejected, failed, out_of_stock, overdue, archived, inactive.
4. **Semantic tokens:** background, foreground, card, popover, primary, secondary, muted, accent, brand, destructive (plus `-subtle` and `-text`), success / warning / info (each with `DEFAULT`, `subtle`, `text`), border, input, ring, sidebar-*, chart-1 to chart-5.

## 4. Type

| Class | Use |
|---|---|
| `.type-display` | Marketing hero. Archivo Narrow 700, uppercase, fluid 36 to 72px |
| `.type-h1` | Page titles. Archivo Narrow 700, uppercase, 30px |
| `.type-h2` / `.type-h3` | Section and card headings in Archivo 600 |
| `.type-eyebrow` | Breadcrumbs and labels: 12px uppercase, tracked out, muted |
| `.type-sku` | SKUs, part numbers and prices in tables: JetBrains Mono 13px |
| `.num` | Tabular numerals. Use it on any column of numbers and right-align the column |

Internal apps use a 14px body and 13px table cells. The brand layer uses a 16px body.

## 5. Space, radius, density
4px grid with steps 1, 2, 3, 4, 6, 8, 12, 16 and 24. Radius is 6px (`--radius`), and badges are pills. Component tokens: `h-control` (36px) for every input, select and button, `h-control-sm` (32px), `h-row` (40px) for table rows, `h-row-compact` (32px). Cards use a border with no shadow. `shadow-pop` is for popovers, menus, dialogs and toasts only.

## 6. Components

### Primitives (`src/components/ui`, shadcn-compatible names and exports)
Button (default, brand, secondary, outline, ghost, destructive, destructive-outline and link variants; sm, lg, icon and icon-sm sizes; `loading`) · Badge (neutral, success, warning, info, danger, brand, outline; `dot`) · Input (`startIcon`, `endIcon`, `invalid`) · Textarea · Label (`required`) · **Field** · Card · Separator · Skeleton · Kbd · Avatar · Checkbox (indeterminate) · Switch · RadioGroup · Select · Popover · Command · Combobox (`options: [{value, label, hint}]`) · Dialog · AlertDialog · Tooltip · Toaster/toast (sonner) · Alert (info, success, warning, danger; `action`) · DropdownMenu (`destructive` items) · Progress (`tone`) · Sheet · Tabs (`variant="underline"` for record pages, `"pill"` for filters) · Accordion · ScrollArea · Table · DataTable (TanStack: search, sort with `aria-sort`, select-all, bulk bar, column visibility, pagination, empty state, `meta: {align:'right', mono:true}`)

**Field** passes id, `aria-describedby`, `aria-invalid` and `aria-required` to its control through context, so it works with Input, Textarea, SelectTrigger and Combobox:
```jsx
<Field label="Vendor cost" hint="Before freight." error={errors.cost} required>
  <Input startIcon={<span>$</span>} className="num font-mono" />
</Field>
```

### TFRS patterns (`src/components/tfrs`), adapted from the curated 21st.dev list
| Component | 21st.dev source | What changed |
|---|---|---|
| AppShell (nested sidebar) | GoHighLevel layout from Travis's video, 21st Sidebar and Dashboard Shell for details | Workspace rail, Pinned and Recent, sections with panels, customize, icon collapse, breadcrumb menus, phone drawer, skip link. The old navy AppShell is retired |
| ApprovalQueue | Approval Queue (my / karaui) | Retargeted to SKU price changes. Kept tabs with counts, bulk bar, reject-reason dialog, undo toast and j/k/x/a/r keys. Dropped motion/react and the private toast stack |
| NotificationInbox, ActivityTimeline, TagInput, TreeBrowser | 21st.dev picks 8245, 28340, 18100, 27939 (see COMPONENT-SOURCING-BATCH-1) | Patterns only, rebuilt clean on our parts; licences not stated on 21st, so no source code was copied. No animation libraries, no new dependencies. |
| StatCard + Sparkline | Stat Card (aadixc0de / chatcn) | Removed its injected `--chatcn-*` palette. Delta tone follows `goodDirection` |
| Stepper | Configuration Stepper (shadcnspace) | Replaced the hard-coded teal. Now an `<ol>` with `aria-current="step"`; only completed steps can be clicked |
| ChoiceCardGroup | Choice Cards (felipemenezes098) | Whole card is the Radix radio or checkbox. Price add-on in mono |
| FileDropzone | File Dropzone (amankaushik481) | Kept type and size validation and the live region. Progress is a prop |
| EmptyState | Empty State (wensity) | Tokens only |
| DataTable | Complex Data Table (felipemenezes098), Data Table (wensity) | Built on the kit's Table, Checkbox and DropdownMenu |
| FilterBar (+ applyFilters) | Filter Token Bar (Travis's list) | Kept field · operator · value tokens and the roving-tabindex toolbar. Dropped framer-motion, zinc/blue and the custom portal for Radix Popover, cmdk and DropdownMenu. Backspace on a focused token removes it |
| QuoteRequest | Appointment Booking Split (booking-2) | UK car-service form became an agency quote / install request: agency, contact, job type cards, vehicle, units, install window, notes. Built on Field, ChoiceCardGroup and Select; submit focuses the first invalid field |
| FeatureGrid | Feature Grid Spotlight (feature-08) | Kept the hairline grid and pointer spotlight; brand token instead of `--warm`, crosshair decor removed, spotlight off for touch and reduced motion |
| LogoCloud | Logo Cloud Marquee (logo-cloud-3) | Dropped @remixicon and inline keyframes for the preset's `animate-marquee`. Pause button (WCAG 2.2.2), pauses on hover, static wrapped list with reduced motion, duplicate track aria-hidden |
| MetricsBar, TrendChart, BarList (`insights.jsx`) | Umami (MIT) and Metabase (AGPL) apps | Pattern only, clean-room: metric strip with period compare, bars with ghost previous period plus a screen-reader table, ranked lists with inline bars |
| DocumentGrid | paperless-ngx app (GPL-3.0) | Pattern only, clean-room: file-type preview, sender, date, tag chips, multi-select. Whole card opens the doc; price files route to review |
| MediaGrid | Immich app (AGPL-3.0) | Pattern only, clean-room: date-grouped tiles, select check on hover, shift-click range, lightbox with arrow keys |
| RequestInspector | Hoppscotch app (MIT, Vue) | Rebuilt in React: method + URL bar, status/time/size, Body/Headers tabs for request and response, copy, retry |
| PageHeader, StatusBadge, PriceDelta, DiffField | none (new) | Review-screen diff: old value struck through, new value bold, ▲/▼ delta with a screen-reader word |

### App shell v2 (2026-12-03, v2.0.0 in progress)
The nested sidebar copies the GoHighLevel layout Travis recorded: workspace rail, main menu with Launchpad, Recents and pinned items, a section panel that opens beside it, breadcrumb crumbs that are menus, and collapse to icons. Editable per person (pin, rename, hide, reorder). Rebuilt clean on the kit's primitives; no outside code copied. Replaces `AppShell` for all apps except the configurator. See DESIGN-COMPONENTS.md.

## 7. Patterns
- **Review and approve:** ApprovalQueue on the left and a DiffField detail card on the right. Approve uses the primary button. Reject uses destructive-outline and always asks for a reason.
- **Record page:** PageHeader (eyebrow, title, StatusBadge, actions), then underline Tabs (Overview, Pricing, Content/SEO, History), then a Card holding a 2-column Field grid with Discard and Save in the CardFooter.
- **Lists:** PageHeader, then a FilterBar for structured filters, then a DataTable. SKUs are links with the gold underline. Money is right-aligned mono. Status columns use StatusBadge.
- **Destructive actions:** always an AlertDialog whose title says exactly what changes ("Archive 12 SKUs from Whelen?") and whose action button repeats it.
- **Public pages (tx1rs.com):** brand layer. Hero, LogoCloud, FeatureGrid of services, then QuoteRequest. Agency names in the showcase are placeholders until Travis supplies the real list.
- **Apps from 21st.dev:** the saved "apps" are whole open-source products (Svelte, Vue, Python, Next.js). Immich, Metabase and paperless-ngx are AGPL/GPL, so take layout ideas only and never paste their code into a Base44 app. Umami and Hoppscotch are MIT.
- **Underline tabs** scroll sideways on narrow screens instead of overflowing.
- **Toasts:** past tense, specific, with a count ("Approved 14 price changes"). Errors say what to do next.

## 8. Install into a Base44 app
1. Copy `src/styles/` and `src/index.css`, and replace the app's `src/index.css`.
2. Replace `tailwind.config.js` with `tailwind.config.cjs` (rename it to `.js` if the app uses CommonJS). Run `npm i tailwindcss-animate` if the app doesn't already have it.
3. Copy `src/lib/utils.js`, `src/components/ui/*` and `src/components/tfrs/*`.
4. Run `npm i @tanstack/react-table@8 cmdk` if they're missing. Everything else (Radix, cva, clsx, tailwind-merge, sonner, lucide) already ships with Base44. Full list: `dependencies.json`.
5. Mount `<Toaster />` once at the root. Brand-layer apps add `class="dark"` to `<html>`.

## 9. Governance
- **Version:** semver. Changing a token value is a minor bump. Renaming or removing a token or prop is a major bump and needs a migration note here.
- **Adding something from 21st.dev:** pull it with `get_component`, rebuild it on kit primitives, strip every raw color, add it to the showcase, then run all three gates. It isn't in the system until they pass.
- **Gaps:** if no component fits, write a gap note (need, what you tried, proposed API) before building one inside an app.


## v1.2 (2026-11-28): gaps from the production-readiness critique
Added after [critique-2026-11-28.md](reports/critique-2026-11-28.md):
- **States:** `ErrorState` (error / offline / no access), `DataTable loading` (skeleton rows, `aria-busy`) and `errorState`, a "States and inputs" screen with a 500-row, long-name stress table.
- **Inputs:** `Calendar`, `DatePicker`, `DateRangePicker` (react-day-picker 9, presets for 7 / 30 days / this month), `MultiSelect` (chips, "+N more", Backspace removes).
- **Charts:** `Chart` (recharts on chart tokens: line, area, bar, hidden data table). `TrendChart` stays for single-series bars with a ghost previous period.
- **Docs:** [DESIGN-COMPONENTS.md](DESIGN-COMPONENTS.md) has install steps, the four-states rule, a "which component" table and an API index extracted from source.
- **Gates:** 55 component files, 26 behavior tests, axe 0 across 12 screens x light/dark x desktop/phone.
- **Still open:** never installed in a real Base44 app, no git repo or tag (needs a GitHub repo from Travis), kanban / Gantt / sign-in / CPQ line-item editor not built.
