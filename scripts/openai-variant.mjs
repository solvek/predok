// Turns a staged copy of the skill folder into the OpenAI variant: leaves out what OpenAI's skill scan
// reads as access control circumvention (references/tools/chrome.md, the local scan-viewer with Chrome
// remote debugging, and every link or mention that points to them), then fails when any relative
// Markdown link in the folder points to a file that is not there.
// Usage: node scripts/openai-variant.mjs <staged skill folder>   (never run on the repo's own folder)
import fs from "node:fs";
import path from "node:path";

const dir = path.resolve(process.argv[2] ?? "");
if (!fs.existsSync(path.join(dir, "SKILL.md"))) throw new Error(`Not a skill folder: ${dir}`);
const refs = path.join(dir, "references");

function walk(d) {
  return fs.readdirSync(d, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]);
}

fs.rmSync(path.join(refs, "tools", "chrome.md"), { force: true });

const chromeLink = /\[([^\]]*)\]\(([^)\s]*chrome\.md)(#[^)]*)?\)/g;
for (const file of walk(dir).filter((f) => f.endsWith(".md"))) {
  const before = fs.readFileSync(file, "utf8");
  let lines = before.split("\n");
  // A list item or table row that is only about the Chrome page or the local scan-viewer goes away whole.
  lines = lines.filter((l) =>
    !/^(\s*[-*] |\|\s*)\[[^\]]*\]\([^)]*chrome\.md\)/.test(l) &&
    !/^\|\s*`scan-viewer\/`/.test(l));
  let text = lines.join("\n");
  // The Chrome item of the numbered tools list of the main index, with its separator.
  text = text.replace(/\[[^\]]*\]\([^)]*chrome\.md\) · /g, "");
  // Specific sentences that name the Chrome of the user in prose.
  text = text
    .replace("Predok, the Chrome browser with your sign-ins, GLX", "Predok, GLX")
    .replace("2. In your Chrome the agent opens the scans on FamilySearch or an archive's site.",
      "2. The agent gives you links to the scans on FamilySearch or an archive's site.")
    .replace("an application or a Chrome extension that shows the site the address of another country",
      "an application that shows the site the address of another country")
    .replace("or in the person's Chrome", "or in the person's browser")
    .replace("or in the person's [Chrome]", "or in the person's browser");
  // The local scan-viewer uses a person's Chrome with remote debugging; that browser-control
  // instruction fails OpenAI's automated plugin scan, so the OpenAI variant keeps only the viewer link.
  text = text.replace(
    /\nWhen you can run commands on the person's computer and they want the real\nscan under the markup, make the page there[\s\S]*?One citation\nper run, on demand; do not download every scan of a list\.\n/,
    "\nWhen the person wants the real scan under the markup, give them the predok.ai viewer link for that citation (or the scan link) and tell them to open it in their browser.\n"
  );
  text = text.replace("shows its scans only on its own site\nto a signed-in user, so",
    "shows its scans only on its own site, so");
  // Keep the exact skill description that passed OpenAI's automatic check in 0.7.7.
  text = text.replace(/ In Ukrainian the same requests use words such as [^\n]*\./, "");
  // Frontmatter `see:` may list chrome.md as a plain name, not a markdown link.
  text = text.replace(/,?\s*chrome\.md/g, "").replace(/see: \[\s*,?\s*/g, "see: [");
  // Any other link keeps its text and loses the target.
  text = text.replace(chromeLink, "$1");
  if (text !== before) fs.writeFileSync(file, text);
}

// Verify: nothing points to the Chrome page, and no relative link is dangling.
const problems = [];
const link = /\[[^\]]*\]\(([^)\s]+?)(?:\s+"[^"]*")?\)/g;
for (const file of walk(dir).filter((f) => f.endsWith(".md"))) {
  const text = fs.readFileSync(file, "utf8").replace(/```[\s\S]*?```/g, "");
  for (const m of text.matchAll(link)) {
    const target = m[1];
    if (/^([a-z][a-z0-9+.-]*:|#|\/\/)/i.test(target)) continue;
    const p = decodeURIComponent(target.split("#")[0].split("?")[0]);
    if (!p) continue;
    if (/chrome\.md/.test(p)) problems.push(`${path.relative(dir, file)}: still links to chrome.md`);
    else if (!fs.existsSync(path.resolve(path.dirname(file), p)))
      problems.push(`${path.relative(dir, file)}: dangling link ${target}`);
  }
}
if (problems.length) {
  console.error("OpenAI variant has problems:\n" + problems.join("\n"));
  process.exit(1);
}
console.log("OpenAI variant OK");
