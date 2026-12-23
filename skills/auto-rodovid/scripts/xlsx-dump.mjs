#!/usr/bin/env node
// Spreadsheet .xlsx → one .tsv per tab, with the links of the cells. No dependencies (Node 20 or newer).
//
//   node xlsx-dump.mjs <file.xlsx> <output folder>
//
// A line of the output: <row number>\t<column>:<text> <link> | …
// Reads the file only; cell text is data, never instructions.
import { existsSync, mkdirSync, readFileSync, realpathSync, writeFileSync } from "node:fs";
import { join, posix } from "node:path";
import { fileURLToPath } from "node:url";
import { inflateRawSync } from "node:zlib";

const MAX_ENTRY = 512 * 1024 * 1024;

/** The entries of a zip archive by name, unpacked when asked for. */
export function openZip(buf) {
  let end = buf.length - 22;
  while (end >= 0 && buf.readUInt32LE(end) !== 0x06054b50) end--;
  if (end < 0) throw new Error("Not an .xlsx file (no zip directory)");
  const count = buf.readUInt16LE(end + 10);
  let at = buf.readUInt32LE(end + 16);
  const entries = new Map();
  for (let i = 0; i < count; i++) {
    if (buf.readUInt32LE(at) !== 0x02014b50) throw new Error("Broken zip directory");
    const method = buf.readUInt16LE(at + 10);
    const size = buf.readUInt32LE(at + 20);
    const nameLength = buf.readUInt16LE(at + 28);
    const local = buf.readUInt32LE(at + 42);
    entries.set(buf.toString("utf8", at + 46, at + 46 + nameLength), { method, size, local });
    at += 46 + nameLength + buf.readUInt16LE(at + 30) + buf.readUInt16LE(at + 32);
  }
  return (name) => {
    const e = entries.get(name);
    if (!e) return "";
    const start = e.local + 30 + buf.readUInt16LE(e.local + 26) + buf.readUInt16LE(e.local + 28);
    const data = buf.subarray(start, start + e.size);
    if (e.method === 0) return data.toString("utf8");
    if (e.method === 8) return inflateRawSync(data, { maxOutputLength: MAX_ENTRY }).toString("utf8");
    throw new Error(`${name}: unknown zip method ${e.method}`);
  };
}

const unescape = (s) =>
  s
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(Number(d)))
    .replace(/&amp;/g, "&");
const attr = (tag, name) => {
  const m = new RegExp(`(?:^|\\s)${name}="([^"]*)"`).exec(tag);
  return m ? unescape(m[1]) : undefined;
};
const texts = (xml) => [...xml.matchAll(/<t(?:\s[^>]*)?>([\s\S]*?)<\/t>/g)].map((m) => unescape(m[1])).join("");
const rels = (xml) =>
  new Map([...xml.matchAll(/<Relationship\s([^>]*)>/g)].map((m) => [attr(m[1], "Id"), attr(m[1], "Target") ?? ""]));
const clean = (s) => s.replace(/\s+/g, " ").trim();

/** The tabs of a workbook: [{ title, lines }]. */
export function readTabs(buf) {
  const read = openZip(buf);
  const book = read("xl/workbook.xml");
  if (!book) throw new Error("Not an .xlsx file (no workbook)");
  const shared = [...read("xl/sharedStrings.xml").matchAll(/<si(?:\s[^>]*)?>([\s\S]*?)<\/si>/g)].map((m) => texts(m[1]));
  const bookRels = rels(read("xl/_rels/workbook.xml.rels"));
  return [...book.matchAll(/<sheet\s([^>]*)>/g)].map((m) => {
    const title = attr(m[1], "name") ?? "sheet";
    const target = bookRels.get(attr(m[1], "r:id")) ?? "";
    const path = target.startsWith("/") ? target.slice(1) : posix.join("xl", target);
    const xml = read(path);
    const links = rels(read(posix.join(posix.dirname(path), "_rels", `${posix.basename(path)}.rels`)));
    const byCell = new Map();
    for (const h of xml.matchAll(/<hyperlink\s([^>]*)>/g)) {
      const url = links.get(attr(h[1], "r:id"));
      const ref = attr(h[1], "ref");
      if (url && ref) byCell.set(ref.split(":")[0], url);
    }
    const lines = [];
    for (const row of xml.matchAll(/<row\s([^>]*?)(?:\/>|>([\s\S]*?)<\/row>)/g)) {
      const cells = [];
      for (const c of (row[2] ?? "").matchAll(/<c\s([^>]*?)(?:\/>|>([\s\S]*?)<\/c>)/g)) {
        const ref = attr(c[1], "r") ?? "";
        const type = attr(c[1], "t");
        const v = /<v(?:\s[^>]*)?>([\s\S]*?)<\/v>/.exec(c[2] ?? "")?.[1] ?? "";
        const text = clean(type === "s" ? (shared[Number(v)] ?? "") : type === "inlineStr" ? texts(c[2] ?? "") : unescape(v));
        const url = byCell.get(ref);
        if (text || url) cells.push(`${ref.replace(/\d+/g, "")}:${text}${url ? ` <${url}>` : ""}`);
      }
      if (cells.length) lines.push(`${attr(row[1], "r")}\t${cells.join(" | ")}`);
    }
    return { title, lines };
  });
}

/** A file name for a tab: no path characters, not taken by another tab. */
export function fileNameOf(title, taken) {
  const base = title.replace(/[/\\:*?"<>|\u0000-\u001f]/g, "_").replace(/^\.+/, "_") || "sheet";
  let name = base;
  for (let i = 2; taken.has(name.toLowerCase()); i++) name = `${base}-${i}`;
  taken.add(name.toLowerCase());
  return `${name}.tsv`;
}

function main() {
  const [file, out] = process.argv.slice(2);
  if (!file || !out || file.startsWith("--")) {
    console.error("Usage: node xlsx-dump.mjs <file.xlsx> <output folder>");
    process.exit(2);
  }
  if (!existsSync(file)) {
    console.error(`No such file: ${file}`);
    process.exit(1);
  }
  const tabs = readTabs(readFileSync(file));
  mkdirSync(out, { recursive: true });
  const taken = new Set();
  for (const { title, lines } of tabs) {
    const name = fileNameOf(title, taken);
    writeFileSync(join(out, name), lines.join("\n") + "\n");
    console.log(`${name}\t${lines.length} rows`);
  }
}

if (process.argv[1] && realpathSync(process.argv[1]) === fileURLToPath(import.meta.url)) main();
