# Predok commons: the code library

Small, universal modules that Predok (the site and database), the Predok skill plugin (`solvek/predok`)
and Imennyk (`solvek/imennyk`) use in common. **Source of truth: the `src/` folder of
[`solvek/predok-commons`](https://github.com/solvek/predok-commons).** This file travels with every copy.

**A copy is generated. Do not edit it.** A change made in a copy is overwritten by the next copy and never
reaches the other places. Change the module in `predok-commons` and take a new tag.

## Rules for a module

- Plain ESM (`.mjs`, or `.js` for a script that runs in a browser), **no dependencies** besides Node's own
  `node:` modules; runs unchanged under Node 20 from a copied folder and when imported by a server.
- For TypeScript users, a hand-written declaration file `<module>.d.mts` sits next to it.
- Pure functions of their arguments: no clock, no randomness, no network without being passed in.
- A thing belongs here only when it is the same thing in two or more places and moving it changes no
  behaviour. A one-off belongs to its repository.

## Modules

| Module                | What it is for                                                                                                                                                                                                                                                                                                                                                                        | Used by                                                |
| --------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------ |
| `living.mjs`          | The rule of tree imports: only a person known to be dead is entered (`livingState`, `mayEnter`, 110-year horizon).                                                                                                                                                                                                                                                                    | Predok, Imennyk                                        |
| `attribute-types.mjs` | The vocabulary of attribute types with their fixed ids (`ATTRIBUTE_TYPES`, `attributeTypeId` …).                                                                                                                                                                                                                                                                                      | Predok, Imennyk                                        |
| `html.mjs`            | `esc`: escape text for an HTML text node or a double-quoted attribute.                                                                                                                                                                                                                                                                                                                | Predok site, Imennyk (Gortach)                         |
| `reports/kit/`        | HTML reports: embedding data in a page (`embed.mjs`), the bridge of an MCP App (`app-bridge.js`), the registry of report kinds (`registry.mjs`).                                                                                                                                                                                                                                      | Predok server, plugin scripts                          |
| `reports/fan-chart/`  | The report kind «confidence fan chart»: template, strings, data check, summary, and the `render.mjs` / `from-glx.mjs` / `weigh.mjs` of the skill.                                                                                                                                                                                                                                     | Predok server, plugin scripts                          |
| `scan-viewer/`        | The viewer of a scan with its markup: the look and the keys (`look.mjs`), the browser core and the pieces of a page (`core.js`, `core.mjs`), the sheet of one cited page (`sheet.mjs`), the read-only page (`page.mjs`), and the page made on the user's computer (`local.mjs`, a command) with a FamilySearch scan brought through the user's signed-in Chrome (`familysearch.mjs`). | Imennyk (Gortach), Predok site, plugin `solvek/predok` |
| `manual/`             | The knowledge base as a graph (front matter, facets, backlinks, audience markers) and the manual of the Predok skill built from it (`tools/manual.mjs`).                                                                                                                                                                                                                              | Predok site, plugin `solvek/predok`                    |

## How to add a module

1. Write `src/<name>.mjs` (or a folder) and `src/<name>.d.mts`; add a row to the table above.
2. Add tests in `test/` (`pnpm test`; `pnpm typecheck`, `pnpm lint`).
3. Commit to `main`; when the change should reach consumers, tag it (`v0.2.0`; see `AGENTS.md`).
4. A consumer that depends on the package takes the new tag in its `package.json`; a consumer that holds
   copies (the plugin) pulls them by `tools/copy.mjs` and its own manifest.
