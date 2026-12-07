# Design rules for this project (for coding agents)

The owner cannot read code. Explain in plain English.

1. **Build only from this folder.** Screens use the parts in `picks.json` and the colors, fonts and style of the design system named in `project.json` (`systems/<name>/theme.css`). Paste that `theme.css` into the app's `index.css`; do not invent colors.
2. **Use the default pick first.** Use an alternate only when the slot's `note` says when, or the owner asks for it.
3. **Need a part that is not listed?** Do not build a look-alike. Find candidates with the library picker (`dsg-library-picker` skill, or `npm run find` in the design-system repo), add them to `picks.json` as a pick or alternate, rebuild the viewer, and tell the owner what you added so they can see it.
4. **Several parts for one job is fine.** Never remove an alternate because it resembles another.
5. **Licences.** Parts marked "check before client use" need the owner's yes before they ship to a client.
6. **Keep the viewer current.** After any change to `picks.json` or `systems/`, run `npm run project:check` and `npm run project:viewer` in the design-system repo, and republish the artifact.
7. **More than one design system?** `defaultSystem` in `project.json` is the one the app uses unless the owner says otherwise. Other systems are drafts or alternate brands.
