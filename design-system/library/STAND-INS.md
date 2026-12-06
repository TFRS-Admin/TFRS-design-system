# Helper files that downloads leave out (stand-ins)

Many downloads import small helper files they did not ship (`@/components/ui/modal-utils/cx`, a shadcn `field`, `next/image`). The rule, so every part is handled the same way:

1. Save the download exactly as it came. Never edit `Component.tsx` or the author's demo to make it build.
2. Put each missing helper in that part's own `stand-ins/` folder, at the same path the import names, minus `@/components/<group>/`. Example: `@/components/ui/modal-utils/cx` becomes `stand-ins/modal-utils/cx.tsx`; `next/image` becomes `stand-ins/next/image.tsx`.
3. Start every stand-in file with a comment saying it is a stand-in and why. Use the author's own file when the download included it.
4. Nothing else is needed. The viewer build looks in a part's `stand-ins/` first, then in the shared `src/`. No alias or edit to the viewer config per part.
5. Say in `meta.json` `notes` what is stood in. If a stand-in replaces a bare package that is not installed (like `next`), list it in `standInImports`.
6. Stand-in text and colours are placeholders. They are never a claim about how the author's version looks.

Before a part goes to a client project, replace each stand-in with the client project's real file.
