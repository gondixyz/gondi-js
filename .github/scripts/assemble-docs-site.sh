#!/usr/bin/env bash
# Assembles the whole gh-pages site in a folder: the latest docs at its root, and the docs of the
# newest versions in a folder each. Called by .github/workflows/main.yaml after `bun run docs`.
#
# Usage: assemble-docs-site.sh <folder>
#
# Required env vars:
#   PACKAGE_VERSION — version of package.json
#   TAG_EXISTS      — "false" when this run releases PACKAGE_VERSION, whose docs are then added
#   KEPT_VERSIONS   — how many versions the site keeps

set -euo pipefail

SITE="$1"
RELEASED=""
if [[ "$TAG_EXISTS" == "false" ]]; then RELEASED="$PACKAGE_VERSION"; fi

git fetch --depth=1 origin gh-pages
PUBLISHED=$(git ls-tree -d --name-only FETCH_HEAD | grep -E '^[0-9]+\.[0-9]+\.[0-9]+$' || true)
KEPT=$(printf '%s\n' "$PUBLISHED" "$RELEASED" | sed '/^$/d' | sort -Vu | tail -n "$KEPT_VERSIONS")

mkdir -p "$SITE"
cp -r docs/lts/. "$SITE"
for version in $KEPT; do
  if [[ "$version" == "$RELEASED" ]]; then
    cp -r "docs/$version" "$SITE/$version"
  else
    git archive FETCH_HEAD "$version" | tar -x -C "$SITE"
  fi
done

echo "Docs site: $(du -sh "$SITE" | cut -f1), versions: $(echo $KEPT)"
