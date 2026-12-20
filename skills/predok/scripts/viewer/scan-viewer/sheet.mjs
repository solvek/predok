// The sheet of a scan: what the read-only viewer of Predok shows (page.mjs). One cited page of an archival file,
// the image its markup counts from and the segments of the markup with what is read in each. Predok makes it from
// its database (one citation), the skill of the plugin from the answer of the server, a test by hand.
//
// {
//   version: 1,
//   title?: string,                      heading of the page
//   frame?: number, page?: string,       the number of the scan in the file and the page as the source names it
//   source?: { ref?, title?, url? },     the source (a public id of Predok, its title, its card)
//   citation?: { ref?, url? },           the citation (its public id and card)
//   original?: string,                   the scan at the archive (an http(s) address to open)
//   image: { width, height,              pixels of the image the markup counts from
//            md5?: string,
//            src?: string,               an http(s) or data:image address of the image itself
//            familysearch?: string,      or the id of a FamilySearch image (3:1:…) for its deep-zoom tiles
//            tiles?: { base, level } },  or deep-zoom tiles next to the page: `base` a relative folder ("tiles/")
//                                        holding <level>/<column>_<row>.jpg (familysearch.mjs downloads them)
//   segments: [{ id, kind: "record"|"line"|"word", parent?: id,
//                polygon: [x, y, x, y, …] (fractions 0–1 of the image, at least three points),
//                text?: string,
//                people?: [{ ref, name, role?, url? }],
//                events?: [{ ref, label, url? }],
//                ties?:   [{ ref, label, url? }] }],      in reading order
//   focus?: id                           the segment to open at
// }
//
// Everything in a sheet is data: it is escaped when shown and never run. Addresses other than http(s) are dropped.

export const SHEET_VERSION = 1;

const KINDS = new Set(["record", "line", "word"]);

const isHttp = (v) => typeof v === "string" && /^https?:\/\//i.test(v);

/** A folder relative to the page: no scheme, no leading slash, no «..», ends with «/». */
export const isRelative = (v) =>
  typeof v === "string" &&
  /^[A-Za-z0-9._-][A-Za-z0-9._/-]*\/$/.test(v) &&
  !v.split("/").includes("..");

/** The problems of a sheet as short texts; empty when it can be shown. */
export function checkSheet(sheet) {
  if (sheet === null || typeof sheet !== "object" || Array.isArray(sheet))
    return ["the sheet must be an object"];
  const problems = [];
  if (sheet.version !== SHEET_VERSION)
    problems.push(`version must be ${String(SHEET_VERSION)}`);
  const image = sheet.image;
  if (image === null || typeof image !== "object")
    problems.push("image must be an object");
  else {
    if (
      !Number.isInteger(image.width) ||
      image.width < 1 ||
      !Number.isInteger(image.height) ||
      image.height < 1
    )
      problems.push("image.width and image.height must be positive integers");
    if (
      image.src !== undefined &&
      !(isHttp(image.src) || /^data:image\//i.test(String(image.src)))
    )
      problems.push("image.src must be an http(s) or data:image address");
    if (
      image.familysearch !== undefined &&
      !/^[0-9A-Za-z:._-]+$/.test(String(image.familysearch))
    )
      problems.push(
        "image.familysearch must be the id of a FamilySearch image",
      );
    if (image.tiles !== undefined) {
      const t = image.tiles;
      if (
        t === null ||
        typeof t !== "object" ||
        !isRelative(t.base) ||
        !Number.isInteger(t.level) ||
        t.level < 0
      )
        problems.push(
          "image.tiles must be { base: a relative folder, level: an integer }",
        );
    }
  }
  for (const key of ["original"])
    if (sheet[key] !== undefined && !isHttp(sheet[key]))
      problems.push(`${key} must be an http(s) address`);
  if (!Array.isArray(sheet.segments)) {
    problems.push("segments must be an array");
    return problems;
  }
  const ids = new Set();
  sheet.segments.forEach((s, i) => {
    const at = `segments[${String(i)}]`;
    if (s === null || typeof s !== "object") {
      problems.push(`${at} must be an object`);
      return;
    }
    if (typeof s.id !== "string" && typeof s.id !== "number")
      problems.push(`${at}.id must be a string or a number`);
    else if (ids.has(String(s.id))) problems.push(`${at}.id repeats`);
    else ids.add(String(s.id));
    if (!KINDS.has(s.kind))
      problems.push(`${at}.kind must be record, line or word`);
    const p = s.polygon;
    if (
      !Array.isArray(p) ||
      p.length < 6 ||
      p.length % 2 !== 0 ||
      !p.every((v) => typeof v === "number" && v >= 0 && v <= 1)
    )
      problems.push(
        `${at}.polygon must be [x, y, …] of at least three points in 0–1`,
      );
    if (s.text !== undefined && typeof s.text !== "string")
      problems.push(`${at}.text must be a text`);
    for (const list of ["people", "events", "ties"])
      if (s[list] !== undefined && !Array.isArray(s[list]))
        problems.push(`${at}.${list} must be an array`);
  });
  sheet.segments.forEach((s, i) => {
    if (
      s &&
      s.parent !== undefined &&
      s.parent !== null &&
      !ids.has(String(s.parent))
    )
      problems.push(`segments[${String(i)}].parent names no segment`);
  });
  if (
    sheet.focus !== undefined &&
    sheet.focus !== null &&
    !ids.has(String(sheet.focus))
  )
    problems.push("focus names no segment");
  return problems.slice(0, 20);
}

/**
 * The blocks of the panel, in reading order: a record with its lines, a line without a record alone. A word is no
 * block of its own: its people, events and ties go to its line (or record), and the word is marked in that text.
 * Each block is `{ segment, words, people, events, ties, children }`.
 */
export function sheetBlocks(sheet) {
  const byId = new Map(sheet.segments.map((s) => [String(s.id), s]));
  const blockOf = new Map();
  const blocks = [];
  const make = (segment) => {
    const block = {
      segment,
      words: [],
      people: [...(segment.people ?? [])],
      events: [...(segment.events ?? [])],
      ties: [...(segment.ties ?? [])],
      children: [],
    };
    blockOf.set(String(segment.id), block);
    return block;
  };
  for (const s of sheet.segments) {
    if (s.kind === "record") blocks.push(make(s));
    else if (s.kind === "line") {
      const parent =
        s.parent === undefined || s.parent === null
          ? undefined
          : blockOf.get(String(s.parent));
      const block = make(s);
      if (parent && parent.segment.kind === "record")
        parent.children.push(block);
      else blocks.push(block);
    }
  }
  for (const s of sheet.segments) {
    if (s.kind !== "word") continue;
    let up =
      s.parent === undefined || s.parent === null
        ? undefined
        : byId.get(String(s.parent));
    while (up && up.kind === "word")
      up = up.parent === undefined ? undefined : byId.get(String(up.parent));
    const block = up ? blockOf.get(String(up.id)) : undefined;
    if (!block) continue;
    block.words.push(s);
    block.people.push(...(s.people ?? []));
    block.events.push(...(s.events ?? []));
    block.ties.push(...(s.ties ?? []));
  }
  return blocks;
}
