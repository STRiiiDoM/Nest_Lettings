#!/usr/bin/env bash
# Builds a static HTML preview of the site into ./preview-out that works from any folder
# (for sharing a preview without a server). The contact form can't send in the preview.
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
WORK="$(mktemp -d)"
trap 'rm -rf "$WORK"' EXIT
cp -r "$ROOT"/src "$ROOT"/public "$ROOT"/package.json "$ROOT"/next.config.ts "$ROOT"/tsconfig.json "$ROOT"/postcss.config.mjs "$WORK"/
[ -f "$ROOT/next-env.d.ts" ] && cp "$ROOT/next-env.d.ts" "$WORK"/
ln -s "$ROOT/node_modules" "$WORK/node_modules"
rm -rf "$WORK/src/app/api"   # no server in a static export
(cd "$WORK" && STATIC_EXPORT=1 NEXT_PUBLIC_FORM_MODE=preview PREVIEW_ASSET_PREFIX=https://nl-preview.invalid npx next build)
rm -rf "$ROOT/preview-out"
cp -r "$WORK/out" "$ROOT/preview-out"
python3 "$ROOT/scripts/relativize-preview.py" "$ROOT/preview-out"
echo "Preview ready in preview-out/"
