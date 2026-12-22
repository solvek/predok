#!/usr/bin/env bash
# Builds two zips in dist/:
#  - predok-skill.zip         just the skill folder `predok/` with SKILL.md, references and scripts:
#                             Claude.ai Skills and the skill predok.ai serves over MCP;
#  - predok-plugin-openai.zip the whole plugin (manifests, mcp.json, skills/predok/, assets, …)
#                             for the ChatGPT/Codex plugin directory ("Create draft from ZIP"):
#                             OpenAI's skill scan flags references/tools/chrome.md and the local
#                             scan-viewer as access control circumvention, so scripts/openai-variant.mjs
#                             rewrites the staged skills/predok and the scan-viewer is left out.
# Rebuilt on every push to main (.github/workflows/package.yml).
set -euo pipefail

root="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
stage="$(mktemp -d)"
trap 'rm -rf "$stage"' EXIT

mkdir -p "$root/dist" "$stage/claude/predok" "$stage/openai"
cp -r "$root/skills/predok/." "$stage/claude/predok/"
cp -a "$root/." "$stage/openai/"
rm -rf "$stage/openai/.git" "$stage/openai/dist"
find "$stage/openai" -maxdepth 1 -name '*.zip' -delete
node "$root/scripts/openai-variant.mjs" "$stage/openai/skills/predok"
# OpenAI's automated scan reads as access control circumvention both the SKILL.md instructions
# and the code of the local scan-viewer (Chrome remote debugging, signed-in FamilySearch tabs).
# It stays in predok-skill.zip for Claude/MCP and is left out of the OpenAI plugin package.
rm -rf "$stage/openai/skills/predok/scripts/viewer/scan-viewer"

zip_dir() {
  local out="$1" dir="$2"
  rm -f "$out"
  (cd "$dir" && find . -mindepth 1 | sed 's#^\./##' | sort > "$stage/files")
  if command -v zip >/dev/null; then
    (cd "$dir" && zip -q -@ "$out" < "$stage/files")
  else
    (cd "$dir" && python3 -m zipfile -c "$out" $(cat "$stage/files"))
  fi
  echo "$out"
}

zip_dir "$root/dist/predok-skill.zip" "$stage/claude"
zip_dir "$root/dist/predok-plugin-openai.zip" "$stage/openai"
