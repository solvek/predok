// The read-only page of one scan with its markup, for Predok (the site, the MCP App, the skill): the viewer of
// core.mjs over a sheet (sheet.mjs), with the blocks of the panel showing what is read in each record and line and
// whom it names. Nothing is edited here; Gortach of Imennyk is the editing viewer over the same core.
import { esc } from "../html.mjs";
import {
  coreKeys,
  familySearchTiles,
  keysDialog,
  layerBoxes,
  markupSvg,
  pictureHtml,
  pictureNotes,
  SCAN_STYLE,
  scanLabels,
  scanScript,
  sidePanel,
  viewportHtml,
} from "./core.mjs";
import { checkSheet, sheetBlocks } from "./sheet.mjs";

const WORDS = {
  uk: {
    frame: "кадр",
    page: "сторінка",
    open: "Відкрити скан в архіві",
    citation: "Цитата",
    source: "Джерело",
    people: "Люди",
    events: "Події",
    ties: "Зв'язки",
    noText: "без транскрипції",
    nothing: "На цьому скані нічого не розмічено.",
    fsFailed:
      "FamilySearch показує скан лише на своєму сайті й лише тому, хто увійшов: відкрийте його за посиланням «Відкрити скан в архіві».",
    imageNote: "Зображення скана Предок не зберігає: воно приходить з архіву.",
  },
  en: {
    frame: "frame",
    page: "page",
    open: "Open the scan at the archive",
    citation: "Citation",
    source: "Source",
    people: "People",
    events: "Events",
    ties: "Ties",
    noText: "no transcription",
    nothing: "Nothing is marked up on this scan.",
    fsFailed:
      "FamilySearch shows the scan only on its own site and only to a signed-in user: open it with «Open the scan at the archive».",
    imageNote: "Predok keeps no image of the scan: it comes from the archive.",
  },
  pl: {
    frame: "klatka",
    page: "strona",
    open: "Otwórz skan w archiwum",
    citation: "Cytowanie",
    source: "Źródło",
    people: "Osoby",
    events: "Zdarzenia",
    ties: "Powiązania",
    noText: "bez transkrypcji",
    nothing: "Na tym skanie nic nie oznaczono.",
    fsFailed:
      "FamilySearch pokazuje skan tylko na swojej stronie i tylko zalogowanym: otwórz go przez «Otwórz skan w archiwum».",
    imageNote: "Predok nie przechowuje obrazu skanu: pochodzi on z archiwum.",
  },
};

const wordsOf = (lang) => WORDS[lang] ?? WORDS.uk;
const httpOrNull = (v) =>
  typeof v === "string" && /^https?:\/\//i.test(v) ? v : null;

/** A link out of the viewer (a card, the archive), or the plain text when the address is not http(s). */
function out(label, url) {
  const href = httpOrNull(url);
  return href === null
    ? esc(label)
    : `<a href="${esc(href)}" data-out target="_blank" rel="noopener">${esc(label)}</a>`;
}

/** The text of a block with its words marked in it; a word that is not found there only anchors. */
function blockText(segment, words, t, kindLabel) {
  if (typeof segment.text !== "string" || segment.text === "") {
    const anchors = words
      .map(
        (w) =>
          `<a id="s${esc(String(w.id))}" data-seg="${esc(String(w.id))}"></a>`,
      )
      .join("");
    return `<span class="g-note">${esc(segment.kind === "record" ? kindLabel : t.noText)}</span>${anchors}`;
  }
  let at = 0;
  let html = "";
  const anchors = [];
  for (const w of words) {
    const found =
      typeof w.text === "string" && w.text !== ""
        ? segment.text.indexOf(w.text, at)
        : -1;
    if (found === -1) {
      anchors.push(
        `<a id="s${esc(String(w.id))}" data-seg="${esc(String(w.id))}"></a>`,
      );
      continue;
    }
    html += `${esc(segment.text.slice(at, found))}<mark id="s${esc(String(w.id))}" data-seg="${esc(String(w.id))}">${esc(w.text)}</mark>`;
    at = found + w.text.length;
  }
  return html + esc(segment.text.slice(at)) + anchors.join("");
}

function blockHtml(block, t, labels) {
  const s = block.segment;
  const key = esc(String(s.id));
  const people = block.people
    .map(
      (p) =>
        `<div class="g-who">${out(p.name || p.ref, p.url)}${p.role ? ` <span class="g-role">— ${esc(p.role)}</span>` : ""}</div>`,
    )
    .join("");
  const events = block.events
    .map((e) => `<div class="g-ev">${out(e.label || e.ref, e.url)}</div>`)
    .join("");
  const ties = block.ties
    .map((x) => `<div class="g-tie">${out(x.label || x.ref, x.url)}</div>`)
    .join("");
  const children = block.children
    .map((child) => blockHtml(child, t, labels))
    .join("");
  return `<section class="g-blk k-${esc(s.kind)}" id="s${key}" data-blk="${key}" data-seg="${key}"><div class="g-tx"><span class="t">${blockText(s, block.words, t, labels[s.kind] ?? s.kind)}</span></div>${people}${events}${ties}${children}</section>`;
}

/** The style of the panel of the read-only viewer, beyond the core's. */
const PANEL_STYLE = `<style>
  .g-head h1 { font-size: 18px; margin: 0 0 4px; }
  .g-head p { margin: 0 0 8px; color: var(--muted, #6b706a); font-size: 14px; }
  .g-who { margin: 4px 0 0; padding: 2px 8px; border-left: 4px solid var(--grape, #2e7d32); font-size: 14px; }
  .g-role { color: var(--muted, #6b706a); }
  .g-ev::before { content: "• "; color: var(--muted, #6b706a); }
  .g-scan .fine { color: var(--muted, #6b706a); font-size: 13px; }
  .vp-tools { display: flex; flex-wrap: wrap; gap: 12px; align-items: center; margin: 6px 0; }
</style>`;

/** The frame of a page of its own: colours and the body. */
const DOC_STYLE = `<style>
  :root { --line: #d6d2c8; --card: #fff; --ink: #1f241f; --muted: #6b706a; --soft: #e8e5de; --grape: #2e7d32; --danger: #a3352b; --serif: Georgia, "Times New Roman", serif; }
  * { box-sizing: border-box; }
  body { margin: 0; padding: 12px 16px 24px; font: 15px/1.45 system-ui, -apple-system, "Segoe UI", Roboto, sans-serif; color: var(--ink); background: #f6f5f1; }
  .g-head a, .g-scan-side a { color: var(--grape); }
</style>`;

/**
 * The body of the viewer for a sheet: the heading, the viewport and the panel. Throws when the sheet does not pass
 * `checkSheet`. `address: false` keeps the selection out of the address bar (a page in a frame).
 */
export function scanBody(sheet, { lang = "uk", address = true } = {}) {
  const problems = checkSheet(sheet);
  if (problems.length > 0)
    throw new Error(`the sheet does not fit: ${problems.join("; ")}`);
  const t = wordsOf(lang);
  const labels = scanLabels(lang);
  const { width, height } = sheet.image;
  const fs = sheet.image.familysearch;
  const local = sheet.image.src === undefined ? sheet.image.tiles : undefined;
  const tiles =
    local !== undefined
      ? local.base
      : sheet.image.src === undefined && fs !== undefined
        ? familySearchTiles(fs)
        : undefined;
  const picture = pictureHtml({
    src: sheet.image.src,
    tiles,
    level: local?.level,
    width,
    height,
  });
  const titles = (s) =>
    `${labels[s.kind] ?? s.kind}${typeof s.text === "string" && s.text !== "" ? `: ${s.text}` : ""}`;
  const svg = markupSvg(
    sheet.segments.map((s) => ({
      id: s.id,
      kind: s.kind,
      polygon: s.polygon,
      title: titles(s),
    })),
    width,
    height,
  );
  const blocks = sheetBlocks(sheet);
  const body =
    blocks.length === 0
      ? `<p class="g-note">${esc(t.nothing)}</p>`
      : blocks.map((b) => blockHtml(b, t, labels)).join("");
  const meta = [
    sheet.frame === undefined
      ? ""
      : `${esc(t.frame)} ${esc(String(sheet.frame))}`,
    sheet.page === undefined || sheet.page === null
      ? ""
      : `${esc(t.page)} ${esc(String(sheet.page))}`,
    sheet.source && (sheet.source.title || sheet.source.ref)
      ? `${esc(t.source)}: ${out(sheet.source.title || sheet.source.ref, sheet.source.url)}`
      : "",
    sheet.citation && sheet.citation.ref
      ? `${esc(t.citation)}: ${out(sheet.citation.ref, sheet.citation.url)}`
      : "",
    httpOrNull(sheet.original) === null ? "" : out(t.open, sheet.original),
  ].filter((part) => part !== "");
  const failed =
    tiles === undefined || local !== undefined
      ? pictureNotes(lang)
      : `<p class="g-note g-imgfail">${esc(t.fsFailed)}</p><p class="g-note g-imgpart">${esc(labels.imgPartial)}</p>`;
  const blank =
    sheet.image.src === undefined && tiles === undefined
      ? `<p class="g-note">${esc(labels.noImage)}</p>`
      : "";
  const keys = coreKeys(lang).filter(
    ([k]) => k !== "Shift + D" || sheet.image.src !== undefined,
  );
  return `<header class="g-head">${sheet.title ? `<h1>${esc(sheet.title)}</h1>` : ""}<p>${meta.join(" · ")}</p></header>
    <div class="g-scan">
      <div class="g-vpwrap">${failed}${blank}${viewportHtml({ width, height, picture, svg, selected: sheet.focus ?? null, address, lang })}
        <div class="vp-tools"><span class="fine">${esc(labels.hint)}</span></div></div>
      ${sidePanel({ head: layerBoxes(lang), body, lang })}
      ${keysDialog(keys, lang)}
    </div>`;
}

/** A whole HTML page of the viewer for a sheet, with the style and the script in it (no other file is loaded). */
export function renderScanPage(
  sheet,
  { lang = "uk", address = true, title } = {},
) {
  const heading = title ?? sheet.title ?? scanLabels(lang).side;
  return `<!doctype html><html lang="${esc(lang)}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="referrer" content="no-referrer"><title>${esc(heading)}</title>${DOC_STYLE}${SCAN_STYLE}${PANEL_STYLE}</head><body>${scanBody(sheet, { lang, address })}${scanScript({ lang })}</body></html>`;
}

/**
 * The style a page needs around `scanBody` when it has a frame of its own (the colours come from its variables):
 * the core's and the panel's.
 */
export const SCAN_PAGE_STYLE = SCAN_STYLE + PANEL_STYLE;
