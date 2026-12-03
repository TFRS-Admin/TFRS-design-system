#!/usr/bin/env bash
# Trial install of the TFRS design system into an app repo (Tailwind 3.4 + Radix + lucide apps: ops hub, website, configurator).
# Usage: scripts/install-into-app.sh /path/to/app   (run on a throwaway branch; never on main or dev)
# Copies parts and tokens, moves the app's own tailwind config and index.css aside (.pre-ds), adds the one missing dependency.
# Nothing is deleted: same-named files in src/components/ui are overwritten, so use a branch and review the diff.
set -euo pipefail
APP="${1:?path to the app repo}"; DS="$(cd "$(dirname "$0")/.." && pwd)"
[ -f "$APP/package.json" ] || { echo "no package.json in $APP"; exit 1; }
mkdir -p "$APP/src/components/ui" "$APP/src/components/tfrs" "$APP/src/styles" "$APP/src/lib"
cp -R "$DS/src/components/ui/." "$APP/src/components/ui/"
cp -R "$DS/src/components/tfrs/." "$APP/src/components/tfrs/"
cp "$DS/src/styles/"*.css "$APP/src/styles/"
cp "$DS/src/lib/utils.js" "$APP/src/lib/utils.js"
[ -f "$APP/src/index.css" ] && [ ! -f "$APP/src/index.css.pre-ds" ] && mv "$APP/src/index.css" "$APP/src/index.css.pre-ds"
cp "$DS/src/index.css" "$APP/src/index.css"
for f in tailwind.config.js tailwind.config.cjs tailwind.config.mjs; do [ -f "$APP/$f" ] && mv "$APP/$f" "$APP/$f.pre-ds"; done
cp "$DS/tailwind.config.cjs" "$APP/tailwind.config.cjs"
(cd "$APP" && npm install --save @tanstack/react-table@"$(node -p "require('$DS/package.json').dependencies['@tanstack/react-table']")")
echo "Installed. Now run the app's build and review: git diff --stat"
