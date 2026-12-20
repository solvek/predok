#!/usr/bin/env node
// The viewer of one cited scan with its markup, made on this computer (the skill of the Predok plugin, an agent with
// a shell): the sheet comes from Predok (`<origin>/e/<citation>/scan.json`), the picture from the archive. A
// FamilySearch scan is downloaded through the user's own signed-in Chrome (familysearch.mjs), so the page shows the
// real scan under the markup, which the site cannot do. Plain ESM, no dependencies; Node 22 or newer for Chrome.
//
//   node local.mjs <C…> [--out <folder>] [--lang uk|en|pl] [--origin https://predok.ai]
//                       [--chrome http://127.0.0.1:9222] [--level <n>] [--no-download]
//
// Writes <folder>/index.html (default: scan-<citation>) and, for FamilySearch, <folder>/tiles/<level>/*.jpg, then
// prints one line of JSON: { page, picture: "familysearch" | "archive" | "none", note? }. When Chrome cannot be
// reached or nobody is signed in to FamilySearch, the page still shows the markup on a blank sheet and `note` says
// why. An image the archive gives by an open address is not downloaded: the page loads it from there.
import { mkdir, writeFile } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { downloadTiles } from "./familysearch.mjs";
import { renderScanPage } from "./page.mjs";
import { checkSheet } from "./sheet.mjs";

const USAGE = `usage: node local.mjs <C…> [--out <folder>] [--lang uk|en|pl] [--origin https://predok.ai]
                    [--chrome http://127.0.0.1:9222] [--level <n>] [--no-download]`;

/** The options of the command line; throws with the usage on a mistake. */
export function parseArgs(argv) {
  const options = {
    citation: undefined,
    out: undefined,
    lang: "uk",
    origin: "https://predok.ai",
    chrome: "http://127.0.0.1:9222",
    level: undefined,
    download: true,
  };
  const valueOf = (i) => {
    const value = argv[i + 1];
    if (value === undefined || value.startsWith("--"))
      throw new Error(`${argv[i]} needs a value\n${USAGE}`);
    return value;
  };
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === "--out") options.out = valueOf(i++);
    else if (arg === "--lang") options.lang = valueOf(i++);
    else if (arg === "--origin") options.origin = valueOf(i++);
    else if (arg === "--chrome") options.chrome = valueOf(i++);
    else if (arg === "--level") options.level = Number(valueOf(i++));
    else if (arg === "--no-download") options.download = false;
    else if (arg.startsWith("--"))
      throw new Error(`unknown option ${arg}\n${USAGE}`);
    else if (options.citation === undefined) options.citation = arg;
    else throw new Error(`one citation at a time\n${USAGE}`);
  }
  if (!/^C[0-9]+$/i.test(options.citation ?? ""))
    throw new Error(
      `the first argument is the public id of a citation (C…)\n${USAGE}`,
    );
  options.citation = options.citation.toUpperCase();
  if (!["uk", "en", "pl"].includes(options.lang))
    throw new Error(`--lang is uk, en or pl\n${USAGE}`);
  if (!/^https:\/\/[A-Za-z0-9.-]+(:\d+)?$/.test(options.origin))
    throw new Error(
      `--origin is an https address of a Predok site, without a path\n${USAGE}`,
    );
  if (options.level !== undefined && !Number.isInteger(options.level))
    throw new Error(`--level is an integer\n${USAGE}`);
  options.out ??= `scan-${options.citation.toLowerCase()}`;
  return options;
}

/**
 * Makes the page: reads the sheet, downloads a FamilySearch scan when it can, writes the files. `deps` carries
 * `fetch`, `write(path, bytes)`, `mkdir(path)` and what `downloadTiles` takes (`WebSocket`, `sleep`).
 */
export async function makeLocalViewer(options, deps) {
  // The labels of events and ties come in the language of the address; Ukrainian has no prefix.
  const prefix = options.lang === "uk" ? "" : `/${options.lang}`;
  const address = `${options.origin}${prefix}/e/${options.citation.toLowerCase()}/scan.json`;
  const answer = await deps.fetch(address, {
    headers: { accept: "application/json" },
  });
  if (answer.status === 404)
    throw new Error(`${options.citation} has no scan with markup in Predok`);
  if (!answer.ok) throw new Error(`${address}: HTTP ${String(answer.status)}`);
  const sheet = await answer.json();
  const problems = checkSheet(sheet);
  if (problems.length > 0)
    throw new Error(`the sheet does not fit: ${problems.join("; ")}`);
  const out = resolve(options.out);
  await deps.mkdir(out);
  let picture = sheet.image.src !== undefined ? "archive" : "none";
  let note;
  if (sheet.image.src === undefined && sheet.image.familysearch !== undefined) {
    if (!options.download)
      note = "FamilySearch scan not downloaded (--no-download)";
    else
      try {
        const got = await downloadTiles(
          {
            apid: sheet.image.familysearch,
            width: sheet.image.width,
            height: sheet.image.height,
            level: options.level,
            page: sheet.original,
            dir: join(out, "tiles"),
            endpoint: options.chrome,
          },
          deps,
        );
        sheet.image = {
          ...sheet.image,
          tiles: { base: "tiles/", level: got.level },
        };
        picture = "familysearch";
        if (got.missing.length > 0)
          note = `${String(got.missing.length)} of ${String(got.saved + got.missing.length)} tiles did not come`;
      } catch (error) {
        note = error instanceof Error ? error.message : String(error);
      }
  }
  const page = join(out, "index.html");
  await deps.write(page, renderScanPage(sheet, { lang: options.lang }));
  return { page, picture, ...(note === undefined ? {} : { note }) };
}

async function main() {
  let options;
  try {
    options = parseArgs(process.argv.slice(2));
  } catch (error) {
    console.error(error instanceof Error ? error.message : String(error));
    process.exit(2);
  }
  try {
    const result = await makeLocalViewer(options, {
      fetch: globalThis.fetch,
      mkdir: (path) => mkdir(path, { recursive: true }),
      write: async (path, bytes) => {
        await mkdir(dirname(path), { recursive: true });
        await writeFile(path, bytes);
      },
    });
    console.log(JSON.stringify(result));
  } catch (error) {
    console.error(error instanceof Error ? error.message : String(error));
    process.exit(1);
  }
}

if (
  process.argv[1] &&
  resolve(process.argv[1]) === fileURLToPath(import.meta.url)
)
  await main();
