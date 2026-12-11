#!/usr/bin/env bash
# Fails when the version in the plugin manifests differs. Run before a release (and on any bump).
set -euo pipefail
root="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
node -e '
const fs = require("fs");
const files = { "plugin.json": (j) => j.version, "gemini-extension.json": (j) => j.version,
  ".claude-plugin/plugin.json": (j) => j.version,
  "claude-directory/.claude-plugin/plugin.json": (j) => j.version,
  ".antigravity-plugin/plugin.json": (j) => j.version,
  ".claude-plugin/marketplace.json": (j) => j.plugins.map((p) => p.version).join(",") };
const seen = {};
for (const [f, get] of Object.entries(files)) seen[f] = get(JSON.parse(fs.readFileSync(f, "utf8")));
const set = new Set(Object.values(seen));
console.log(seen);
if (set.size !== 1 || [...set][0] === "" ) { console.error("Versions differ"); process.exit(1); }
console.log("OK", [...set][0]);
' 
