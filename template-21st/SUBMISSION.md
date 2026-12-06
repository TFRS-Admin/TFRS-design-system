# 21st.dev template listing (ready to paste)

Checked against help.21st.dev on 2026-12-06. A 21st.dev template is a listing, not a repo format:
it needs a name, a live demo URL, a cover image, a description and tags. It lands as a **draft** and
goes to 21st.dev moderation. Nothing in this repo is submitted yet.

## Fields

| 21st.dev field | Value |
|---|---|
| Name | TFRS Design System: fleet operations dashboard kit |
| Live demo URL | `https://tfrs-admin.github.io/TFRS-design-system/` (live after the one-time Pages step below) |
| Cover image | `previews/01-hub-dashboard.png` (2880 x 1800) |
| More images | `previews/02` to `05` |
| Price (USD) | 0 (free) |
| Buy / download URL | leave empty (free) |
| Tags | pick in the 21st.dev form: dashboard, admin, React, shadcn, Tailwind, dark mode |

## Description (paste this)

A complete React + shadcn/ui + Tailwind design system for operations apps, with working reference
screens. Includes a three-level collapsible sidebar shell with Recents and pins, a Hub dashboard with
stat cards and a work queue, SKU catalog table, price-review screen, record page, vendor profile,
documents, reports, integrations, boards, quote summary, sign-in with MFA, and a vehicle configurator.
Light and dark themes from one token set, four states on every component (loading, empty, error,
filled), keyboard support, and automated checks: 60/60 contrast pairs at WCAG AA, zero raw colors in
components, zero axe violations. Built on Radix primitives, TanStack Table, Recharts and cmdk.
All sample data is fake.

## Steps for Travis (about 5 minutes)

1. Merge the PR (Tier 2: it adds a CI workflow).
2. GitHub > the repo > Settings > Pages > Source: **GitHub Actions**. Then Actions tab > "Publish showcase demo" > Run workflow. Wait for green, open the demo URL above and check it loads.
3. Go to https://21st.dev, Studio > Templates > New template. Paste the fields above and upload the five images in `previews/`.
4. Submit. It stays a draft until 21st.dev moderation approves it.

Optional: upload the repo as a zip instead of only linking the demo (only needed for paid templates sold on 21st).

## Things to decide before it goes public

- **License.** The repo has none, so strictly nobody may reuse the code. For a public template choose one (MIT is the usual free choice). Not added here because it is your call.
- **Demo data:** done. Company name, phone, email, contract number and your name are replaced with generic sample values (Acme Fleet, (555) 010-0100, example.com). Vendor and product names in the sample tables are still industry names; say if you want those swapped too.
- **Stale labels.** The System page header says "v1.2" and "v1.0" while the package is v2.0.1. Fix if you want the listing to look current.
- Per the project rules, nothing from AGPL/GPL apps was copied; sourced 21st.dev components were rebuilt.
