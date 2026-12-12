---
title: "GLX: a family archive in files"
description: "GENEALOGIX (GLX) — an open format and the glx program for keeping a family tree, sources, evidence and a research log in files: what it does, how to install it, how to mark confidence, how to make a web page with the tree."
lang: en
url: https://predok.ai/en/w/tools/glx
updated: 2026-12-11
see: [../principles/research-log.md, ../principles/proof-standard/confidence-chart.md]
---

# GLX: a family archive in files

[GENEALOGIX (GLX)](https://genealogix.io/) is an open format for a family archive and the command-line program `glx`. The research is kept not in the database of someone else's site but in ordinary text files (YAML) on your computer: one person, event, source or piece of evidence — one file. Such files are easy to read for both a person and an AI agent, and [git](git.md) keeps the history of each change.

GLX is an optional tool. It is useful when the research is large, lasts several weeks and is led by an agent: everything established and checked remains between conversations. Licence — Apache 2.0. The program is still in beta: the format and commands may change.

## What it does

- **People, events, places, sources, citations** that refer to one another.
- **Scans, photos, recordings of conversations** (media): the files themselves lie in the archive, in the folder `media/files/`, and citations and assertions refer to them ([description](https://genealogix.io/specification/4-entity-types/media)).
- **Statements with evidence** (assertions): each fact is linked to a source and has a confidence level and a status.
- **A research log** (research logs): what, where and when was searched, with the result, empty ones included; hypotheses with evidence "for" and "against".
- **Analysis**: an integrity check (`glx validate`), search and queries (`glx search`, `glx query`), ancestors and descendants, a timeline, possible duplicates, source coverage, a summary of evidence for a question according to the proof standard (`glx proof`).
- **A web page**: `glx serve` opens a viewer in the browser (tree, person cards, sources); `glx publish` creates a static site with the tree, timelines, a map of places and search — it can be shown to the family.
- **GEDCOM**: import and export (`glx import`, `glx export`) — for exchange with other programs and sites.
- **An MCP server** `glx mcp serve`: an AI assistant reads the archive but does not change it.

Full reference — [commands](https://genealogix.io/cli.html), [quick start](https://genealogix.io/quickstart.html), [working with git](https://genealogix.io/guides/git-workflow.html), [MCP](https://genealogix.io/docs/mcp.html).

## How to install

1. Download the ready program for your system from the [GLX release 0.0.0-beta.12](https://github.com/genealogix/glx/releases/tag/v0.0.0-beta.12) (Windows, macOS, Linux) and put it where the system finds programs; or, if you have Go, `go install github.com/genealogix/glx/glx@v0.0.0-beta.12` (the exact version this page describes).
2. Check: `glx --version`.
3. Create an archive: `glx init rodovid` — the program creates folders for all kinds of records and a git repository.
4. Add records with the commands `glx add person`, `glx add event`, `glx add source`, `glx add citation`, `glx add assertion` — or ask the agent.
5. Before saving, check: `glx validate`.

In version 0.0.0-beta.12 no command creates a research log: `glx add` has only person, place, event, relationship, repository, source, citation, assertion. The log is written in the file `research_logs/<name>.glx` (the data in the example are invented):

```yaml
research_logs:
  research-log-parents-ivan-koval:
    title: Parents of Ivan Koval (born 1885, village N)
    objective: Establish the parents of Ivan Koval
    status: in_progress
    searches:
      - collection: Metric books of parish N, births 1883–1887
        query: Koval Ivan
        result: not_found
        date: '2026-11-26'
        notes: The scans of all five years were examined.
    notes:
      - 'Hypothesis: the father is Petro Koval. For: … Against: … Next: …'
    conclusions: None yet.
```

The field `leads` (hypotheses), described in the GLX documentation, is rejected by the beta.12 schema; write hypotheses into the `notes` of the log. The version of the program is `glx --version`; after an update check `glx add --help`.

## Confidence levels in GLX

The levels of this manual ([evaluating evidence](../principles/evidence.md#confidence-levels)) are written in the fields of a statement:

| Manual | GLX |
| --- | --- |
| confirmed | `confidence: high` |
| probable | `confidence: medium` |
| conjecture | `confidence: low` |
| conflict | `status: disputed` |
| ambiguity | `status: ambiguous` |
| disproven | `status: disproven` |

The kind of source and information go into the properties of a source: `source_nature` (`original`, `derivative`, `authored`) and `information_type` (`primary`, `secondary`, `indeterminate`).

The results of searches in the log ([research log](../principles/research-log.md)):

| Manual | GLX `result` |
| --- | --- |
| found | `found` |
| not found | `not_found` |
| partial | `partial` |
| unavailable | `unavailable` |
| not examined | `not_searched` |
| an archive visit is needed | `requires_visit` |
| inconclusive | `inconclusive` |

## Privacy

The archive contains information about living people. Keep it on your computer or in a **private** repository; do not publish a site (`glx publish`) with living people without their consent.

## Confidence fan chart

The data for the [confidence fan chart](../principles/proof-standard/confidence-chart.md) can be collected from a GLX archive. The script `from-glx.mjs` of the [plugin for agents](https://github.com/solvek/predok/tree/main/skills/predok/scripts/fan-chart) reads the `persons`, `relationships`, `assertions` and `events` folders and outputs the data from which `render.mjs` makes the page (it needs Node and the `yaml` package: `npm install yaml` in the research folder):

```
node from-glx.mjs tree --root person-x --out fan.json
node render.mjs fan.json reports/confidence-x.html
```

Name the report after the main person, as `render.mjs` does without a second argument (`confidence-x.html` for `person-x`): then reports for different people do not overwrite each other.

It relies on conventions that the GLX specification does not have; keep to them when you record the tree:

| What | How to record it |
| --- | --- |
| A "child — parents" link | A `biological_parent_child` relationship; the level and the state come from the assertions on its `type` property (table above) |
| An assertion about one parent only | The word `father` or `mother` in the assertion `id`; any other assertion applies to both parents; the strongest of several is taken |
| An alternative candidate | A separate relationship whose `id` ends in `-alt`, with its own assertion and level; if only one parent is named, the other comes from the main version |
| Life years | `birth` and `death` events with a date where the person is the `principal` |
| Another date of a candidate | An assertion whose `id` ends with `-alt` about the `date` property of the `birth` or `death` event of the person with a fork (a candidate of 1888 against one of 1889); it applies while the first alternative of that person is chosen |
| Probability of a version | A file `hypotheses/<name>.yaml` (the format is in the header of `weigh.mjs`): two hypotheses, priors, arguments with ratios and bounds; each hypothesis is tied to the assertion on its link |

## For agents

- Offer GLX when the research already has several people and sources or will last more than one session; explain briefly: "everything found will be kept in files on your computer, with sources and a research log". Install only with permission.
- Write into GLX only what has a source. Each statement — with a reference to a citation (archive, fond, inventory, file, folio, scan address) and with `confidence` per the table above.
- Each search, an empty one included, is an entry in the `searches` of the log (a file `research_logs/*.glx`, template above) with a result from the vocabulary.
- Keep hypotheses in the `notes` of the log with evidence "for" and "against" (version beta.12 does not accept the field `leads`); do not delete rejected ones but mark them as rejected with the reason.
- Before the first record check `glx --version` and `glx add --help`: the commands of the beta change, and this page describes 0.0.0-beta.12.
- Do not merge namesakes (`glx merge-persons`) without a table of descriptors and the person's consent ([identifying persons](../principles/identity.md)).
- After changes run `glx validate` and save the changes in git in small steps: "one source examined — one commit".
- If the person wants to see the tree — `glx serve` or `glx publish`. Before publishing, remove living people.
- Record a tree with disputed parents so that the chart shows both versions: a separate relationship with `-alt` in the `id` and its own assertion with a level for each candidate. After changes run `from-glx.mjs` and `render.mjs`, overwriting one file.

## Linked from

- [Evaluating evidence and confidence levels](../principles/evidence.md)
- [Confidence fan chart](../principles/proof-standard/confidence-chart.md)
- [Research log and negative results](../principles/research-log.md)
- [Tools for the family researcher](index.md)
- [Git and GitHub to keep your research](git.md)
