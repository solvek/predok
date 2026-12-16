#!/usr/bin/env bash
# Builds two zips in dist/: the skill folder `predok/` with its SKILL.md, references and scripts.
#  - predok-skill.zip         the shape Claude.ai takes for a custom skill;
#  - predok-skill-openai.zip  the same without what OpenAI's skill scan rejects: references/tools/chrome.md
#                             and every link to it (scripts/openai-variant.mjs, done on the staged copy only;
#                             it also fails the build when the variant has a link to a missing file).
# Rebuilt on every push to main (.github/workflows/skill.yml).
set -euo pipefail

root="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
stage="$(mktemp -d)"
trap 'rm -rf "$stage"' EXIT

mkdir -p "$root/dist" "$stage/claude/predok" "$stage/openai/predok"
cp -r "$root/skills/predok/." "$stage/claude/predok/"
cp -r "$root/skills/predok/." "$stage/openai/predok/"
node "$root/scripts/openai-variant.mjs" "$stage/openai/predok"

for v in claude:predok-skill.zip openai:predok-skill-openai.zip; do
  out="$root/dist/${v#*:}"
  rm -f "$out"
  if command -v zip >/dev/null; then
    (cd "$stage/${v%%:*}" && zip -qr "$out" predok)
  else
    (cd "$stage/${v%%:*}" && python3 -m zipfile -c "$out" predok)
  fi
  echo "$out"
done
