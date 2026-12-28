#!/usr/bin/env bash
# Builds two zips in dist/:
#  - predok-skill.zip         just the skill folder `predok/` with SKILL.md, references and scripts:
#                             Claude.ai Skills and the skill predok.ai serves over MCP;
#  - predok-plugin-openai.zip the plugin for the ChatGPT/Codex plugin directory ("Create draft from ZIP"):
#                             only what the directory reads (plugin.json, mcp.json, assets/, LICENSE) and the
#                             OpenAI variant of skills/predok/ made by scripts/openai-variant.mjs. Build
#                             scripts, workflows, notes for developers and the manifests of other environments
#                             stay out of it.
# Rebuilt on every push to main (.github/workflows/package.yml).
set -euo pipefail

root="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
stage="$(mktemp -d)"
trap 'rm -rf "$stage"' EXIT

mkdir -p "$root/dist" "$stage/claude/predok" "$stage/openai"
cp -r "$root/skills/predok/." "$stage/claude/predok/"
for item in $(cat "$root/scripts/openai/package-files.txt"); do
  mkdir -p "$stage/openai/$(dirname "$item")"
  cp -r "$root/$item" "$stage/openai/$item"
done
node "$root/scripts/openai-variant.mjs" "$stage/openai/skills/predok"

zip_dir() {
  local out="$1" dir="$2"
  rm -f "$out"
  (cd "$dir" && find . -mindepth 1 | sed 's#^\./##' | sort > "$stage/files")
  if command -v zip >/dev/null; then
    (cd "$dir" && zip -q -@ "$out" < "$stage/files")
  else
    python3 - "$out" "$dir" "$stage/files" <<'PY'
import os, sys, zipfile
out, base, list_path = sys.argv[1:4]
with open(list_path, encoding="utf-8") as f:
    entries = [line.rstrip("\n") for line in f if line.strip()]
with zipfile.ZipFile(out, "w", compression=zipfile.ZIP_DEFLATED) as zf:
    for rel in entries:
        full = os.path.join(base, rel)
        if os.path.isdir(full):
            zf.writestr(rel.rstrip("/") + "/", "")
        else:
            zf.write(full, rel)
PY
  fi
  echo "$out"
}

zip_dir "$root/dist/predok-skill.zip" "$stage/claude"
zip_dir "$root/dist/predok-plugin-openai.zip" "$stage/openai"
