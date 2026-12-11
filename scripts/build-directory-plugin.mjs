#!/usr/bin/env node
// Builds claude-directory/: the plugin as Anthropic's plugin directory accepts it from an organization
// without Verified status. The directory takes only Markdown, text, JSON, YAML and images there: no
// scripts or programs, no AGENTS.md, no manifests of other tools that name the icon. So this folder
// holds the Claude manifest, the MCP server, the icon, a README, the license and the skill without its
// scripts; the sections that run scripts are replaced with text. The submission's plugin path is
// `claude-directory`. Run it after every change of the skill or the Claude manifest; the workflow of
// the site repository that carries the manual into the skill runs it too. CI (skill.yml) fails when
// the committed folder differs from what this script writes.
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const out = join(root, "claude-directory");
const TEMPLATE = "assets/research-folder-template.md";

/** Each replacement must match exactly once, so a change of the skill text cannot slip past it. */
const REPLACEMENTS = [
  {
    what: "chart file name",
    from: /\(`reports\/confidence-<root id without "person-">\.html`, which `render\.mjs`\n  uses by default\)/u,
    to: '(`reports/confidence-<root id without "person-">.html`)',
  },
  {
    what: "fan chart scripts",
    from: /Scripts, in `scripts\/fan-chart\/` next to this file[\s\S]*?Use the user's language for `--lang` \(`uk` or `en`; `en` otherwise\)\.\n/u,
    to: `This version of the plugin has no chart scripts. If you can write files, build
the page yourself as one self-contained HTML file from the parent links above,
following the rules of the manual; otherwise describe the weak links in words.
The full plugin at \`https://github.com/solvek/predok\` (Claude Code:
\`/plugin marketplace add solvek/predok\`) draws the chart with its own scripts.
Tell the user where the page is and how to open it.
`,
  },
  {
    what: "scan region script",
    from: /How to show it\. Save `structuredContent` of the reply to a file[\s\S]*?tool to cut the box, if it follows the rules above\.\n/u,
    to: `How to show it. Give the citation, the frame, the kind of region, the box in
words and numbers, the transcription and the links to the citation and the
scan. If you can write files, you may build one HTML page that shows
\`image.url\` with the box outlined, by the rules above.
`,
  },
  {
    what: "research folder template",
    from: /from the template `assets\/AGENTS\.md`\nnext to this file\./u,
    to: `from the template \`${TEMPLATE}\`\nnext to this file.`,
  },
];

/** What the directory build must not mention: files it does not ship and installs it cannot check. */
const FORBIDDEN = [/scripts\//u, /\.mjs\b/u, /npm install/u, /assets\/AGENTS\.md/u];

let skill = readFileSync(join(root, "skills/predok/SKILL.md"), "utf8");
for (const { what, from, to } of REPLACEMENTS) {
  const found = skill.match(new RegExp(from.source, "gu")) ?? [];
  if (found.length !== 1) {
    throw new Error(`SKILL.md: the ${what} text matched ${String(found.length)} times, not once`);
  }
  skill = skill.replace(from, to);
}
for (const pattern of FORBIDDEN) {
  if (pattern.test(skill)) throw new Error(`the directory SKILL.md still mentions ${String(pattern)}`);
}

rmSync(join(out, ".claude-plugin"), { recursive: true, force: true });
rmSync(join(out, "skills"), { recursive: true, force: true });
mkdirSync(join(out, ".claude-plugin"), { recursive: true });
mkdirSync(join(out, "skills/predok/assets"), { recursive: true });

cpSync(join(root, ".claude-plugin/plugin.json"), join(out, ".claude-plugin/plugin.json"));
cpSync(join(root, ".claude-plugin/icon.png"), join(out, ".claude-plugin/icon.png"));
cpSync(join(root, ".mcp.json"), join(out, ".mcp.json"));
cpSync(join(root, "LICENSE"), join(out, "LICENSE"));
writeFileSync(join(out, "skills/predok/SKILL.md"), skill);
// The manual: Markdown only, generated from the knowledge base (README.md says so).
cpSync(join(root, "skills/predok/references"), join(out, "skills/predok/references"), {
  recursive: true,
});
cpSync(join(root, "skills/predok/assets/AGENTS.md"), join(out, "skills/predok", TEMPLATE));
// README.md of the folder is written by hand (the listing reads it); this script leaves it alone.
console.log(out);
