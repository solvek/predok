// The scan viewer, the part pages build on: the DOM contract of core.js (the viewport, the picture, the markup, the
// panel of blocks, the help of the keys), its style and the script of a page. Gortach of Imennyk builds its page of a
// scan with these pieces and adds its editing; the read-only page of Predok (page.mjs) is built with them too.
// No dependencies besides the files next to it.
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { esc } from "../html.mjs";
import { jsonForScript } from "../reports/kit/embed.mjs";
import {
  adjustLook,
  homeView,
  hotkeyAction,
  lookFilter,
  readLook,
  turnBox,
  turnTransform,
} from "./look.mjs";

const here = dirname(fileURLToPath(import.meta.url));
const CORE = readFileSync(join(here, "core.js"), "utf8");

/** The share of the width of a scan the viewport shows at first: a hand is read without zooming. */
export const DEFAULT_WIDTH_SHARE = 0.5;

/** The languages the pieces speak. */
export const SCAN_LANGS = ["uk", "en", "pl"];

const LABELS = {
  uk: {
    record: "запис",
    line: "рядок",
    word: "слово",
    zoomOut: "менше",
    zoomHome: "типовий масштаб",
    zoomIn: "більше",
    full: "на весь екран і назад",
    neighbours: "Сусідні скани",
    prev: "попередній скан",
    next: "наступний скан",
    side: "Прочитане на скані",
    keys: "Гарячі клавіші",
    reset: "скинути вигляд",
    close: "закрити",
    toggle: "згорнути чи розгорнути панель",
    blocks: "⟨ блоки",
    devtools:
      "Ctrl+Shift+J і Ctrl+Shift+K деякі браузери забирають собі (інструменти розробника).",
    imgFailed:
      "Зображення скана не завантажилось: розмітку показано без нього.",
    imgPartial: "Частина зображення скана не завантажилась.",
    noImage:
      "Зображення скана тут немає: розмітку показано на порожньому аркуші.",
    hint: "тягніть, щоб посунути; колесо — масштаб; клік по сегменту — його блок; клік по блоку — його місце на скані; ⛶ — на весь екран; ? — гарячі клавіші",
  },
  en: {
    record: "record",
    line: "line",
    word: "word",
    zoomOut: "smaller",
    zoomHome: "default scale",
    zoomIn: "larger",
    full: "full screen and back",
    neighbours: "Neighbour scans",
    prev: "previous scan",
    next: "next scan",
    side: "What is read on the scan",
    keys: "Hot keys",
    reset: "reset the look",
    close: "close",
    toggle: "fold or unfold the panel",
    blocks: "⟨ blocks",
    devtools:
      "Some browsers take Ctrl+Shift+J and Ctrl+Shift+K for themselves (developer tools).",
    imgFailed:
      "The image of the scan did not load: the markup is shown without it.",
    imgPartial: "A part of the image of the scan did not load.",
    noImage: "No image of the scan here: the markup is shown on a blank sheet.",
    hint: "drag to move; wheel to zoom; a click on a segment shows its block; a click on a block shows its place on the scan; ⛶ full screen; ? hot keys",
  },
  pl: {
    record: "wpis",
    line: "wiersz",
    word: "słowo",
    zoomOut: "mniej",
    zoomHome: "domyślna skala",
    zoomIn: "więcej",
    full: "pełny ekran i z powrotem",
    neighbours: "Sąsiednie skany",
    prev: "poprzedni skan",
    next: "następny skan",
    side: "Odczytane na skanie",
    keys: "Skróty klawiszowe",
    reset: "przywróć wygląd",
    close: "zamknij",
    toggle: "zwiń lub rozwiń panel",
    blocks: "⟨ bloki",
    devtools:
      "Niektóre przeglądarki zabierają Ctrl+Shift+J i Ctrl+Shift+K dla siebie (narzędzia programisty).",
    imgFailed: "Obraz skanu się nie wczytał: znaczniki pokazano bez niego.",
    imgPartial: "Część obrazu skanu się nie wczytała.",
    noImage: "Nie ma tu obrazu skanu: znaczniki pokazano na pustym arkuszu.",
    hint: "przeciągnij, aby przesunąć; kółko — skala; klik w segment — jego blok; klik w blok — jego miejsce na skanie; ⛶ — pełny ekran; ? — skróty",
  },
};

/** The words of the viewer in a language (uk when the language is not known). */
export function scanLabels(lang) {
  return LABELS[lang] ?? LABELS.uk;
}

/** The keys the core does, as the help lists them. A page adds the rows of its own keys. */
const CORE_KEYS = {
  uk: [
    ["Ctrl + /", "інвертувати кольори зображення"],
    ["Ctrl + K", "збільшити яскравість"],
    ["Ctrl + J", "зменшити яскравість"],
    ["Ctrl + Shift + K", "збільшити контраст"],
    ["Ctrl + Shift + J", "зменшити контраст"],
    ["=", "збільшити масштаб"],
    ["-", "зменшити масштаб"],
    ["Shift + R", "повернути скан праворуч"],
    ["Shift + ↑ ↓ ← →", "посунути скан"],
    ["Shift + D", "завантажити зображення"],
    ["F", "на весь екран і назад"],
    ["↑", "попередній блок (з першого — останній блок попереднього скана)"],
    ["↓", "наступний блок (з останнього — перший блок наступного скана)"],
    ["?", "ця підказка"],
  ],
  en: [
    ["Ctrl + /", "invert the colours of the image"],
    ["Ctrl + K", "more brightness"],
    ["Ctrl + J", "less brightness"],
    ["Ctrl + Shift + K", "more contrast"],
    ["Ctrl + Shift + J", "less contrast"],
    ["=", "zoom in"],
    ["-", "zoom out"],
    ["Shift + R", "turn the scan right"],
    ["Shift + ↑ ↓ ← →", "move the scan"],
    ["Shift + D", "download the image"],
    ["F", "full screen and back"],
    [
      "↑",
      "previous block (from the first, the last block of the previous scan)",
    ],
    ["↓", "next block (from the last, the first block of the next scan)"],
    ["?", "this help"],
  ],
  pl: [
    ["Ctrl + /", "odwróć kolory obrazu"],
    ["Ctrl + K", "jaśniej"],
    ["Ctrl + J", "ciemniej"],
    ["Ctrl + Shift + K", "więcej kontrastu"],
    ["Ctrl + Shift + J", "mniej kontrastu"],
    ["=", "powiększ"],
    ["-", "pomniejsz"],
    ["Shift + R", "obróć skan w prawo"],
    ["Shift + ↑ ↓ ← →", "przesuń skan"],
    ["Shift + D", "pobierz obraz"],
    ["F", "pełny ekran i z powrotem"],
    ["↑", "poprzedni blok (z pierwszego — ostatni blok poprzedniego skanu)"],
    ["↓", "następny blok (z ostatniego — pierwszy blok następnego skanu)"],
    ["?", "ta pomoc"],
  ],
};

/** The rows of the help for the keys the core does: `[keys, what]`. */
export function coreKeys(lang) {
  return CORE_KEYS[lang] ?? CORE_KEYS.uk;
}

/**
 * The help of the hot keys: a dialog inside the scan, so it shows in fullscreen as well. `rows` are `[keys, what]`;
 * the keys are split on « + » into `<kbd>`.
 */
export function keysDialog(rows, lang) {
  const t = scanLabels(lang);
  const body = rows
    .map(
      ([keys, what]) =>
        `<tr><td>${keys
          .split(" + ")
          .map((key) => `<kbd>${esc(key)}</kbd>`)
          .join(" + ")}</td><td>${esc(what)}</td></tr>`,
    )
    .join("");
  return `<dialog class="g-keys" aria-label="${esc(t.keys)}"><form method="dialog"><h3>${esc(t.keys)}</h3><table>${body}</table><p class="fine">${esc(t.devtools)}</p><div class="g-keys-acts"><button type="button" data-look="plain">${esc(t.reset)}</button><button autofocus>${esc(t.close)}</button></div></form></dialog>`;
}

/**
 * The `points` of a polygon in pixels of a scan `width` × `height`; the polygon in fractions 0–1, as pairs
 * `[[x, y], …]` or flat `[x, y, x, y, …]`.
 */
export function segmentPoints(polygon, width, height) {
  const pairs = [];
  if (polygon.length > 0 && Array.isArray(polygon[0])) pairs.push(...polygon);
  else
    for (let i = 0; i + 1 < polygon.length; i += 2)
      pairs.push([polygon[i], polygon[i + 1]]);
  return pairs
    .map(
      ([x, y]) =>
        `${String(Math.round(x * width * 10) / 10)},${String(Math.round(y * height * 10) / 10)}`,
    )
    .join(" ");
}

const KIND_ORDER = { record: 0, line: 1, word: 2 };

/**
 * The svg of the markup: one polygon per segment with a polygon, records first, then lines, then words (so the
 * smaller lies on top and takes the click). A segment is `{ id, kind, polygon, title? }`.
 */
export function markupSvg(segments, width, height) {
  const shape = segments
    .filter((s) => Array.isArray(s.polygon) && s.polygon.length > 0)
    .toSorted((a, b) => (KIND_ORDER[a.kind] ?? 0) - (KIND_ORDER[b.kind] ?? 0))
    .map(
      (s) =>
        `<polygon class="k-${esc(s.kind)}" data-seg="${esc(String(s.id))}" points="${segmentPoints(s.polygon, width, height)}">${s.title ? `<title>${esc(s.title)}</title>` : ""}</polygon>`,
    )
    .join("");
  return `<svg class="g-mk" viewBox="0 0 ${String(width)} ${String(height)}" width="${String(width)}" height="${String(height)}">${shape}</svg>`;
}

/** The address of the deep-zoom tiles of a FamilySearch image (`apid` such as `3:1:3QHN-T7BW-4F4S-1`), up to the level. */
export function familySearchTiles(apid) {
  if (!/^[0-9A-Za-z:._-]+$/.test(apid))
    throw new Error(
      "a FamilySearch image id has letters, digits, «:», «.», «_», «-»",
    );
  return `https://sg30p0.familysearch.org/service/records/storage/deepzoomcloud/dz/v1/apid:${apid}/image_files/`;
}

/**
 * The picture of a scan: an image (`src`, an http(s) or data:image address or a path of the same site), deep-zoom tiles (`tiles`: the https address
 * up to the level or a relative folder next to the page, and the level), or a blank sheet. Always the element `.g-pic` the filters of the look apply to.
 */
export function pictureHtml({ src, tiles, level, width, height, alt = "" }) {
  const size = `width:${String(width)}px;height:${String(height)}px`;
  // An http(s) or data:image address, or a path on the same site (not «//host»).
  if (typeof src === "string" && /^(https?:|data:image\/|\/(?!\/))/i.test(src))
    return `<img class="g-pic" src="${esc(src)}" width="${String(width)}" height="${String(height)}" alt="${esc(alt)}" draggable="false">`;
  // Tiles at an https address, or in a folder next to the page (relative: no scheme, no «//», no «..»).
  const relative =
    typeof tiles === "string" &&
    /^[A-Za-z0-9._-][A-Za-z0-9._/-]*\/$/.test(tiles) &&
    !tiles.split("/").includes("..");
  if (typeof tiles === "string" && (/^https:\/\//.test(tiles) || relative))
    return `<div class="g-pic g-tiles" style="${size}" data-tiles="${esc(tiles)}"${level ? ` data-level="${String(level)}"` : ""}></div>`;
  return `<div class="g-pic g-blank" style="${size}"></div>`;
}

/**
 * The viewport: the picture and the svg in `.vp-in`, the zoom buttons, the arrows to neighbour scans (`nav`: html of
 * `a.g-arrow[rel]` or spans), and what is selected first. `address: false` keeps the selection out of the address bar
 * (a page in a frame).
 */
export function viewportHtml({
  width,
  height,
  picture,
  svg,
  nav = "",
  selected = null,
  share = DEFAULT_WIDTH_SHARE,
  address = true,
  lang,
}) {
  const t = scanLabels(lang);
  const sel =
    selected === null || selected === undefined
      ? ""
      : ` data-sel="${esc(String(selected))}"`;
  return `<div class="vp" data-sw="${String(width)}" data-sh="${String(height)}" data-share="${String(share)}"${sel}${address ? "" : ' data-address="off"'}>
      <div class="vp-in" style="width:${String(width)}px;height:${String(height)}px">${picture}${svg}</div>
      <div class="vp-zoom"><button type="button" data-act="out" title="${esc(t.zoomOut)}">−</button><button type="button" data-act="home" title="${esc(t.zoomHome)}">◎</button><button type="button" data-act="in" title="${esc(t.zoomIn)}">+</button><button type="button" data-act="full" title="${esc(t.full)}" aria-pressed="false">⛶</button></div>
      ${nav === "" ? "" : `<nav class="vp-nav" aria-label="${esc(t.neighbours)}">${nav}</nav>`}
    </div>`;
}

/** The notes the core shows when the picture fails, in part or whole (`.img-failed`, `.img-partial` of `.g-scan`). */
export function pictureNotes(lang) {
  const t = scanLabels(lang);
  return `<p class="g-note g-imgfail">${esc(t.imgFailed)}</p><p class="g-note g-imgpart">${esc(t.imgPartial)}</p>`;
}

/** The layer boxes (record, line, word) of the head of the panel. */
export function layerBoxes(lang) {
  const t = scanLabels(lang);
  return `<span class="g-layers">${["record", "line", "word"]
    .map(
      (k) =>
        `<label><input type="checkbox" data-layer="${k}" checked> ${esc(t[k])}</label>`,
    )
    .join("")}</span>`;
}

/** The panel of blocks: its head (`head`: html before the help and the fold buttons) and its body. */
export function sidePanel({ head = "", body, lang, attrs = "" }) {
  const t = scanLabels(lang);
  return `<aside class="g-scan-side" aria-label="${esc(t.side)}"${attrs}>
        <div class="g-side-head">${head}<button type="button" class="g-keys-open" title="${esc(t.keys)}" aria-haspopup="dialog">?</button><button type="button" class="g-side-toggle" aria-expanded="true" title="${esc(t.toggle)}">⟩</button></div>
        <div class="g-side-body">${body}</div>
      </aside>`;
}

/**
 * The style of the viewer. Colours come from the variables of the page (`--line`, `--card`, `--ink`, `--muted`,
 * `--soft`, `--grape`, `--danger`, `--serif`), with plain ones when a page has none.
 */
export const SCAN_STYLE = `<style>
  .g-scan { --sv-line: var(--line, #d6d2c8); --sv-card: var(--card, #fff); --sv-ink: var(--ink, #1f241f); --sv-muted: var(--muted, #6b706a); --sv-soft: var(--soft, #e8e5de); --sv-accent: var(--grape, #2e7d32); --sv-danger: var(--danger, #a3352b); display: grid; grid-template-columns: minmax(0, 1.6fr) minmax(300px, 1fr); gap: 16px; align-items: start; }
  @media (max-width: 860px) { .g-scan { grid-template-columns: 1fr; } }
  .vp { position: relative; overflow: hidden; height: clamp(360px, 76vh, 1000px); border: 1px solid var(--sv-line); background: #2c2824; cursor: grab; touch-action: none; user-select: none; }
  .vp.drag { cursor: grabbing; }
  .vp-in { position: absolute; left: 0; top: 0; transform-origin: 0 0; }
  .vp-in img.g-pic { display: block; max-width: none; pointer-events: none; }
  .g-tiles { position: relative; overflow: hidden; pointer-events: none; }
  .g-tiles img { position: absolute; transform-origin: 0 0; max-width: none; visibility: hidden; }
  .g-tiles img.ok { visibility: visible; }
  .g-blank { background: repeating-linear-gradient(45deg, #ece9df 0 40px, #e4e0d3 40px 80px); }
  .vp-zoom { position: absolute; right: 8px; top: 8px; display: flex; gap: 4px; z-index: 2; }
  .vp-zoom button { width: 32px; padding: 2px 0; font: inherit; border: 1px solid var(--sv-line); border-radius: 6px; background: var(--sv-card); color: var(--sv-ink); cursor: pointer; }
  .vp-nav { position: absolute; left: 50%; bottom: 12px; transform: translateX(-50%); display: flex; gap: 8px; z-index: 2; }
  .g-arrow { padding: 4px 14px; border: 1px solid var(--sv-line); border-radius: 6px; color: var(--sv-ink); text-decoration: none; background: var(--sv-card); white-space: nowrap; box-shadow: 0 2px 8px rgb(0 0 0 / 0.25); }
  .g-arrow.off { color: var(--sv-muted); opacity: 0.6; }
  .g-mk { position: absolute; left: 0; top: 0; overflow: visible; }
  .g-mk polygon { fill: transparent; stroke-width: 1.5; vector-effect: non-scaling-stroke; pointer-events: all; cursor: pointer; }
  .g-mk .k-record { stroke: var(--sv-accent); stroke-dasharray: 6 4; }
  .g-mk .k-line { stroke: #2f7fb5; }
  .g-mk .k-word { stroke: #c27c0e; }
  .g-mk polygon.sel { stroke: var(--sv-danger); stroke-width: 3; fill: rgb(163 53 43 / 0.12); }
  .vp.hide-record .k-record, .vp.hide-line .k-line, .vp.hide-word .k-word { display: none; }
  .g-note { color: var(--sv-muted); font-style: italic; }
  .g-imgfail, .g-imgpart { display: none; }
  .img-failed .g-imgfail, .img-partial:not(.img-failed) .g-imgpart { display: block; }
  .g-scan-side { position: relative; border: 1px solid var(--sv-line); border-radius: 10px; background: var(--sv-card); }
  .g-side-head { display: flex; flex-wrap: wrap; align-items: center; gap: 6px 12px; padding: 6px 12px; border-bottom: 1px solid var(--sv-soft); font-size: 14px; color: var(--sv-muted); }
  .g-side-head label { display: inline-flex; gap: 4px; align-items: center; }
  .g-side-toggle { display: none; margin-left: auto; font: inherit; border: 1px solid var(--sv-line); border-radius: 6px; background: var(--sv-card); color: var(--sv-ink); cursor: pointer; padding: 2px 10px; }
  .g-side-body { position: relative; max-height: 76vh; overflow: auto; padding: 6px 10px 12px; }
  .g-blk { margin: 6px 0; padding: 6px 8px; border: 1px solid var(--sv-soft); border-radius: 8px; cursor: pointer; }
  .g-blk .g-blk { margin: 6px 0 0 6px; }
  /* The selected block: a thick dark frame. */
  .g-blk.sel { outline: 3px solid var(--sv-ink); outline-offset: 1px; }
  .g-blk.k-record > .g-tx { color: var(--sv-muted); font-size: 13px; }
  .g-tx { font: 17px/1.45 var(--serif, Georgia, serif); display: flex; gap: 6px; align-items: baseline; }
  .g-tx .t { flex: 1; }
  .g-tx mark { background: transparent; border-bottom: 2px solid #c27c0e; color: inherit; }
  .g-tx mark.sel { background: rgb(194 124 14 / 0.25); }
  .g-ev, .g-tie { margin: 4px 0 0; font-size: 14px; cursor: default; }
  html.g-lock { overflow: hidden; }
  .g-scan.g-full { position: fixed; inset: 0; z-index: 1000; display: block; background: #2c2824; }
  .g-scan.g-full .vp { height: 100vh; border: 0; }
  .g-scan.g-full .vp-tools, .g-scan.g-full .g-imgfail, .g-scan.g-full .g-imgpart { display: none; }
  .g-scan.g-full .g-scan-side { position: absolute; right: 16px; top: 50%; transform: translateY(-50%); width: min(440px, 42vw); box-shadow: 0 10px 40px rgb(0 0 0 / 0.35); z-index: 3; }
  .g-scan.g-full .g-side-body { max-height: 78vh; }
  .g-scan.g-full .g-side-toggle { display: inline-block; }
  .g-scan.g-full .g-scan-side.g-collapsed { width: auto; }
  .g-scan.g-full .g-scan-side.g-collapsed .g-side-body, .g-scan.g-full .g-scan-side.g-collapsed .g-layers, .g-scan.g-full .g-scan-side.g-collapsed .g-todo { display: none; }
  .g-keys-open { margin-left: auto; font: inherit; font-weight: 600; width: 26px; padding: 0; border: 1px solid var(--sv-line); border-radius: 50%; background: var(--sv-card); color: var(--sv-ink); cursor: pointer; }
  .g-keys-open + .g-side-toggle { margin-left: 0; }
  .g-keys { max-width: min(560px, 92vw); border: 1px solid var(--sv-line); border-radius: 10px; background: var(--sv-card); color: var(--sv-ink); padding: 12px 16px; box-shadow: 0 10px 40px rgb(0 0 0 / 0.35); }
  .g-keys::backdrop { background: rgb(0 0 0 / 0.3); }
  .g-keys h3 { margin: 0 0 8px; }
  .g-keys table { border-collapse: collapse; width: 100%; font-size: 14px; }
  .g-keys td { padding: 4px 8px; border-top: 1px solid var(--sv-soft); vertical-align: top; }
  .g-keys td:first-child { white-space: nowrap; }
  .g-keys kbd { font: 600 12px var(--mono, monospace); padding: 1px 5px; border: 1px solid var(--sv-line); border-radius: 4px; background: var(--paper, transparent); }
  .g-keys .g-keys-acts { display: flex; gap: 8px; justify-content: flex-end; margin: 10px 0 0; }
  .g-keys button { font: inherit; font-size: 14px; padding: 3px 10px; border: 1px solid var(--sv-line); border-radius: 6px; background: var(--sv-card); color: var(--sv-ink); cursor: pointer; }
</style>`;

const LOOK_FUNCTIONS = [
  hotkeyAction,
  adjustLook,
  lookFilter,
  readLook,
  turnBox,
  turnTransform,
  homeView,
];

/**
 * The script of a page of a scan: the functions of look.mjs, the words `SCAN_UI` of the language, the core, then the
 * page's own `extension` (the source of a script that sets `window.scanViewerExtension`, or nothing).
 */
export function scanScript({ lang, extension = "" } = {}) {
  const ui = { blocks: scanLabels(lang).blocks };
  const source = `${LOOK_FUNCTIONS.map((f) => f.toString()).join("\n")}\nconst SCAN_UI = ${jsonForScript(ui)};\n${extension}\n${CORE}`;
  return `<script>\n(function () {\n${source.replace(/<\/script/gi, "<\\/script")}\n})();\n</script>`;
}
