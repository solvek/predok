// Turns a staged copy of the skill folder into the OpenAI variant for the ChatGPT/Codex plugin directory.
// It leaves out what does not belong in a ChatGPT plugin: the Chrome page (references/tools/chrome.md) and the
// local scan-viewer, instructions to work in the user's signed-in browser, other MCP servers to connect (unofficial
// connectors to third-party services among them) and a prompt that installs from a remote page. Blocks of SKILL.md
// between `<!-- openai:<name> -->` and `<!-- /openai -->` are replaced by scripts/openai/<name>.md.
// The scripts are the frozen set of the package that passed the automatic check on 2026-12-22 (see freezeScripts).
// Then it fails when any relative Markdown link points to a file that is not there, or when a forbidden phrase is
// left.
// Usage: node scripts/openai-variant.mjs <staged skill folder>   (never run on the repo's own folder)
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
export const blocksDir = path.join(here, "openai");
// The fan-chart scripts as they were in 0.7.4. OpenAI's automatic check rejected every package with the newer ones
// (with and without scripts/kit/app-bridge.js) and accepted the same skill with these; it gives no reason.
// The trials and what is still unknown: docs/directory-listing.md, «Автоматична перевірка скіла».
export const frozenFanChart = path.join(blocksDir, "fan-chart");

function walk(d) {
  return fs.readdirSync(d, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]);
}

// Replaces every `<!-- openai:<name> -->` … `<!-- /openai -->` block (markers on lines of their own) by the
// file <name>.md of `dir`. Throws on a missing file, a nested or unclosed block, or a stray end marker.
export function applyBlocks(text, dir = blocksDir) {
  const out = [];
  let name = null;
  for (const line of text.split("\n")) {
    const open = line.match(/^<!-- openai:([a-z0-9-]+) -->\s*$/);
    const close = /^<!-- \/openai -->\s*$/.test(line);
    if (open) {
      if (name) throw new Error(`openai block "${open[1]}" opens inside "${name}"`);
      name = open[1];
      const file = path.join(dir, `${name}.md`);
      if (!fs.existsSync(file)) throw new Error(`no replacement for openai block "${name}": ${file}`);
      const body = fs.readFileSync(file, "utf8").replace(/\n+$/, "");
      if (body) out.push(body);
    } else if (close) {
      if (!name) throw new Error("<!-- /openai --> without an opening marker");
      name = null;
    } else if (!name) out.push(line);
  }
  if (name) throw new Error(`openai block "${name}" is not closed`);
  return out.join("\n");
}

// Exact rewrites of the manual (generated from predok-commons, so it cannot carry markers). Each is
// [from, to]; a `from` that is no longer in the manual does nothing, and `forbidden` below catches what is left.
export const rewrites = [
  ["Predok, the Chrome browser with your sign-ins, GLX", "Predok, GLX"],
  ["2. In your Chrome the agent opens the scans on FamilySearch or an archive's site.",
    "2. The agent gives you links to the scans on FamilySearch or an archive's site."],
  ["an application or a Chrome extension that shows the site the address of another country",
    "an application that shows the site the address of another country"],
  ["shows its scans only on its own site\nto a signed-in user, so", "shows its scans only on its own site, so"],
  // Agent work in the user's signed-in browser: the person opens such sites, the agent gives the link.
  ["open it only in the [user's browser](../tools/), where they are already signed in, or give the user a ready search link.",
    "give the user a ready search link to open in their own account."],
  ["- If you have the [user's browser](../tools/) where they are already signed in to FamilySearch, search there following the instructions above. If not, compose a ready search link",
    "- Compose a ready search link"],
  ["- Open sites that require sign-in or block automated requests (FamilySearch, MyHeritage, Ancestry) only in the [user's browser](../tools/), or give the person a ready link.",
    "- Do not open sites that require sign-in or block automated requests (FamilySearch, MyHeritage, Ancestry) yourself: give the person a ready link."],
  ["do not look for workarounds and do not install a VPN without the person's consent: tell them to turn the VPN on, and then work in their [browser](../tools/) or give them the link.",
    "do not look for workarounds: give the person the link and say that the site may not open from their country."],
  [", or work in their [browser](../tools/) only with single searches at their request.", "."],
  [", or search only in their [browser](../tools/) with single searches at their request.", "."],
  ["suggest that the user search there themselves or in their [browser](../tools/).",
    "suggest that the user search there themselves."],
  ["Open them in the built-in browser or in the person's [Chrome](../tools/); if there is no browser, give",
    "Open them in a browser if you have one; otherwise give"],
];

// Phrases that must not be left in the OpenAI variant (case-insensitive).
export const forbidden = [
  /remote-debugging/i, /devtools protocol/i, /scan-viewer\/local\.mjs/i, /chrome\.md/i,
  /familysearch-mcp/i, /unofficial MCP/i, /community MCP server/i, /genealogy MCP servers/i,
  /servers connected in this client/i, /offer once to connect it/i, /offer the person to connect it/i,
  /user's browser\]\(/i, /browser\]\(\.\.\/tools/i, /browser\(\.\.\/tools/i, /work in the user's\s+browser/i,
  /predok\.ai\/install/i, /<!-- \/?openai/i,
];

// Rewrites one Markdown text of the staged skill.
export function rewrite(text) {
  let lines = text.split("\n");
  // A list item or table row that is only about the Chrome page or the local scan-viewer goes away whole.
  lines = lines.filter((l) =>
    !/^(\s*[-*] |\|\s*)\[[^\]]*\]\([^)]*chrome\.md\)/.test(l) &&
    !/^\|\s*`scan-viewer\/`/.test(l) &&
    // Another service's MCP server to connect: a ChatGPT plugin does not send the model to other connectors.
    !/^- \*\*MCP server\.\*\* OpenHeritage has its own MCP server/.test(l));
  text = lines.join("\n");
  // The Chrome item of the numbered tools list of the main index, with its separator.
  text = text.replace(/\[[^\]]*\]\([^)]*chrome\.md\) · /g, "");
  // Links to the Chrome page from the prose of the manual read as links to the tools page in the rewrites.
  text = text.split("](../tools/chrome.md)").join("](../tools/)");
  for (const [from, to] of rewrites) text = text.split(from).join(to);
  text = text.replace("or in the person's Chrome", "or in the person's browser");
  // A ready prompt that has an AI install Predok from a remote page: the plugin is installed from the directory.
  text = text.replace(/\nThe simplest way is to give your AI a ready prompt:\n\n```\n[^`]*predok\.ai\/install[^`]*```\n\n[^\n]*\n\n/, "\n");
  // Keep the exact skill description that passed OpenAI's automatic check in 0.7.4.
  text = text.replace(/ In Ukrainian the same requests use words such as [^\n]*\./, "");
  // Frontmatter `see:` may list chrome.md as a plain name, not a markdown link.
  text = text.replace(/,?\s*chrome\.md/g, "").replace(/see: \[\s*,?\s*/g, "see: [");
  // Any other link to the Chrome page keeps its text and loses the target.
  text = text.replace(/\[([^\]]*)\]\(([^)\s]*chrome\.md)(#[^)]*)?\)/g, "$1");
  return text;
}

// Problems of a finished variant: dangling relative links and forbidden phrases.
export function problems(dir) {
  const found = [];
  const link = /\[[^\]]*\]\(([^)\s]+?)(?:\s+"[^"]*")?\)/g;
  for (const file of walk(dir).filter((f) => f.endsWith(".md"))) {
    const raw = fs.readFileSync(file, "utf8");
    const rel = path.relative(dir, file);
    for (const re of forbidden) if (re.test(raw)) found.push(`${rel}: forbidden phrase ${re}`);
    const text = raw.replace(/```[\s\S]*?```/g, "");
    for (const m of text.matchAll(link)) {
      const target = m[1];
      if (/^([a-z][a-z0-9+.-]*:|#|\/\/)/i.test(target)) continue;
      const p = decodeURIComponent(target.split("#")[0].split("?")[0]);
      if (!p) continue;
      if (!fs.existsSync(path.resolve(path.dirname(file), p))) found.push(`${rel}: dangling link ${target}`);
    }
  }
  return found;
}

// Leaves only scan-region/ of the skill's scripts and puts the frozen fan-chart/ next to it. Everything else (kit/,
// viewer/ with the local scan-viewer that drives the person's Chrome, whatever is copied from predok-commons later)
// stays out of the OpenAI package until it is tried against the check.
export function freezeScripts(dir) {
  const scripts = path.join(dir, "scripts");
  for (const name of fs.existsSync(scripts) ? fs.readdirSync(scripts) : [])
    if (name !== "scan-region") fs.rmSync(path.join(scripts, name), { recursive: true, force: true });
  fs.cpSync(frozenFanChart, path.join(scripts, "fan-chart"), { recursive: true });
}

// Makes the variant in place in a staged skill folder; returns the list of problems (empty when it is fine).
export function makeVariant(dir, blocks = blocksDir) {
  if (!fs.existsSync(path.join(dir, "SKILL.md"))) throw new Error(`Not a skill folder: ${dir}`);
  fs.rmSync(path.join(dir, "references", "tools", "chrome.md"), { force: true });
  freezeScripts(dir);
  for (const file of walk(dir).filter((f) => f.endsWith(".md"))) {
    const before = fs.readFileSync(file, "utf8");
    const text = rewrite(applyBlocks(before, blocks));
    if (text !== before) fs.writeFileSync(file, text);
  }
  return problems(dir);
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  const dir = path.resolve(process.argv[2] ?? "");
  const found = makeVariant(dir);
  if (found.length) {
    console.error("OpenAI variant has problems:\n" + found.join("\n"));
    process.exit(1);
  }
  console.log("OpenAI variant OK");
}
