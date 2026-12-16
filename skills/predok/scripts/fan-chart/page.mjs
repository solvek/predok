// The fan chart page from chart data: the pure part of render.mjs, shared by the command line, the skill and the server.
// No dependencies besides the files next to it. Two modes:
//   standalone (default)  the data is baked into the page, which is a plain HTML file;
//   app                   the page has no data and waits for it from the host (MCP Apps, see kit/app-bridge.js).
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { fillTemplate, jsonForScript } from "../kit/embed.mjs";
import { chart, serialise, serialiseAll } from "./i18n.mjs";

const here = dirname(fileURLToPath(import.meta.url));
const template = readFileSync(join(here, "template.html"), "utf8");
const bridge = readFileSync(join(here, "..", "kit", "app-bridge.js"), "utf8");

/** Page HTML for the data; pure, so other scripts can call it. `mode: "app"` ignores the data and the language. */
export function renderPage(
  { rows, forks = [], src = {}, cit = {} },
  {
    lang = "uk",
    show = 5,
    title = "",
    date = new Date().toLocaleDateString("sv-SE"),
    mode = "standalone",
  } = {},
) {
  if (!Number.isInteger(show) || show < 1 || show > 5)
    throw new Error("--show must be an integer from 1 to 5");
  if (mode === "app") {
    return fillTemplate(template, {
      BRIDGE: bridge.replace(/<\/script/gi, "<\\/script"),
      I18N: serialiseAll(),
      DATA: "[]",
      FORKS: "[]",
      SRC: "{}",
      CIT: "{}",
      TITLE: '""',
      SHOW: "5",
      LANG: "uk",
      DATE: "",
    });
  }
  if (!chart[lang])
    throw new Error(
      `Unknown language "${lang}": ${Object.keys(chart).join(", ")}`,
    );
  return fillTemplate(template, {
    BRIDGE: "",
    DATA: jsonForScript(rows),
    FORKS: jsonForScript(forks),
    SRC: jsonForScript(src),
    CIT: jsonForScript(cit),
    I18N: serialise(lang),
    TITLE: jsonForScript(title),
    SHOW: String(show),
    LANG: lang,
    DATE: date,
  });
}
