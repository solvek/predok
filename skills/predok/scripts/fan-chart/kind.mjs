// The report kind "fan-chart": the data format, its check, the text summary and the page. See render.mjs for the format.
// No dependencies; the registry (kit/registry.mjs) lists it.
import { renderPage } from "./page.mjs";

const MAX_ROWS = 2048;
const MAX_FORKS = 100;
const MAX_CITATIONS = 4000;
const MAX_SECTOR = 2 ** 11;
const KEY = /^[A-Za-z0-9_.:-]{1,80}$/;
const STATES = ["disputed", "ambiguous"];

const str = (v, max = 4000) => typeof v === "string" && v.length <= max;
const int = (v, lo, hi) => Number.isInteger(v) && v >= lo && v <= hi;
const plain = (v) => typeof v === "object" && v !== null && !Array.isArray(v);

function checkRow(row, where, errors) {
  if (!plain(row)) return errors.push(`${where} is not an object`);
  if (!int(row.n, 1, MAX_SECTOR))
    errors.push(`${where}.n must be an integer from 1 to ${MAX_SECTOR}`);
  if (!str(row.name, 200) || row.name === "")
    errors.push(`${where}.name must be a short text`);
  for (const f of ["id", "b", "d", "t", "alt"])
    if (row[f] !== undefined && !str(row[f]))
      errors.push(`${where}.${f} must be a text`);
  if (row.id !== undefined && !KEY.test(String(row.id)))
    errors.push(`${where}.id has characters outside A-Z a-z 0-9 _ . : -`);
  if (row.l !== undefined && !int(row.l, 0, 3))
    errors.push(`${where}.l must be 0, 1, 2 or 3`);
  if (row.s !== undefined && !STATES.includes(row.s))
    errors.push(`${where}.s must be "disputed" or "ambiguous"`);
  if (row.skip !== undefined && !int(row.skip, 1, MAX_SECTOR))
    errors.push(`${where}.skip must be a sector number`);
  if (row.fk !== undefined && row.fk !== 0 && row.fk !== 1)
    errors.push(`${where}.fk must be 1`);
}

/** The problems of the data, as texts; an empty list means the page can be made. */
export function validate(data) {
  const errors = [];
  if (!plain(data)) return ["data must be an object with rows"];
  if (!Array.isArray(data.rows) || data.rows.length === 0)
    return ["data.rows must be a non-empty array"];
  if (data.rows.length > MAX_ROWS)
    return [`data.rows has more than ${MAX_ROWS} rows`];
  data.rows.forEach((r, i) => checkRow(r, `rows[${i}]`, errors));
  if (!data.rows.some((r) => plain(r) && r.n === 1))
    errors.push("data.rows must hold the root, sector n = 1");
  const forks = data.forks ?? [];
  if (!Array.isArray(forks) || forks.length > MAX_FORKS)
    errors.push(`data.forks must be an array of at most ${MAX_FORKS}`);
  else
    forks.forEach((f, i) => {
      const w = `forks[${i}]`;
      if (!plain(f)) return errors.push(`${w} is not an object`);
      if (!int(f.n, 1, MAX_SECTOR))
        errors.push(`${w}.n must be a sector number`);
      if (!str(f.who, 200)) errors.push(`${w}.who must be a text`);
      if (
        !Array.isArray(f.labels) ||
        f.labels.length < 2 ||
        !f.labels.every((l) => str(l, 200))
      )
        errors.push(`${w}.labels must be an array of at least two texts`);
      if (!Array.isArray(f.alts) || !f.alts.every(Array.isArray))
        errors.push(`${w}.alts must be an array of arrays of rows`);
      else
        f.alts.forEach((alt, k) =>
          alt.forEach((r, m) => checkRow(r, `${w}.alts[${k}][${m}]`, errors)),
        );
      if (f.probs !== undefined && !Array.isArray(f.probs))
        errors.push(`${w}.probs must be an array`);
      if (f.own !== undefined && !Array.isArray(f.own))
        errors.push(`${w}.own must be an array`);
    });
  const cit = data.cit ?? {};
  const src = data.src ?? {};
  if (!plain(cit) || Object.keys(cit).length > MAX_CITATIONS)
    errors.push(
      `data.cit must be an object of at most ${MAX_CITATIONS} citations`,
    );
  else
    for (const [cid, c] of Object.entries(cit)) {
      const w = `cit[${JSON.stringify(cid)}]`;
      if (!KEY.test(cid))
        errors.push(`${w}: the key has characters outside A-Z a-z 0-9 _ . : -`);
      if (!plain(c) || !str(c.src, 500) || !str(c.note ?? "", 8000)) {
        errors.push(`${w} needs src and note texts`);
        continue;
      }
      if (!Array.isArray(c.links))
        errors.push(`${w}.links must be an array of [label, url, scan]`);
      else
        for (const l of c.links) {
          const ok =
            Array.isArray(l) &&
            str(l[0], 200) &&
            str(l[1], 2000) &&
            (l[1] === "" || /^https?:\/\//i.test(l[1]));
          if (!ok)
            errors.push(
              `${w}.links: every link is [label, "http(s)://…" or "", 1 | 0]`,
            );
        }
    }
  if (!plain(src)) errors.push("data.src must be an object");
  else
    for (const [id, list] of Object.entries(src)) {
      if (
        !KEY.test(id) ||
        !Array.isArray(list) ||
        !list.every(
          (w) =>
            plain(w) &&
            KEY.test(String(w.cid)) &&
            Array.isArray(w.own) &&
            Array.isArray(w.kid),
        )
      )
        errors.push(
          `src[${JSON.stringify(id)}] must be a list of { cid, own: [], kid: [] }`,
        );
    }
  return errors.slice(0, 20);
}

const TEXT = {
  uk: {
    title: "Достовірність родоводу",
    line: (root, up, levels, flags, forks, cits) =>
      `${root}: ${up} предків у діаграмі. Зв'язки: ${levels}.${flags}${forks}${cits}`,
    levels: {
      3: "підтверджено",
      2: "ймовірно",
      1: "припущення",
      0: "без твердження",
    },
    flags: (d, a) => ` Суперечностей: ${d}, неоднозначностей: ${a}.`,
    forks: (n) => ` Розвилок (кілька версій особи): ${n}.`,
    cits: (n) => ` Джерел у панелі: ${n}.`,
  },
  en: {
    title: "Confidence fan chart",
    line: (root, up, levels, flags, forks, cits) =>
      `${root}: ${up} ancestors in the chart. Links: ${levels}.${flags}${forks}${cits}`,
    levels: {
      3: "confirmed",
      2: "probable",
      1: "conjecture",
      0: "no assertion",
    },
    flags: (d, a) => ` Disputed: ${d}, ambiguous: ${a}.`,
    forks: (n) => ` Forks (several versions of a person): ${n}.`,
    cits: (n) => ` Sources in the panel: ${n}.`,
  },
  pl: {
    title: "Wachlarzowy wykres wiarygodności",
    line: (root, up, levels, flags, forks, cits) =>
      `${root}: przodków na wykresie: ${up}. Związki: ${levels}.${flags}${forks}${cits}`,
    levels: {
      3: "potwierdzone",
      2: "prawdopodobne",
      1: "przypuszczenie",
      0: "bez twierdzenia",
    },
    flags: (d, a) => ` Sprzeczności: ${d}, niejednoznaczności: ${a}.`,
    forks: (n) => ` Rozwidleń (kilka wersji osoby): ${n}.`,
    cits: (n) => ` Źródeł w panelu: ${n}.`,
  },
};

/** A short text for a client that cannot show the page: who is at the centre and how sure the links are. */
export function summary(data, lang = "uk") {
  const t = TEXT[lang] ?? TEXT.uk;
  const rows = data.rows;
  const root = rows.find((r) => r.n === 1);
  const up = rows.filter((r) => r.n !== 1).length;
  const count = { 3: 0, 2: 0, 1: 0, 0: 0 };
  for (const r of rows) if (r.n !== 1) count[r.l ?? 0] += 1;
  const levels =
    [3, 2, 1, 0]
      .filter((k) => count[k] > 0)
      .map((k) => `${count[k]} ${t.levels[k]}`)
      .join(", ") || "—";
  const d = rows.filter((r) => r.s === "disputed").length;
  const a = rows.filter((r) => r.s === "ambiguous").length;
  const forks = (data.forks ?? []).length;
  const cits = Object.keys(data.cit ?? {}).length;
  return t.line(
    root.name,
    up,
    levels,
    d + a > 0 ? t.flags(d, a) : "",
    forks > 0 ? t.forks(forks) : "",
    cits > 0 ? t.cits(cits) : "",
  );
}

/** The page: `mode: "app"` is the page of the MCP App (no data, waits for the host), else a file with the data baked in. */
function render(data, options = {}) {
  return renderPage(data, options);
}

export const fanChartKind = {
  id: "fan-chart",
  titles: { uk: TEXT.uk.title, en: TEXT.en.title, pl: TEXT.pl.title },
  /** JSON Schema of `data`, as the tool shows it to a client; `validate` is the full check. */
  dataSchema: {
    type: "object",
    description:
      "Chart data: the ancestors of one root person, each placed in a sector of the fan, with the confidence of every parent link. " +
      "Build it from what the research found (Predok answers, the user's own facts): a person with no record still gets a row, with l = 0 or 1.",
    properties: {
      rows: {
        type: "array",
        description:
          "One row per person: { n, name, id?, b?, d?, l?, s?, t?, alt?, skip?, fk? }. " +
          "n is the sector by Sosa–Stradonitz, counted from the root: 1 the root, 2n the father of n, 2n+1 the mother of n. " +
          "name is a short name; b and d are birth and death dates such as 1836-04-02, ABT 1836, BET 1867 AND 1868. " +
          "id is the person's id (a Predok id such as I123 works), the key into src. " +
          "l is the confidence of the link to the child (sector n/2 rounded down): 3 confirmed by a document, 2 probable, 1 conjecture, 0 no assertion; the root has none. " +
          "s marks the link disputed or ambiguous. t is a short note on what the link rests on; alt a line about other candidates. " +
          "skip: in a common ancestor, the sector of the ambiguous link it goes around; fk: 1 when s is doubt about who the person is (a fork on her).",
        items: {
          type: "object",
          properties: {
            n: { type: "integer", minimum: 1 },
            name: { type: "string" },
            id: { type: "string" },
            b: { type: "string" },
            d: { type: "string" },
            l: { type: "integer", minimum: 0, maximum: 3 },
            s: { type: "string", enum: ["disputed", "ambiguous"] },
            t: { type: "string" },
            alt: { type: "string" },
          },
          required: ["n", "name"],
        },
      },
      forks: {
        type: "array",
        description:
          "Optional. Doubt about who a person is, when several candidates fit and no document decides: " +
          "{ n, who, labels, probs?, own?, alts }. n is the sector of the person in doubt; labels[0] names the main version, labels[i] the i-th alternative; " +
          "probs[i] is { p, lo, hi } or null (never a probability without its range); own[i] is { b?, d? }, the candidate's own dates; " +
          "alts[i] is the list of rows that replace everything above the person for the i-th alternative.",
        items: { type: "object" },
      },
      src: {
        type: "object",
        description:
          "Optional, with cit: the citations of each person, by row id: { [id]: [{ cid, own, kid }] }. " +
          "own lists her own records it holds (labels such as birth 1822, parentage, name); kid the names of children whose records name her as a parent.",
      },
      cit: {
        type: "object",
        description:
          "Optional, with src: the citations by cid: { src, loc?, links, note, d? }. src is the source title, loc the locator, " +
          "links a list of [label, url, 1 | 0] (1 marks a scan; url is http(s), or empty for a scan not online), note the text, d the record date for sorting. " +
          "Without src and cit the page has no Sources panel.",
      },
    },
    required: ["rows"],
  },
  validate,
  summary,
  render,
};
