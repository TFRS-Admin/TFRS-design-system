# TFRS design system v1.2: component reference

Generated index plus usage rules. The API index at the bottom is extracted from the source (`src/components/**`), so it cannot drift; the rules above it are the part a person decides.

## Install into a Base44 app
1. Copy `src/components/ui`, `src/components/tfrs`, `src/lib/utils.js` and `src/styles/tfrs-tokens.css` + `tfrs-base.css` into the app (same paths; the `@/` alias is the Base44 default).
2. Merge `tailwind.config.cjs` (colors read from CSS vars, `animate-marquee`, row heights, `type-*` utilities) and import both CSS files once at the app root.
3. Dependencies: radix (accordion, alert-dialog, avatar, checkbox, dialog, dropdown-menu, label, popover, progress, radio-group, scroll-area, select, separator, slot, switch, tabs, tooltip), `@tanstack/react-table`, `cmdk`, `sonner`, `lucide-react`, `class-variance-authority`, `clsx`, `tailwind-merge`, `tailwindcss-animate`, plus new in v1.2: `react-day-picker@9`, `date-fns@4`, `recharts@2`.
4. Dark brand layer: add `class="dark"` on the root of the configurator and website. Operations apps stay light.

## Rules that apply to every screen
- **Four states.** Any list, table or chart has loading (Skeleton, or `DataTable loading`), empty (`EmptyState`: why it is empty and what to do), error (`ErrorState`: what failed, is data safe, retry) and full. Do not ship a screen with only the full state. See the "States and inputs" screen in the showcase.
- **Destructive actions** go through `AlertDialog` with a title that names exactly what changes. Everything else is undoable with a toast, not a confirm.
- **Color is a token.** No hex and no raw Tailwind palette classes; `scripts/lint-tokens.mjs` fails the build. Red is for destructive or failed only. Gold is never text on white.
- **Titles** are sentence case (`PageHeader`). Uppercase display type is for the brand hero only.
- **Numbers** are tabular (`num` / `font-mono`), money has two decimals in tables.
- **Forms** use `Field` (it wires label, hint, error and aria ids into the control). Validate on submit, focus the first invalid field.
- **Tables:** `DataTable` for lists (sorting, paging, column visibility, bulk bar). Use `FilterBar` above it for field/operator/value filters; keep `searchPlaceholder` for free text.

## Choosing between similar components
| Need | Use | Not |
|---|---|---|
| One value from a long list, searchable | `Combobox` | `Select` (short fixed lists only) |
| Several values | `MultiSelect` | a row of `Checkbox` when there are more than 6 options |
| One date / a span | `DatePicker` / `DateRangePicker` | `Input type=date` (inconsistent across browsers) |
| Side detail that keeps the list visible | `Sheet` | `Dialog` |
| Blocking decision | `Dialog` or `AlertDialog` | a toast |
| Bars with a ghost previous period | `TrendChart` | `Chart` |
| Lines, areas, several series | `Chart` (recharts, token colors, hidden data table) | custom svg |
| Nothing to show / failed to show / still loading | `EmptyState` / `ErrorState` / `Skeleton` | a blank area |

## Not built yet (planned, 21st candidates in the critique)
Kanban and Gantt (job tracker), portal sign-in screen, CPQ line-item editor, global pagination component (DataTable has paging built in).

# API index

## Primitives (components/ui)

| Component | Props | Notes |
|---|---|---|
| `accordion` (Accordion, AccordionItem, AccordionTrigger, AccordionContent) | cva variants / passthrough |  |
| `alert-dialog` (AlertDialog, AlertDialogPortal, AlertDialogOverlay, AlertDialogTrigger…) | cva variants / passthrough | Every destructive action goes through this. The title must say exactly what changes ("Archive 12 SKUs from Whelen?"). |
| `alert` (Alert) | cva variants / passthrough |  |
| `avatar` (Avatar, AvatarImage, AvatarFallback) | cva variants / passthrough |  |
| `badge` (Badge) | className, variant, dot, children, ...props | Status tags: square-cornered tints, like a label on a parts bin. No dot by default; never solid fills (solid red is reserved for destructive buttons). |
| `button` (Button) | cva variants / passthrough |  |
| `calendar` (Calendar) | className, classNames, showOutsideDays, ...props | Wraps react-day-picker v9 (MIT), the engine behind the 21st.dev originui and coss.com calendars, restyled to TFRS tokens. Selected days use bg-primary; ranges use bg-accent so the span reads as one band. Keyboard: arrows, PageUp/Down, Home/End. |
| `card` (Card, CardHeader, CardTitle, CardDescription…) | cva variants / passthrough | Cards on the canvas use a border, no shadow. Elevation is reserved for popovers and dialogs. |
| `checkbox` (Checkbox) | cva variants / passthrough |  |
| `combobox` (Combobox) | cva variants / passthrough | Searchable picker for vendors, vehicles and SKUs. Adapted from 21st.dev "Combobox" (halaska-studio), restyled to TFRS tokens. options: [{ value, label, hint? }] — hint renders in mono on the right (e.g. a SKU or vendor code). |
| `command` (Command, CommandInput, CommandList, CommandEmpty…) | cva variants / passthrough |  |
| `data-table` (SortHeader, DataTable) | column, children | TanStack data table. Adapted from 21st.dev "Complex Data Table" (felipemenezes098) and "Data Table" (wensity). Column meta: { align: 'right', mono: true, label: 'Sell price' }. |
| `date-picker` (DatePicker, DateRangePicker) | cva variants / passthrough | Date and date-range pickers for install windows, job dates and report ranges. Values are Date objects (or { from, to }). Presets on the range picker are for the reports the Hub actually runs: last 7 / 30 days, this month. |
| `dialog` (Dialog, DialogPortal, DialogOverlay, DialogClose…) | cva variants / passthrough |  |
| `dropdown-menu` (DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem…) | cva variants / passthrough |  |
| `field` (Field) | label, hint, error, required, className, children, id: idProp | Field gives its control an id, aria-describedby, aria-invalid and aria-required through context, so it works the same for Input, Textarea, SelectTrigger and Combobox (Select's root can't take an id, its trigger can). |
| `input` (Input) | cva variants / passthrough |  |
| `kbd` (Kbd) | className, ...props |  |
| `label` (Label) | cva variants / passthrough |  |
| `multi-select` (MultiSelect) | cva variants / passthrough | Pick several (vendors, tags, vehicle types). Built on the same cmdk list as Combobox so type-to-filter works the same. Chips are removable with the mouse or Backspace on the focused trigger; the list stays open while you pick. options: [{ value, label, hint? } |
| `popover` (Popover, PopoverTrigger, PopoverContent, PopoverAnchor) | cva variants / passthrough |  |
| `progress` (Progress) | cva variants / passthrough |  |
| `radio-group` (RadioGroup, RadioGroupItem) | cva variants / passthrough |  |
| `scroll-area` (ScrollArea) | cva variants / passthrough |  |
| `select` (Select, SelectGroup, SelectValue, SelectTrigger…) | cva variants / passthrough |  |
| `separator` (Separator) | cva variants / passthrough |  |
| `sheet` (Sheet, SheetTrigger, SheetClose, SheetContent…) | cva variants / passthrough |  |
| `skeleton` (Skeleton) | className, ...props |  |
| `sonner` (Toaster) | cva variants / passthrough | Mount once at the app root. Use toast.success / toast.error / toast.info / toast.warning. Copy rule: past tense, specific, with a count ("Approved 14 price changes"). Errors say what to do next. |
| `switch` (Switch) | cva variants / passthrough |  |
| `table` (Table, TableHeader, TableBody, TableFooter…) | cva variants / passthrough | Dense by default: 40px rows, 13px cells. Numbers: add className="num text-right". SKUs: "type-sku". |
| `tabs` (Tabs, TabsList, TabsTrigger, TabsContent) | cva variants / passthrough | Two looks: "underline" (record pages, the default) and "pill" (compact filters inside cards). |
| `textarea` (Textarea) | cva variants / passthrough |  |
| `tooltip` (Tooltip, TooltipTrigger, TooltipContent, TooltipProvider) | cva variants / passthrough |  |

## TFRS patterns (components/tfrs)

| Component | Props | Notes |
|---|---|---|
| `app-shell` (retired) | | Replaced by the nested sidebar `shell/app-shell` (see AppShell below). The old navy frame was removed in the 2026-12-03 redo. |
| `approval-queue` (ApprovalQueue) | items, onChange, onSelectItem, activeId: activeProp, className, listHeight | Vendor price-file review queue. Adapted from 21st.dev "Approval Queue" (my / karaui): kept the row + bulk selection, status tabs with counts, reject-with-reason dialog, undo toast and j/k/x/a/r keys. Dropped motion/react and the private toast stack (uses sonne |
| `notification-inbox` (NotificationInbox) | items, state, onItemClick, onMarkAllRead, onViewAll, onRetry | Bell + popover inbox with All/Unread tabs. Pattern from 21st.dev "Notification Inbox Popover" (ruixen.ui, #8245), rebuilt clean. Loading, empty, error, full. |
| `activity-timeline` (ActivityTimeline) | groups, state, onRetry | Day-grouped feed on a rail. Pattern from 21st.dev "Activity Timeline" (olewandowski1, #28340), rebuilt clean. All four states. |
| `tag-input` (TagInput) | value, onChange, max, label, invalid | Free-text chips. Enter or comma adds, Backspace removes, click edits. Pattern from 21st.dev "Tags Input" (uilayout.contact, #18100), rebuilt clean. |
| `tree-browser` (TreeBrowser) | nodes, state, selectedId, onSelect, defaultExpanded, label | ARIA tree with counts (State > County > Municipality > Agency). Pattern from 21st.dev "Tree View" (uiable, #27939), rebuilt clean. All four states. |
| `chart` (Chart) | data, config, xKey, kind, format, height, title, className | Recharts wrapped on TFRS tokens (the shadcn/21st "Chart" pattern: one config object, no hex in call sites). Use TrendChart (insights.jsx) for a single bar series with a ghost previous period; use this for lines, areas and multi-series comparisons (margin by ve |
| `choice-card` (ChoiceCardGroup) | type, options, value, onValueChange, className, ...props | Configurator options with a price add-on. Adapted from 21st.dev "Choice Cards" (felipemenezes098). Single choice: <ChoiceCardGroup type="single">; add-ons: type="multiple". The whole card is the control. |
| `document-grid` (DocumentGrid) | cva variants / passthrough | Document inbox cards for vendor price files, spec sheets, POs and install photos. Pattern modelled on paperless-ngx (GPL-3.0), which Travis saved on 21st.dev: card grid with a file preview, correspondent, date, tag chips and multi-select for bulk actions. Clea |
| `empty-state` (EmptyState) | icon, title, description, action, size, className | Adapted from 21st.dev "Empty State" (wensity). Always say why it's empty and what to do next. |
| `error-state` (ErrorState) | kind, title, description, onRetry, detail, size, className | Failed-load state. Say what failed, whether the data is safe, and what to do. Pair with EmptyState (nothing to show) and Skeleton (still loading) so every data surface has all three. kind: 'error' (default) / 'offline' / 'forbidden' |
| `feature-grid` (FeatureGrid) | items, className, columns | Services list for tx1rs.com. Started from 21st.dev "Feature Grid Spotlight" (feature-08); the pointer spotlight and icon tiles were removed in the v1.1 polish because they read as template filler. What's left is the hairline grid and real content: what the ser |
| `file-dropzone` (FileDropzone) | accept,.csv', maxSizeMB, onFiles, files, onRemove, label, hint, className | Vendor price-file upload. Adapted from 21st.dev "File Dropzone" (amankaushik481): kept accept/reject drag states, type + size validation and the live region; simplified upload progress to a prop. |
| `filter-bar` (FilterBar) | fields, value, onChange, className, label | Field · operator · value filter tokens for big tables (SKU catalog, quotes, jobs). Adapted from 21st.dev "Filter Token Bar" (Travis's TFRS list): kept the token model and roving-tabindex toolbar, replaced framer-motion, zinc/blue colors and the custom portal w |
| `insights` (MetricsBar, TrendChart, BarList) | metrics, className | Reporting pieces modelled on the Umami (MIT) and Metabase (AGPL) dashboards Travis saved on 21st.dev. Clean-room: only the layout ideas were taken (metric strip with period compare, bar chart with a ghost previous period, ranked breakdown lists with inline bar |
| `logo-cloud` (LogoCloud) | items, label, speed, scroll, className | "Agencies we equip" strip for tx1rs.com. Adapted from 21st.dev "Logo Cloud Marquee" (logo-cloud-3): kept the edge-faded marquee, dropped @remixicon and the inline keyframes for the preset's `animate-marquee`. Pauses on hover and has a pause button (WCAG 2.2.2) |
| `media-grid` (MediaGrid) | cva variants / passthrough | Product and install-photo grid for SKU records and job closeouts. Pattern modelled on Immich (AGPL-3.0), which Travis saved on 21st.dev: date-grouped square tiles, a check that appears on hover or once selection starts, shift-click range select, and a lightbox |
| `page-header` (PageHeader) | eyebrow, crumbs, title, status, description, meta, actions, className | Record and list page header. crumbs is a plain path ("Catalog / Whelen"), not an uppercase eyebrow. Title is sentence case. meta is one line of facts (counts, dates, owner), not a marketing sentence. |
| `price-delta` (PriceDelta, DiffField) | from, to, tone, className | ▲/▼ with a word for screen readers. For sell price, up is neutral-to-bad for the customer, so tone is opt-in. Field-level diff for review screens: old value struck through in muted, new value in foreground. |
| `quote-request` (QuoteRequest) | onSubmit, className, phone, promises, text: 'You get a line-item build sheet with part numbers before anyone t | "Request a quote / schedule an install" for agencies on tx1rs.com. Adapted from 21st.dev "Appointment Booking Split" (booking-2): kept the split layout (promise panel + form) and the service-type cards; swapped the car-service fields for agency, unit and insta |
| `request-inspector` (RequestInspector) | call, onRetry, className | Sync-log inspector for Shopify, QuickBooks and Monday calls made by the Hub. Pattern modelled on Hoppscotch (MIT, Vue), which Travis saved on 21st.dev: method + URL bar, status / time / size line, and Body / Headers tabs for request and response. Rebuilt in Re |
| `stat-card` (Sparkline, StatCard) | values, className | Adapted from 21st.dev "Stat Card" (aadixc0de / chatcn): its private --chatcn-* palette and injected <style> were removed and replaced with TFRS semantic tokens. Delta tone follows which direction is good news. |
| `status-badge` (STATUS, StatusBadge) | cva variants / passthrough | One map for every app, so "Pending review" looks the same in the Hub, CPQ and job tracker. |
| `stepper` (Stepper) | steps, current, onStepClick, className | Configurator progress. Adapted from 21st.dev "Configuration Stepper" (shadcnspace): replaced its hard-coded teal completed color with tokens, made it an ordered list with aria-current, and dropped motion/react. steps: [{ id, title, description? }]. Completed s |

## App shell v2: nested sidebar (v2.0.0, `src/components/tfrs/shell`)

The sidebar Travis chose (GoHighLevel sub-account layout, screen recording 2026-12-03) for every TFRS app except the configurator: the ops hub, Client Hub and the logged-in website (client and employee portals). Layout, left to right: workspace rail | main menu | section panel (opens beside the menu) | content, with a breadcrumb top bar. At 390 px the main menu opens as a drawer and sections expand in place.

What it does, as in the recording:
- Main menu: workspace name with Customize and Collapse buttons; Launchpad card with a progress line and Quick actions; **Pinned** (the person's shortcuts) and **Recent** (last 4 pages visited; "View all" opens search), both also kept in their normal section below; sections with icons and a chevron; Settings under a divider.
- Clicking a section opens a **panel** beside the menu with its title and a close button. Items have icons, a pin that fills when pinned (appears on hover or focus), and a chevron when they hold more items, which open in place. The current page is a boxed row.
- **Breadcrumb top bar**: every crumb is a menu. The first lists every section with fly-out submenus (a check marks where you are); the others list their siblings.
- **Collapse to icons**: the rail hides, the logo becomes a workspace menu, every section is an icon with a tooltip, and the icon opens the same panel.
- **Editable per person**: pin and unpin, and Customize menu to rename, pin, show or hide, and reorder. Stored by the app per user.

| Component | Props | Notes |
|---|---|---|
| `AppShell` (alias `AppShellV2`) | workspaces, agency, workspaceId, onWorkspaceChange, nav, activeId, onNavigate, product, roles, launchpad, quickActions, initialRecents, customization, onCustomizationChange, onCustomizationReset, user, onSignOut, actions, defaultCollapsed | The frame. Ctrl K opens page search over the visible menu. Passing `onCustomizationChange` turns on pinning and Customize menu |
| `NavCustomizer` | open, onOpenChange, nav, value, onChange, onReset | Rename, pin, show or hide, move up or down. No drag and drop, so keyboard and screen reader work. Admin defaults use the same value shape |
| helpers | `filterNav`, `applyNavCustomization`, `flattenNav`, `ancestorIds`, `findPath`, `firstLeaf`, `itemById`, `moveInCustomization`, `toggleHidden`, `togglePin`, `renameItem` | Pure functions in `nav-utils.js` |

Workspaces are sub-accounts of one internal app (Travis, 2026-12-03): `workspaces: [{ id, name, short, roles? }]`; a workspace with `roles` shows only to those roles, and leadership (the agency view) has every role. Menu content rules: see MENUS.md.

Nav shape: `[{ id, items: [{ id, label, icon?, href?, badge?, roles?, children?: [...] }] }]`. The group with id `footer` sits under the divider (Settings). An item with `roles` shows only to those roles (the server still enforces access). Parents with no visible children and no link disappear. `customization` = `{ pins, hidden, renamed, order }`.

Rules: the menu uses the page surface tokens (light panel, white active row), so it follows light and dark. Gold is only the Launchpad progress line. Anything a person can open is reachable by keyboard; menus open with Enter or Space, close with Escape.


## v2.0.0 additions: board, quote lines, sign-in, configurator kit (`src/components/tfrs`)

| Component | Props | Notes |
|---|---|---|
| `Board` | groups [{id, name, color, rows}], columns [{id, label, type: text/number/money/status, sum?, options?}], onCellChange, onAddRow, readOnly, loading, error | Monday-style board: colored collapsible groups (inventory by vendor, job tracker), click a cell to edit (Enter saves, Escape cancels), status menus, group totals, loading, empty and error states. Group colors use chart tokens. Window long lists in the app (7,200 rows target). Kanban, calendar and Gantt come in v2.1.0 |
| `LineItemEditor`, `QuoteSummary` | lines [{id, sku, name, qty, price or null}], onChange, catalog | CPQ lines. No typed prices: price comes from the catalog and freezes on the line. Null price shows "Priced by sales" and stays out of the total. Never shows cost or margin. Helpers `roundCents` (half up), `money`, `lineTotal`, `quoteTotals` |
| `SignInCard`, `MfaCard`, `ResetPasswordCard` | onSubmit, loading, error {title, body}, fieldErrors | One account for the internal app, portals and configurator. Errors say what to do next and never reveal whether an email exists. Code field keeps digits only |
| `StageViewer` | views [{id, label, src, alt}], view, onViewChange, children | Light steel stage (tokens `stage`, `stage-foreground`, `stage-border`) under the vehicle; one locked square render size; overlays go in children |
| `OptionCard`, `CompactCheckRow`, `ChipModal` | see source | Selectable option (radio or checkbox) with live price or "Priced by sales"; dense row for small parts; chip picker dialog |
| `FlashPatternPreview` | pattern {name, phases [{ms, on}]}, lanes [{id, label, color}], animate=false | Shared pattern catalog preview. Animation is off until Travis says on, and it also respects reduced motion; off shows a static phase strip |

Checks: `scripts/verify-kit.mjs` (behavior and axe, light, dark, 390 px).

## Page templates (`templates.jsx`)
`ListPage` (header, optional filter bar, full-width table), `RecordPage` (header, content, optional side column), `BoardPage` (header, toolbar, board). Layout only. Marketing pages use Hero, FeatureGrid, LogoCloud and QuoteRequest; the configurator uses the kit above. Standards: STANDARDS.md.
