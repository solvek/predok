#!/usr/bin/env bash
# Writes one version into every manifest of the plugin, then checks them (scripts/check-versions.sh).
# All Predok projects carry one version, held by predok-commons (its README, «One version for all Predok projects»):
# a release of the plugin takes the newest version tag of predok-commons when it is greater than the plugin's own.
#
#   scripts/set-version.sh 0.8.2
set -euo pipefail
root="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
version="${1:-}"
if ! [[ "$version" =~ ^[0-9]+\.[0-9]+\.[0-9]+$ ]]; then
  echo "Usage: scripts/set-version.sh X.Y.Z" >&2
  exit 2
fi
cd "$root"
node -e '
const fs = require("fs");
const version = process.argv[1];
for (const file of ["plugin.json", "package.json", "gemini-extension.json", ".claude-plugin/plugin.json",
  ".antigravity-plugin/plugin.json", ".claude-plugin/marketplace.json"]) {
  const text = fs.readFileSync(file, "utf8");
  const next = text.replace(/("version":\s*")[^"]*(")/g, `$1${version}$2`);
  if (next === text && !text.includes(`"version": "${version}"`)) throw new Error(`${file}: no version field`);
  fs.writeFileSync(file, next);
}
' "$version"
./scripts/check-versions.sh
