# DSG library sources (index)

The full copies live in the private repo `TFRS-Admin/dsg-library-sources` (folder `sources/<owner>__<repo>/`, about 2 GB). This file is only the index and licence record. Added 2026-12-06 from Travis's open-source list.

Untouched source copies (current files only, no git history) of open-source repos chosen for the DSG component library. Each folder keeps its own licence file exactly as downloaded. Licences were read from each repo's own LICENSE file on 2026-12-06. Keep the copyright line when reusing code.

Trimmed from copies for licence reasons: `sadmann7/tablecn` public/doom (GPL), `tamagui/tamagui` code/tests/next-site (CC BY-NC).

Parked (no LICENSE file): agmmnn/tauri-ui, gluestack/gluestack-ui.

| Repo | Licence | Licence file |
|---|---|---|
|  | MIT | :: |
| 9d8dev/next-wp | MIT | LICENSE |
| abderrahimghazali/shadcn-fintech | MIT | LICENSE |
| akash3444/shadcn-ui-blocks | MIT | LICENSE |
| Ansub/SyntaxUI | MIT | LICENSE |
| arhamkhnz/next-shadcn-admin-dashboard | MIT | LICENSE |
| assistant-ui/assistant-ui | MIT | LICENSE |
| Blazity/next-enterprise | MIT | LICENSE |
| boxyhq/saas-starter-kit | Apache-2.0 | LICENSE |
| chakra-ui/ark | MIT | LICENSE |
| danielpetho/fancy | MIT | LICENSE |
| DarkInventor/easy-ui | MIT | LICENSE |
| darkroomengineering/lenis | MIT | LICENSE |
| dillionverma/portfolio | MIT | LICENSE |
| educlopez/smoothui | MIT | LICENSE |
| emilkowalski/sonner | MIT | LICENSE.md |
| emilkowalski/vaul | MIT | LICENSE.md |
| founded-labs/react-native-reusables | MIT | LICENSE |
| framework7io/framework7 | MIT | LICENSE |
| fuma-nama/fumadocs | MIT | LICENSE |
| Georgegriff/react-dnd-kit-tailwind-shadcn-ui | MIT | LICENSE |
| haydenbleasel/kibo | MIT | license.md |
| heroui-inc/heroui | Apache-2.0 | LICENSE |
| horizon-ui/shadcn-nextjs-boilerplate | MIT | LICENSE |
| hsuanyi-chou/shadcn-ui-expansions | MIT | LICENSE.md |
| ibelick/motion-primitives | MIT | LICENCE.md |
| ibelick/prompt-kit | MIT | LICENCE.md |
| intentui/intentui | MIT | LICENSE |
| ixartz/SaaS-Boilerplate | MIT | LICENSE |
| jakobhoeg/shadcn-chat | MIT | LICENSE |
| jktrn/astro-erudite | MIT | LICENSE |
| karthikmudunuri/eldoraui | MIT | LICENSE.md |
| Kiranism/next-shadcn-dashboard-starter | MIT | LICENSE |
| kokonut-labs/kokonutui | MIT | LICENSE |
| konstaui/konsta | MIT | LICENSE |
| launch-ui/launch-ui | MIT | LICENSE.md |
| leoMirandaa/shadcn-landing-page | MIT | LICENSE |
| lramos33/big-calendar | MIT | LICENSE |
| LuanRoger/electron-shadcn | MIT | LICENSE |
| lucide-icons/lucide | ISC | LICENSE |
| magicuidesign/magicui | MIT | LICENSE.md |
| markmead/hyperui | MIT | LICENSE |
| medusajs/nextjs-starter-medusa | MIT | LICENSE |
| merakiuilabs/merakiui | MIT | LICENSE |
| mickasmt/next-saas-stripe-starter | MIT | LICENSE.md |
| mui/base-ui | MIT | LICENSE |
| nativewind/nativewind | MIT | LICENSE |
| nextjs/saas-starter | MIT | LICENSE |
| nobruf/shadcn-next-workflows | MIT | LICENSE |
| nolly-studio/cult-ui | MIT | LICENSE.md |
| onwidget/astrowind | MIT | LICENSE.md |
| pacocoursey/cmdk | MIT | LICENSE.md |
| paper-design/shaders | Apache-2.0 | LICENSE |
| phosphor-icons/react | MIT | LICENSE |
| pmndrs/drei | MIT | LICENSE |
| puckeditor/puck | MIT | LICENSE |
| Qualiora/shadboard | MIT | LICENSE |
| radix-ui/themes | MIT | LICENSE |
| resend/react-email | MIT | LICENSE.md |
| saadeghi/daisyui | MIT | LICENSE |
| sadmann7/diceui | MIT | LICENSE |
| sadmann7/tablecn | MIT | LICENSE.md |
| satnaing/shadcn-admin | MIT | LICENSE |
| shadcn-ui/ui | MIT | LICENSE.md |
| shadcndashboard/shadcndashboard | MIT | LICENSE |
| shadcnstore/shadcn-dashboard-landing-template | MIT | LICENSE |
| Shopify/hydrogen | MIT | LICENSE.md |
| Skolaczk/next-starter | MIT | LICENSE.md |
| steven-tey/novel | Apache-2.0 | LICENSE |
| tabler/tabler-icons | MIT | LICENSE |
| TailAdmin/free-react-tailwind-admin-dashboard | MIT | LICENSE.md |
| tailark/blocks | MIT | LICENCE.md |
| TailGrids/tailgrids | MIT | LICENSE.md |
| Tailwind-Admin/free-tailwind-admin-dashboard-template | MIT | LICENSE.md |
| tamagui/tamagui | MIT | LICENSE |
| techwithanirudh/shadcn-portfolio | MIT | LICENSE |
| techwithanirudh/shadcn-saas-landing | MIT | LICENSE |
| themesberg/flowbite-react | MIT | LICENSE |
| tremorlabs/template-dashboard-oss | Apache-2.0 | LICENSE.md |
| tremorlabs/tremor | Apache-2.0 | LICENSE |
| udecode/plate | MIT | LICENSE |
| ui-layouts/uilayouts | MIT | LICENSE |
| uiverse-io/galaxy | MIT | LICENSE |
| unovue/inspira-ui | MIT | LICENSE |
| vercel/ai-chatbot | Apache-2.0 | LICENSE |
| vercel/commerce | MIT | license.md |
| vercel/nextjs-postgres-nextauth-tailwindcss-template | MIT | LICENSE.md |

## Set aside for now (not a licence issue)

- Base UI `password-field`: its demos import `@base-ui/react/password-field`, which exists in the repo's master branch but not in the released 1.9.0 package. The untouched demos are in the private `dsg-library-sources` copy. Add the part when the next Base UI release includes it.
- Base UI `select` filter demos: they use Select.Clear, Select.Empty, Select.FilterProvider and Select.Input, which are not in the released 1.9.0 package. Untouched copies are in `dsg-library-sources`. Add them back with the next Base UI release.
- vaul and sonner: the repos contain only their own test pages (open drawers and toasts built for automated tests), no design examples. Both packages are installed and used by other parts. Untouched copies are in `dsg-library-sources`.
- Lenis: the repo has playgrounds for scroll behaviour, no visual components. Package installed; used by other parts.
- drei (pmndrs): its examples live in the docs as live-code text, and the library pins react-three-fiber 8. Parked until a docs-to-part step is built.
- big-calendar: a whole app (its own contexts, zod 3, date-fns 3). To be added as an app kit, not a single part.
- Kept as full source copies only (Travis's choice, 2026-12-07): the app-style repos (Novel, Plate, Puck, assistant-ui, fumadocs, tablecn, the website templates and app kits). They need AI keys, databases or their own servers, so a live card would mostly fail. Every file stays untouched and searchable in `dsg-library-sources`.
