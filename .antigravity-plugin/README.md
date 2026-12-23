# Predok for Antigravity

Trace ancestors in Ukraine with [Predok](https://predok.ai), a database of genealogical records in which every
person, event and place rests on a source: a metric book, a confession list, a revision list, a census or another
archival file, with its call number and, where there is one, a link to the scan.

## What is inside

- **MCP server `predok`** (`https://api.predok.ai/mcp`, hosted): search people, surnames, places and archival files,
  see relatives, family trees and citations, and propose a correction from a published source.
- **Skill `predok`**: the research method and a manual on Ukrainian sources, archives and regions.
- **Skill `auto-rodovid`**: extends a whole tree of ancestors step by step in a local folder.

The plugin has no hooks, rules or background processes. Some scripts of the skills (charts, scan fragments) need
Node.js 20 or newer; searching works without it.

## Setup

1. Install: `agy plugin install https://github.com/solvek/predok`.
2. Sign in to Predok with a Google account. In the CLI: `/mcp` → `predok-plugin_predok` → **Authenticate**.
   In the app the browser opens when the plugin first calls the server.

Searching and reading are counted in units, with a free monthly limit: <https://predok.ai/en/w/units>.

## Try it

- My great-grandfather was born about 1890 in a village in Volhynia. Where do I start?
- Which archival files does Predok have for the village of Olesk?
- Find people with the surname Kovalenko in Predok records.

## Help

Support: <support@predok.ai>. Privacy: <https://predok.ai/privacy>. Terms: <https://predok.ai/terms>.
Source code and instructions for other assistants: <https://github.com/solvek/predok>.
