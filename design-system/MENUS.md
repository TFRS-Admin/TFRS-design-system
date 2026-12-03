# TFRS menu structure rules

How every app's sidebar is organized, so a person who learns one TFRS app can find things in the next. The sidebar component is described in DESIGN-COMPONENTS.md ("App shell v2"). These rules decide what goes in it.

## Rules
1. **One job per section, named with the noun a person says out loud.** Catalog, Vendors, Inventory, Purchasing. Not "Management", "Tools" or "Misc".
2. **At most 7 sections, at most 3 levels** (section, page, sub-page). If a section has more than 8 pages, split it.
3. **Order by how often it is used, then by the order work happens.** Dashboard first. Day-to-day work next. Connections and Settings last, under the divider or at the bottom.
4. **Top block = Pinned, then Recent.** Pinned is the person's own shortcuts (up to 6). Recent is the last 4 pages visited that are not pinned. Everything shown there also stays in its own section below, so the menu is complete without the shortcuts.
5. **Same words everywhere.** A page is called the same thing in the menu, the breadcrumb, the page title and search. SKU lists say "Parts (SKUs)", vendors say "Vendors", and so on.
6. **Plural nouns for lists, verbs only for actions** (Quick actions: New SKU, New purchase order).
7. **Admin-only pages are hidden, not greyed out** (`roles`). Cost and markup, Connections and Users show to admin only; the server still enforces it.
8. **Badges only for work waiting** (Price review 5, Low stock 3, Review queue 8). Never for decoration.
9. **Same section names across hubs where the idea is the same.** Dashboard first, Settings last, Connections for outside systems.

## Menus by app (labels used in the showcase)
**Vendor and Catalog Hub**: Dashboard | Catalog (Parts (SKUs), Products and families, Categories, Manufacturers, Vehicle fitment, Bundles, Product content) | Vendors (All vendors, Distributors, Price lists > Upload a list / Import history, Price review, Terms and portals) | Inventory (Stock by vendor, Low stock, Adjustments) | Purchasing (Purchase orders, Receiving, Vendor quotes) | Connections, admin (Catalog feed, Shopify store, QuickBooks items) | Settings (Users and roles, Cost and markup, Audit log).

**Client Hub**: Dashboard | Clients (States, Counties, Municipalities, Agencies, Companies, Contacts; the State > County > Municipality > Agency order of the hierarchy) | Fleet (Vehicles, Installed equipment, Fleet imports) | Intelligence (Review queue, Sources, Website visits) | Portal access (Accounts, Invitations, Client requests) | Settings (Custom fields, GoHighLevel sync).

**Client portal (agency buyer)**: Home | Saved builds | Quotes (Open, Past) | My agency (Contacts, Fleet, Equipment) | Requests | Team (buyer only). Nothing about cost, margin or other agencies.

**Employee portal (staff)**: Home | Links to Vendor and Catalog Hub, Client Hub, Operations tools. Jobs join when the Operations Hub exists.

**Operations Hub (later)**: Dashboard | Jobs | Schedule | Purchasing | Finance (admin) | Settings.

## Check before adding a menu item
Can a person say what it is in two words? Does it fit an existing section? Is it used weekly (else it belongs in search or inside a page)? Is it admin only?
