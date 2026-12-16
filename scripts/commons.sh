#!/usr/bin/env bash
# Copies the shared report scripts from the public repository named in commons.json (`source.repo` at the tag
# `source.ref`) into skills/predok/scripts/, or checks that the copy is the same.
#
#   scripts/commons.sh            write the copy of the pinned tag
#   scripts/commons.sh --check    fail when the copy differs from the pinned tag
#   scripts/commons.sh --latest   raise `source.ref` to the newest version tag of the source, then write the copy
set -euo pipefail

root="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
manifest="$root/commons.json"
repo="$(node -p 'require(process.argv[1]).source.repo' "$manifest")"
ref="$(node -p 'require(process.argv[1]).source.ref' "$manifest")"
mode="${1:-}"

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
if [ -n "$mode" ]; then echo "${repo}@${ref}: the copy is the same"; else echo "${repo}@${ref}: the copy is written"; fi
