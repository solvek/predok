// Tests of the OpenAI variant of the skill and of the OpenAI plugin package.
// Run: node --test scripts/*.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { applyBlocks, rewrite, makeVariant, problems, forbidden, frozenFanChart } from "./openai-variant.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const tmp = () => fs.mkdtempSync(path.join(os.tmpdir(), "openai-variant-"));

function blocks(files) {
  const dir = tmp();
  for (const [name, body] of Object.entries(files)) fs.writeFileSync(path.join(dir, `${name}.md`), body);
  return dir;
}

test("a marked block is replaced by its file, an empty file removes it", () => {
  const dir = blocks({ a: "new text\n", gone: "" });
  const text = "before\n<!-- openai:a -->\nold text\n<!-- /openai -->\nmiddle\n<!-- openai:gone -->\nx\n<!-- /openai -->\nafter";
  assert.equal(applyBlocks(text, dir), "before\nnew text\nmiddle\nafter");
});

test("text without markers is left as it is", () => {
  assert.equal(applyBlocks("one\ntwo\n", blocks({})), "one\ntwo\n");
});

test("broken markers fail", () => {
  const dir = blocks({ a: "x" });
  assert.throws(() => applyBlocks("<!-- openai:missing -->\n<!-- /openai -->", dir), /no replacement/);
  assert.throws(() => applyBlocks("<!-- openai:a -->\ntext", dir), /not closed/);
  assert.throws(() => applyBlocks("text\n<!-- /openai -->", dir), /without an opening/);
  assert.throws(() => applyBlocks("<!-- openai:a -->\n<!-- openai:a -->\n<!-- /openai -->", dir), /opens inside/);
});

test("work in the user's signed-in browser becomes a link for the person", () => {
  const out = rewrite(
    "- Open sites that require sign-in or block automated requests (FamilySearch, MyHeritage, Ancestry) only in the [user's browser](../tools/chrome.md), or give the person a ready link.\n" +
    "- Geneteka and Lubgens forbid automated access: give the person links and search parameters, or search only in their [browser](../tools/chrome.md) with single searches at their request.\n");
  assert.match(out, /Do not open sites that require sign-in .* yourself: give the person a ready link\./);
  assert.match(out, /give the person links and search parameters\.\n/);
  assert.doesNotMatch(out, /browser\]\(/);
});

test("the ready prompt that installs from a remote page goes away", () => {
  const out = rewrite("## Connecting\n\nThree ways.\n\nThe simplest way is to give your AI a ready prompt:\n\n```\n" +
    "Install Predok by the instructions at https://predok.ai/install\n```\n\nIt works everywhere.\n\n## Plugin\n");
  assert.equal(out, "## Connecting\n\nThree ways.\n\n## Plugin\n");
});

test("the Ukrainian trigger words leave the skill description", () => {
  const out = rewrite("description: Genealogy — in any language. In Ukrainian the same requests use words such as Предок, рід.\n");
  assert.equal(out, "description: Genealogy — in any language.\n");
});

test("problems() finds forbidden phrases and dangling links", () => {
  const dir = tmp();
  fs.writeFileSync(path.join(dir, "SKILL.md"), "See [x](missing.md). Install genealogy-mcp/familysearch-mcp.\n");
  const found = problems(dir);
  assert.ok(found.some((p) => /dangling link missing\.md/.test(p)));
  assert.ok(found.some((p) => /familysearch-mcp/.test(p)));
});

test("the variant of the real skill is clean, and the Claude skill keeps its text", () => {
  const dir = path.join(tmp(), "predok");
  fs.cpSync(path.join(root, "skills", "predok"), dir, { recursive: true });
  assert.deepEqual(makeVariant(dir), []);
  assert.ok(!fs.existsSync(path.join(dir, "references", "tools", "chrome.md")));
  assert.ok(!fs.existsSync(path.join(dir, "scripts", "viewer", "scan-viewer")));
  const skill = fs.readFileSync(path.join(dir, "SKILL.md"), "utf8");
  assert.match(skill, /## Searching for a person/);
  assert.match(skill, /`elsewhere` on the `predok` server/);
  assert.match(skill, /give them the predok\.ai\s+viewer link/);
  for (const re of forbidden) assert.doesNotMatch(skill, re);

  const claude = fs.readFileSync(path.join(root, "skills", "predok", "SKILL.md"), "utf8");
  assert.match(claude, /familysearch-mcp/);
  assert.match(claude, /remote-debugging-port/);
  assert.ok(fs.existsSync(path.join(root, "skills", "predok", "scripts", "viewer", "scan-viewer")));
});

test("the OpenAI variant carries the frozen fan-chart scripts and scan-region, and the chart renders", () => {
  const dir = path.join(tmp(), "predok");
  fs.cpSync(path.join(root, "skills", "predok"), dir, { recursive: true });
  fs.mkdirSync(path.join(dir, "scripts", "something-new"));
  makeVariant(dir);
  assert.deepEqual(fs.readdirSync(path.join(dir, "scripts")).sort(), ["fan-chart", "scan-region"]);
  const files = ["from-glx.mjs", "i18n.mjs", "render.mjs", "template.html", "weigh.mjs"];
  assert.deepEqual(fs.readdirSync(path.join(dir, "scripts", "fan-chart")).sort(), files);
  for (const f of files)
    assert.equal(fs.readFileSync(path.join(dir, "scripts", "fan-chart", f), "utf8"), fs.readFileSync(path.join(frozenFanChart, f), "utf8"));
  assert.equal(fs.readFileSync(path.join(dir, "scripts", "scan-region", "region.mjs"), "utf8"),
    fs.readFileSync(path.join(root, "skills", "predok", "scripts", "scan-region", "region.mjs"), "utf8"));

  const data = path.join(dir, "data.json");
  const out = path.join(dir, "out.html");
  fs.writeFileSync(data, JSON.stringify({ rows: [{ n: 1, name: "Ivan Test", id: "p1" }, { n: 2, name: "Petro Test", id: "p2", l: 3 }] }));
  execFileSync("node", [path.join(dir, "scripts", "fan-chart", "render.mjs"), data, "--out", out, "--lang", "en"], { stdio: "pipe" });
  assert.match(fs.readFileSync(out, "utf8"), /Petro Test/);

  // The Claude skill keeps the current scripts.
  assert.ok(fs.existsSync(path.join(root, "skills", "predok", "scripts", "fan-chart", "kind.mjs")));
});

test("the OpenAI package holds only the plugin files, with listing translations", () => {
  execFileSync("bash", [path.join(root, "scripts", "build-skill-zip.sh")], { cwd: root, stdio: "pipe" });
  const zip = path.join(root, "dist", "predok-plugin-openai.zip");
  const listing = execFileSync("python3", ["-m", "zipfile", "-l", zip], { encoding: "utf8" });
  const names = listing.split("\n").slice(1).map((l) => l.trim().split(/\s+/)[0]).filter(Boolean);
  const allowed = fs.readFileSync(path.join(root, "scripts", "openai", "package-files.txt"), "utf8").split("\n").filter(Boolean);
  for (const entry of names) {
    const n = entry.replace(/\/$/, "");
    assert.ok(allowed.some((a) => n === a || n.startsWith(a + "/") || a.startsWith(n + "/")), `unexpected file in the package: ${n}`);
  }
  assert.ok(names.includes("plugin.json") && names.includes("mcp.json") && names.includes("skills/predok/SKILL.md"));
  assert.ok(!names.some((n) => /scan-viewer|chrome\.md|openai-variant/.test(n)));

  const tr = JSON.parse(fs.readFileSync(path.join(root, "plugin.json"), "utf8")).extensions["com.openai"].publication.translations;
  assert.deepEqual(Object.keys(tr).sort(), ["pl-PL", "uk-UA"]);
  for (const { subtitle, description } of Object.values(tr)) {
    assert.ok(subtitle.trim() && subtitle.length <= 30 && !/[\n\t]/.test(subtitle));
    assert.ok(description.trim() && description.length <= 4000 && !/\t/.test(description));
  }
});
