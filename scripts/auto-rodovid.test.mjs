// Tests of the skill skills/auto-rodovid/: its front matter and descriptions, its links, its icon and its script.
// Run: node --test scripts/*.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { execFileSync, spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { deflateRawSync } from "node:zlib";
import { fileNameOf, readTabs } from "../skills/auto-rodovid/scripts/xlsx-dump.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dir = path.join(root, "skills", "auto-rodovid");
const script = path.join(dir, "scripts", "xlsx-dump.mjs");
const skill = fs.readFileSync(path.join(dir, "SKILL.md"), "utf8");
const front = /^---\n([\s\S]*?)\n---\n/.exec(skill)[1];

test("the front matter is valid for the agents that read it, in three languages", () => {
  const field = (name) => new RegExp(`^${name}: (.+)$`, "m").exec(front)?.[1];
  assert.equal(field("name"), "auto-rodovid");
  const description = field("description");
  assert.ok(description.length <= 1024, `description is ${description.length} characters`);
  assert.ok(!/: |\s#/.test(description), "a plain YAML scalar holds no colon with a space and no comment");
  for (const lang of ["uk", "en", "pl"]) {
    assert.match(front, new RegExp(`^  title-${lang}: "[^"]+"$`, "m"));
    assert.match(front, new RegExp(`^  description-${lang}: "[^"]{50,}"$`, "m"));
  }
});

test("every relative path the skill names exists", () => {
  for (const file of ["SKILL.md", "references/nuances.md"]) {
    const text = fs.readFileSync(path.join(dir, file), "utf8");
    const links = [...text.matchAll(/\]\((?!https?:)([^)#]+)[^)]*\)/g)].map((m) => path.join(path.dirname(file), m[1]));
    const siblings = [...text.matchAll(/`(\.\.\/predok\/[^`]+)`/g)].map((m) => m[1]);
    for (const p of [...links, ...siblings]) assert.ok(fs.existsSync(path.join(dir, p)), `${file}: no ${p}`);
  }
  const yaml = fs.readFileSync(path.join(dir, "agents", "openai.yaml"), "utf8");
  const icons = [...yaml.matchAll(/^\s+icon_\w+: "(.+)"$/gm)].map((m) => m[1]);
  assert.equal(icons.length, 2);
  for (const p of icons) assert.ok(fs.existsSync(path.join(dir, p)), `openai.yaml: no ${p}`);
});

test("the skill stays out of the OpenAI package and is registered in OpenCode", () => {
  const files = fs.readFileSync(path.join(root, "scripts", "openai", "package-files.txt"), "utf8").split("\n");
  assert.ok(!files.some((f) => f === "skills" || f.startsWith("skills/auto-rodovid")));
  assert.match(fs.readFileSync(path.join(root, "opencode", "plugin.ts"), "utf8"), /SKILL_IDS = \["predok", "auto-rodovid"\]/);
});

// A zip archive of text files; `stored` names are kept without compression.
function zip(files, stored = []) {
  const parts = [], directory = [];
  let offset = 0;
  for (const [name, text] of Object.entries(files)) {
    const raw = Buffer.from(text);
    const method = stored.includes(name) ? 0 : 8;
    const data = method ? deflateRawSync(raw) : raw;
    const local = Buffer.alloc(30);
    local.writeUInt32LE(0x04034b50, 0);
    local.writeUInt16LE(method, 8);
    local.writeUInt32LE(data.length, 18);
    local.writeUInt32LE(raw.length, 22);
    local.writeUInt16LE(Buffer.byteLength(name), 26);
    const central = Buffer.alloc(46);
    central.writeUInt32LE(0x02014b50, 0);
    central.writeUInt16LE(method, 10);
    central.writeUInt32LE(data.length, 20);
    central.writeUInt32LE(raw.length, 24);
    central.writeUInt16LE(Buffer.byteLength(name), 28);
    central.writeUInt32LE(offset, 42);
    parts.push(local, Buffer.from(name), data);
    directory.push(central, Buffer.from(name));
    offset += 30 + Buffer.byteLength(name) + data.length;
  }
  const cd = Buffer.concat(directory);
  const end = Buffer.alloc(22);
  end.writeUInt32LE(0x06054b50, 0);
  end.writeUInt16LE(Object.keys(files).length, 8);
  end.writeUInt16LE(Object.keys(files).length, 10);
  end.writeUInt32LE(cd.length, 12);
  end.writeUInt32LE(offset, 16);
  return Buffer.concat([...parts, cd, end]);
}

const workbook = () =>
  zip(
    {
      "xl/workbook.xml":
        '<workbook><sheets><sheet name="Шлюби / 1" sheetId="1" r:id="rId1"/><sheet name="Порожня" sheetId="2" r:id="rId2"/></sheets></workbook>',
      "xl/_rels/workbook.xml.rels":
        '<Relationships><Relationship Id="rId1" Target="worksheets/sheet1.xml"/><Relationship Id="rId2" Target="/xl/worksheets/sheet2.xml"/></Relationships>',
      "xl/sharedStrings.xml": "<sst><si><t>Іван &amp; Марія</t></si><si><r><t>Ко</t></r><r><t>валь</t></r></si></sst>",
      "xl/worksheets/sheet1.xml":
        '<worksheet><sheetData><row r="1"><c r="A1" t="s"><v>0</v></c><c r="B1" t="s"><v>1</v></c></row><row r="2"/>' +
        '<row r="3"><c r="A3"><v>1870</v></c><c r="C3" t="inlineStr"><is><t>скан\n5</t></is></c></row></sheetData>' +
        '<hyperlinks><hyperlink ref="C3" r:id="rId1"/></hyperlinks></worksheet>',
      "xl/worksheets/_rels/sheet1.xml.rels":
        '<Relationships><Relationship Id="rId1" Target="https://example.org/scan?a=1&amp;b=2" TargetMode="External"/></Relationships>',
      "xl/worksheets/sheet2.xml": "<worksheet><sheetData/></worksheet>",
    },
    ["xl/sharedStrings.xml"],
  );

test("xlsx-dump reads tabs, shared and inline text, and the links of the cells", () => {
  assert.deepEqual(readTabs(workbook()), [
    { title: "Шлюби / 1", lines: ["1\tA:Іван & Марія | B:Коваль", "3\tA:1870 | C:скан 5 <https://example.org/scan?a=1&b=2>"] },
    { title: "Порожня", lines: [] },
  ]);
  assert.throws(() => readTabs(Buffer.from("not a spreadsheet, only a line of text")), /Not an \.xlsx/);
});

test("xlsx-dump writes one file per tab, inside the output folder", () => {
  const taken = new Set();
  assert.equal(fileNameOf("../a", taken), "__a.tsv");
  assert.equal(fileNameOf("А/Б", taken), "А_Б.tsv");
  assert.equal(fileNameOf("А:Б", taken), "А_Б-2.tsv");

  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "xlsx-dump-"));
  fs.writeFileSync(path.join(tmp, "t.xlsx"), workbook());
  execFileSync(process.execPath, [script, path.join(tmp, "t.xlsx"), path.join(tmp, "out")]);
  assert.deepEqual(fs.readdirSync(path.join(tmp, "out")).sort(), ["Порожня.tsv", "Шлюби _ 1.tsv"]);
  assert.equal(spawnSync(process.execPath, [script]).status, 2);
});
