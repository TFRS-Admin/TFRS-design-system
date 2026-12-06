# Sandbox (React 19 and Tailwind 4)

A second, separate setup for library parts that need newer versions than the viewer (React 18, Tailwind 3). HeroUI v3 is the first.

- Parts that need it have `"sandbox": true` in `meta.json`, keep their examples untouched in `library/<kit>/<part>/demos/`, and use `SandboxFrame` as their preview.
- `npm install` then `npx vite build` in this folder writes `design-system/dist-sandbox/` (`sandbox.js`, `sandbox.css`, chunks).
- The viewer build copies that folder next to its `index.html` as `sandbox/`; each part then runs in an isolated frame.
- Packages for these parts go in this folder's `package.json`, not the viewer's.
- Defaults for demos that expect a docs-site control-panel prop are in `src/main.jsx` (`DEFAULT_PROPS`). `next/*` imports are replaced by plain stand-ins in `shims/`.
