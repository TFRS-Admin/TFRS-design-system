# Library taxonomy

Generated from `taxonomy.json` by `npm run catalog`. To add a slot, edit `taxonomy.json` and rebuild.

How a part is placed: the builder matches the slot keywords against the part's folder name and display name (longest phrase wins, then the order below), then its tags, then a default for its source. Anything still unplaced lands in **Not yet placed** and an agent sets `"catalog": {"category", "slot"}` in its meta.json.

## Fit facts every part gets

| Fact | Meaning |
|---|---|
| format | `react` (JSX/TSX), `html` (plain HTML + Tailwind), `vue`, `other` |
| colorSystem | `shadcn` uses the shared color names (bg-background, text-primary...), `daisyui` uses daisyUI theme names (bg-base-100, btn-primary...), `none` brings its own colors |
| hardCodedColors | count of fixed colors in its code (Tailwind palette classes like bg-blue-500, hex, rgb) |
| themeReady | follows a theme (shadcn or daisyui) and has no fixed colors |
| packages | npm packages it imports (React itself left out) |
| motion / canvas | uses an animation library / uses WebGL, 3D or physics |
| primitives | headless libraries it builds on (Radix, Base UI, React Aria, Headless UI...) |
| icons | icon set it imports |
| needs | `nextjs` (imports next/*), `stand-ins` (uses helper files saved beside it), `react-19`, `tailwind-4` |
| license, licenceNote | short licence id; `check before client use` where the source says so |

## AI and chat (`ai-chat`)

| Slot | Means | Keywords |
|---|---|---|
| `chat` | Chat window, messages, prompt input | chat, prompt, prompt input, message, messages, conversation, assistant, ai input, ai chat, chatbot, reasoning, response stream, markdown stream, model selector, chain of thought, ai, ai send, ai suggestions, ai attachment, ai diff |

## Whole pages and screens (`pages`)

| Slot | Means | Keywords |
|---|---|---|
| `sign-in` | Sign in, sign up, password reset | login, log in, signin, sign in, signup, sign up, register, registration, auth, forgot password, reset password, authentication, face id, unlock |
| `not-found` | 404 and error pages | 404, not found, notfound, error page, 500 |
| `dashboard` | Dashboard screen | dashboard, admin, analytics page, app shell, app shells, support inbox, inbox, templates |
| `coming-soon` | Coming soon and maintenance | coming soon, maintenance, waitlist |
| `onboarding` | Onboarding, product tours and setup guides | onboarding, tour, setup guide, welcome |
| `landing` | Full landing page | landing, landing page, homepage |

## Shop and payments (`commerce`)

| Slot | Means | Keywords |
|---|---|---|
| `product` | Product card, product page, quick view | product, products, product card, quick view, product list, shop, storefront, store |
| `cart` | Cart | cart, shopping cart, bag |
| `checkout` | Checkout and payment | checkout, payment, credit card, card payment, billing |
| `order` | Orders, invoices, receipts | order, orders, invoice, receipt, order summary |

## Food and hospitality (`food`)

| Slot | Means | Keywords |
|---|---|---|
| `food-menu` | Food menu, dish card, recipe | food, restaurant, dish, recipe, meal, pizza, burger, coffee, cafe, bakery, food menu |
| `booking` | Booking and reservations | booking, reservation, reserve, appointment, table booking |

## Website sections (`marketing`)

| Slot | Means | Keywords |
|---|---|---|
| `hero` | Hero (top of page) | hero, heroes, heros, hero section, page header |
| `features` | Features and bento grids | feature, features, bento, benefits, how it works, services |
| `pricing` | Pricing | pricing, price, plans, plan |
| `testimonials` | Testimonials and reviews | testimonial, testimonials, review, reviews, quote, wall of love |
| `logo-cloud` | Logo cloud and client logos | logo cloud, logo-cloud, logos, clients, brands, sponsors, trusted by |
| `integrations` | Integrations | integration, integrations |
| `faq` | FAQ | faq, faqs, questions |
| `cta` | Call to action | cta, ctas, call to action, call-to-action |
| `newsletter` | Newsletter and email sign-up | newsletter, subscribe, email signup |
| `contact` | Contact section | contact, contact us, get in touch, location |
| `team` | Team | team, people, members, about us |
| `stats-section` | Stats section | stats section, numbers section, achievements |
| `blog` | Blog list and article | blog, article, articles, posts, post |
| `banner` | Banner and announcement bar | banner, banners, announcement, announcements, promo, cookie, cookies, cookie consent |
| `footer` | Footer | footer, footers |
| `email-template` | Email templates | email template, email templates, email |
| `content` | Content and about sections | content, about, section, sections, showcase, story, portfolio, career, careers, jobs, comparison, compare, profile page |

## Navigation (`navigation`)

| Slot | Means | Keywords |
|---|---|---|
| `navbar` | Top navigation bar | navbar, navbars, nav bar, navigation, header, headers, topbar, top bar, mega menu, megamenu, nav |
| `sidebar` | Sidebar | sidebar, sidebars, side nav, sidenav, side menu, vertical navigation |
| `command-menu` | Command menu and search palette | command, command menu, command palette, cmdk, search palette |
| `breadcrumb` | Breadcrumb | breadcrumb, breadcrumbs |
| `pagination` | Pagination | pagination, pager |
| `tabs` | Tabs and segmented control | tab, tabs, segmented, segmented control |
| `steps` | Steps and wizard | steps, stepper, wizard, step |
| `dock` | Dock and bottom navigation | dock, bottom navigation, bottom nav, tab bar |
| `menu` | Dropdown and context menus | dropdown, dropdowns, menu, menus, context menu, menubar, submenu, action menu, toolbar |
| `link` | Links | link, links, anchor |

## Pop-ups and overlays (`overlays`)

| Slot | Means | Keywords |
|---|---|---|
| `dialog` | Dialog and modal | modal, modals, dialog, dialogs, alert dialog, lightbox, popup |
| `drawer` | Drawer and side sheet | drawer, drawers, sheet, slide over, slideover, offcanvas |
| `popover` | Popover and hover card | popover, popovers, hover card, hovercard |
| `tooltip` | Tooltip | tooltip, tooltips |

## Buttons (`buttons`)

| Slot | Means | Keywords |
|---|---|---|
| `button` | Button | button, buttons, btn, fab, copy button, icon button, button group |

## Forms and inputs (`forms`)

| Slot | Means | Keywords |
|---|---|---|
| `date-picker` | Date and time pickers, calendars | date picker, datepicker, date, calendar, calendars, time picker, timepicker, date range, datetime, timezone, time zone, slot picker, wheel picker, relative time, time |
| `file-upload` | File upload and dropzone | file upload, file input, upload, uploader, dropzone, file, attachment |
| `otp` | One-time code input | otp, pin input, one time, verification code, input otp |
| `password` | Password input and strength | password, password strength |
| `color-picker` | Color picker | color picker, colour picker, color input, colorpicker |
| `rating` | Rating | rating, ratings, stars |
| `select` | Select, combobox, multi-select | select, selects, combobox, listbox, autocomplete, multiselect, multi select, multiple selector |
| `checkbox` | Checkbox | checkbox, checkboxes, check box |
| `radio` | Radio buttons | radio, radio group, radios, choice, radio button |
| `switch` | Switch and toggle | switch, switches, toggle, toggles, toggle group, toggleswitch, toggle switch |
| `slider` | Slider and range | range, range slider, slider input |
| `tags-input` | Tags input | tags input, tag input, tags |
| `number-input` | Number and quantity input | number input, number field, quantity, stepper input, counter input |
| `search` | Search box | search, search bar, search input |
| `textarea` | Textarea | textarea, text area |
| `form` | Whole forms and form layouts | form, forms, fieldset, validator, form layout, survey |
| `input` | Text input and label | input, inputs, text input, text field, field, label, input group, phone, join |

## Charts and maps (`charts`)

| Slot | Means | Keywords |
|---|---|---|
| `chart` | Chart | chart, charts, graph, sparkline, bar chart, area chart, line chart, pie, donut, tracker, gauge, bar list, category bar, funnel, heatmap |
| `map` | Map and globe | map, maps, globe, world |

## Data display (`data`)

| Slot | Means | Keywords |
|---|---|---|
| `table` | Table and data grid | table, tables, data table, datatable, data grid, datagrid, spreadsheet |
| `kanban` | Kanban board | kanban, board, sortable |
| `gantt` | Gantt and schedule | gantt, schedule, roadmap |
| `stat` | Stat and KPI card | stat, stats, kpi, metric, metrics, statistics |
| `timeline` | Timeline and activity feed | timeline, timelines, activity, feed, changelog, history |
| `accordion` | Accordion and collapsible | accordion, accordions, collapse, collapsible, details, disclosure, expandable, show more, read more |
| `avatar` | Avatar | avatar, avatars, avatar group |
| `badge` | Badge, tag and status pill | badge, badges, chip, chips, pill, status, label badge |
| `code` | Code block, terminal, keyboard key | code, code block, snippet, terminal, kbd, keyboard, json, diff, github |
| `tree` | Tree view | tree, tree view, file tree |
| `mockup` | Device mockups and frames | mockup, mockups, device, phone mockup, browser, window, iphone, safari, screenshot, mac screen, screen |
| `list` | List | list, lists, list group, description list, grid list |
| `card` | Card | card, cards, tile, tiles, profile, profile card |
| `divider` | Divider | divider, dividers, separator |

## Feedback and status (`feedback`)

| Slot | Means | Keywords |
|---|---|---|
| `toast` | Toast and notification | toast, toasts, sonner, notification, notifications, snackbar |
| `alert` | Alert and callout | alert, alerts, callout, notice |
| `progress` | Progress bar and ring | progress, progress bar, radial progress, meter |
| `loader` | Loader and spinner | loader, loaders, loading, spinner, spinners |
| `skeleton` | Skeleton placeholder | skeleton, skeletons, placeholder, shimmer |
| `empty-state` | Empty state | empty, empty state, no results, blank |
| `indicator` | Indicator dot and live status | indicator, indicators, dot, online |

## Images, video and carousels (`media`)

| Slot | Means | Keywords |
|---|---|---|
| `carousel` | Carousel and slider | carousel, carousels, slider, sliders, slideshow, swiper, slides |
| `gallery` | Image gallery and image grid | gallery, image, images, photo, photos, image grid, masonry, image compare, zoom, comparison slider |
| `video` | Video and audio player | video, videos, player, audio, music, media |
| `icon-set` | Icon sets |  |

## Text effects (`text-effects`)

| Slot | Means | Keywords |
|---|---|---|
| `text-effect` | Animated and styled text | text, typewriter, typing, letter, letters, word, words, headline, heading, number ticker, ticker, counter, countdown, scramble, gradient text, shiny text, flip, rotate, typography, font, letter swap, text swap, highlighter, highlight |

## Backgrounds and shaders (`backgrounds`)

| Slot | Means | Keywords |
|---|---|---|
| `background` | Animated or patterned background | background, backgrounds, bg, shader, shaders, aurora, particles, noise, mesh, stars, waves, grid pattern, dot pattern, dots, grid, beams, gradient, glow, lines, meteors, ripple, vortex, spotlight, halo, liquid, veil, mist, dusk, aura, pattern, lightboard, ascii |
| `decoration` | Shapes, arrows, doodles and illustrations | svg, shape, shapes, arrow, arrows, doodle, squiggle, illustration, illustrations, icon, icons, logo |

## Motion and interaction effects (`motion`)

| Slot | Means | Keywords |
|---|---|---|
| `scroll-effect` | Scroll and reveal effects | scroll, parallax, reveal, sticky, in view, inview, progressive, marquee |
| `hover-effect` | Hover, tilt and magnetic effects | hover, tilt, magnetic, 3d, spotlight card, glare |
| `cursor` | Cursor effects | cursor, pointer, trail |
| `border-effect` | Border and beam effects | border, beam, border beam, shine, outline |
| `transition` | Transitions, morphs and layout animation | transition, transitions, morph, morphing, animate, animated, animation, motion, framer, spring, stagger, physics, drag, draggable, swap, confetti, shared axis, filter, gooey |
| `mask` | Masks and clip paths | mask, masking, clip, clip path, clip-path |

## Editors (`editors`)

| Slot | Means | Keywords |
|---|---|---|
| `rich-text` | Rich text and markdown editor | editor, rich text, tiptap, wysiwyg, markdown |

## Layout and theming (`layout`)

| Slot | Means | Keywords |
|---|---|---|
| `theme-toggle` | Theme and dark-mode switch | theme, theme toggle, dark mode, mode toggle, theme switcher |
| `layout` | Grid, stack, container, resizable panels | layout, container, stack, resizable, panels, split, masonry layout, join, center, aspect ratio, scroll area |

## Not yet placed (`other`)

| Slot | Means | Keywords |
|---|---|---|
| `unplaced` | Waiting for a category (an agent places these) |  |
