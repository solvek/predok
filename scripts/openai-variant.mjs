// Turns a staged copy of the skill folder into the OpenAI variant: leaves out what OpenAI's skill scan
// rejects (the page references/tools/chrome.md and every link or mention that points to it), then fails
// when any relative Markdown link in the folder points to a file that is not there.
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
  // A list item or table row that is only about the Chrome page goes away whole.
  lines = lines.filter((l) => !/^(\s*[-*] |\|\s*)\[[^\]]*\]\([^)]*chrome\.md\)/.test(l));
  let text = lines.join("\n");
  // The Chrome item of the numbered tools list of the main index, with its separator.
  text = text.replace(/\[[^\]]*\]\([^)]*chrome\.md\) · /g, "");
  // Specific sentences that name the Chrome of the user in prose.
  text = text
    .replace("Predok, the Chrome browser with your sign-ins, GLX", "Predok, GLX")
    .replace("2. In your Chrome the agent opens the scans on FamilySearch or an archive's site.",
      "2. The agent gives you links to the scans on FamilySearch or an archive's site.");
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
