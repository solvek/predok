// Guards the Antigravity and Gemini CLI manifests against regressions before publishing.
// Run: node --test scripts/*.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const readJson = (rel) => JSON.parse(fs.readFileSync(path.join(root, rel), "utf8"));

const ANTIGRAVITY_KEYS = new Set([
  "$schema",
  "name",
  "displayName",
  "display_name",
  "description",
  "version",
  "disabled",
  "logo",
  "suggestedPrompts",
  "suggested_prompts",
  "skills",
  "author",
  "homepage",
  "repository",
  "license",
  "keywords",
  "extensions",
]);

test("Antigravity manifest satisfies Marketplace schema and checklist", () => {
  const manifest = readJson(".antigravity-plugin/plugin.json");
  const unknown = Object.keys(manifest).filter((k) => !ANTIGRAVITY_KEYS.has(k));
  assert.deepEqual(unknown, [], `unknown keys in .antigravity-plugin/plugin.json: ${unknown.join(", ")}`);

  assert.equal(manifest.$schema, "https://antigravity.google/schemas/v1/plugin.json");
  assert.match(manifest.name, /^[a-z0-9]+(-[a-z0-9]+)*$/);
  assert.ok(manifest.displayName && !/^(Antigravity|Gemini|Claude|Cursor)\b/i.test(manifest.displayName));
  assert.ok(!/\b(Plugin|MCP)\s*$/i.test(manifest.displayName));
  assert.match(manifest.version, /^\d+\.\d+\.\d+$/);
  assert.ok(manifest.description && manifest.description.length <= 200);
  assert.ok(manifest.logo && fs.existsSync(path.join(root, manifest.logo)), `missing logo ${manifest.logo}`);
  assert.ok(Array.isArray(manifest.suggestedPrompts) && manifest.suggestedPrompts.length >= 1 && manifest.suggestedPrompts.length <= 3);
  for (const p of manifest.suggestedPrompts) assert.match(p, /\S/);
  assert.ok(manifest.author?.name && /^https:\/\//.test(manifest.author?.url || ""));
  assert.match(manifest.homepage || "", /^https:\/\//);
  assert.match(manifest.repository || "", /^https:\/\//);
  assert.ok(fs.existsSync(path.join(root, ".antigravity-plugin/README.md")));
});

test("Antigravity mcp_config.json points to hosted HTTPS MCP server", () => {
  const cfg = readJson("mcp_config.json");
  const predok = cfg.mcpServers?.predok;
  assert.ok(predok, "missing mcpServers.predok");
  assert.equal(predok.serverUrl, undefined, "serverUrl is legacy in Antigravity; use url");
  assert.match(predok.url || "", /^https:\/\//);
});

test("Gemini CLI manifest uses non-deprecated url + type: http", () => {
  const manifest = readJson("gemini-extension.json");
  assert.match(manifest.name, /^[a-z0-9]+(-[a-z0-9]+)*$/);
  assert.match(manifest.version, /^\d+\.\d+\.\d+$/);
  assert.ok(manifest.description && manifest.description.trim().length > 0);
  const predok = manifest.mcpServers?.predok;
  assert.ok(predok, "missing mcpServers.predok");
  assert.equal(predok.httpUrl, undefined, "httpUrl is deprecated in Gemini CLI; use url + type: http");
  assert.equal(predok.type, "http");
  assert.match(predok.url || "", /^https:\/\//);
});

test("every skill front matter satisfies Antigravity name and description limits", () => {
  const skillsDir = path.join(root, "skills");
  for (const dir of fs.readdirSync(skillsDir)) {
    const text = fs.readFileSync(path.join(skillsDir, dir, "SKILL.md"), "utf8");
    const front = /^---\n([\s\S]*?)\n---\n/.exec(text)?.[1];
    assert.ok(front, `${dir}: missing front matter`);
    const name = /^name:\s*(.+)$/m.exec(front)?.[1]?.trim();
    const desc = /^description:\s*(.+)$/m.exec(front)?.[1]?.trim();
    assert.equal(name, dir, `${dir}: name must match directory`);
    assert.ok(desc && desc.length >= 1 && desc.length <= 1024, `${dir}: description length ${desc?.length}`);
  }
});
