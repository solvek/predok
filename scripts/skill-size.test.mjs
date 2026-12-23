// Antigravity loads only the first 24000 bytes of a SKILL.md body (the text after the front matter) and drops the
// rest without a word, so the end of a longer skill is lost there. Rules needed only for one kind of task go to a
// file of the skill's `guides/` folder.
// Run: node --test scripts/*.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const skills = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "skills");
const LIMIT = 24000;

for (const name of fs.readdirSync(skills)) {
  const text = fs.readFileSync(path.join(skills, name, "SKILL.md"), "utf8");

  test(`the body of ${name}/SKILL.md fits the limit of Antigravity`, () => {
    const size = Buffer.byteLength(text.replace(/^---\n[\s\S]*?\n---\n/, ""));
    assert.ok(size <= LIMIT, `${size} bytes, more than ${LIMIT}`);
  });

  test(`the files ${name}/SKILL.md and its guides name are there`, () => {
    const guides = path.join(skills, name, "guides");
    const files = [["", text]];
    if (fs.existsSync(guides)) for (const f of fs.readdirSync(guides)) files.push(["guides", fs.readFileSync(path.join(guides, f), "utf8")]);
    for (const [dir, body] of files) {
      for (const [, ref] of body.matchAll(/`((?:\.\.\/)*(?:references|guides|assets|scripts)\/[\w./-]*)`/g)) {
        const at = [path.join(skills, name, dir, ref), path.join(skills, name, ref)];
        assert.ok(at.some((p) => fs.existsSync(p)), `${name}: no file ${ref}`);
      }
    }
  });
}
