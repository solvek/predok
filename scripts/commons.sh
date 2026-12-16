#!/usr/bin/env bash
# Takes what the plugin carries from the public repository named in commons.json (`source.repo` at the tag
# `source.ref`), or checks that it is the same:
#   - the shared report scripts, copied by the manifest into skills/predok/scripts/ (tools/copy.mjs);
#   - the manual of the skill, the English knowledge base written into skills/predok/references/ (tools/manual.mjs).
#
#   scripts/commons.sh            write both for the pinned tag
#   scripts/commons.sh --check    fail when either differs from the pinned tag
#   scripts/commons.sh --latest   raise `source.ref` to the newest version tag of the source, then write both
set -euo pipefail

root="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
manifest="$root/commons.json"
repo="$(node -p 'require(process.argv[1]).source.repo' "$manifest")"
ref="$(node -p 'require(process.argv[1]).source.ref' "$manifest")"
mode="${1:-}"
manual="$root/skills/predok/references"

if [ "$mode" = "--latest" ]; then
  latest="$(git ls-remote --tags --refs "https://github.com/${repo}.git" 'v*' | sed 's#.*refs/tags/##' | sort -V | tail -1)"
  if [ -n "$latest" ] && [ "$latest" != "$ref" ]; then
    node -e '
      const fs = require("fs");
      const [file, tag] = process.argv.slice(1);
      fs.writeFileSync(file, fs.readFileSync(file, "utf8").replace(/("ref":\s*")[^"]*(")/, `$1${tag}$2`));
    ' "$manifest" "$latest"
    echo "commons.json: ${ref} -> ${latest}"
    ref="$latest"
  fi
  mode=""
fi

source="$(mktemp -d)"
trap 'rm -rf "$source"' EXIT
git -c advice.detachedHead=false clone --quiet --depth 1 --branch "$ref" "https://github.com/${repo}.git" "$source"
node "$source/tools/copy.mjs" --manifest "$manifest" --source "$source" ${mode:+"$mode"}
node "$source/tools/manual.mjs" --out "$manual" ${mode:+"$mode"}
if [ -n "$mode" ]; then echo "${repo}@${ref}: the copy and the manual are the same"; else echo "${repo}@${ref}: the copy and the manual are written"; fi
