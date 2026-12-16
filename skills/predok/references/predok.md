---
title: "How Predok helps"
description: "What Predok can do — the Ukrainian genealogical database with links to sources: how to connect it to AI, what to ask and how to add information."
lang: en
url: https://predok.ai/en/w/predok
updated: 2026-12-11
see: [online/people-search.md, archives/find-case.md, units.md]
---

# How Predok helps

[Predok](https://predok.ai) (the Ukrainian Genealogical Database) is a database of people, events, links, places and archival sources. Every record rests on a source: a file, a folio and a scan, if there is one. The database is still being filled, so not everything is in it; if little is found, that is a reason to search further [online](online/index.md), not proof that no documents exist.

## Connecting

You can work with Predok in three ways: talk to it in the [chat on the site](https://predok.ai/en/help/chat), connect it as a [connector to an AI assistant](https://predok.ai/en/help/connector) (ChatGPT, Claude, Gemini and others), or install the [plugin for agents](https://predok.ai/en/help/agents) (Claude Code, Codex, OpenCode and others). What to choose is on the page [How to work with Predok](https://predok.ai/en/help). After connecting, ask in ordinary words; the assistant will turn to Predok itself and show cards with sources. Requests are counted in units — [rules of units](units.md).

The simplest way is to give your AI a ready prompt; the instruction at `https://predok.ai/install` is the same for both. To an agent in a terminal or editor (Claude Code, Codex, Gemini CLI, Cursor…):

```
Install Predok by the instructions at https://predok.ai/install
```

And in ChatGPT, Claude, Gemini and other chats:

```
Walk me through connecting Predok to this chat, step by step. Instructions: https://predok.ai/install
```

## Plugin for AI agents

For agent environments (Claude Code, Gemini CLI, Cursor, Codex and others) there is the open plugin [predok-plugin](https://github.com/solvek/predok): a family-history research skill with this manual inside it, and the Predok MCP server, in one package. In Claude Code:

```
/plugin marketplace add solvek/predok
/plugin install predok-plugin@predok
```

How to install it elsewhere is in the [plugin README](https://github.com/solvek/predok#readme). The skill of the plugin carries this manual in English as Markdown files; other agents read it through the `guide` tool of the MCP server.

Predok does not read handwritten scans. For that, the separate application Nyshporka is installed in the same environment: Predok points to the files and links to their scans, and Nyshporka reads them and finds the surname — [reading scans](reading-scans.md). What else helps an agent — a browser with your sign-ins, keeping the research in files, and git — is in the section [tools](tools/index.md).

## What it can do

| Question | What it returns |
| --- | --- |
| Who is a person, what are their names and events | a card with names, events, quotations |
| Relatives of a person | parents, spouses, children, siblings in one list |
| Tree | ancestors or descendants of a person up to 12 generations |
| People or events by surname, name, years, place | a list with sources |
| Which sources exist for a place and years | files with call numbers, years, scans, name indexes |
| What this place is | parish, volost, uyezd, governorate; neighbouring villages and churches; sources of the village, its churches and parish |
| Surname | spellings, similar surnames, distribution by places and decades |
| How two people or two surnames are connected | the shortest chain of links with the event and the source of each step |

## Example queries

- "Which parish and uyezd did Oleske belong to in 1890? What does Predok have for this village?"
- "Which sources exist for the village of Oleske? Are scans online? How to find them?"
- "List in chronological order the archival documents for the parish of Oleske, with links to scans. Search in Predok."
- "My ancestors lived in the village of Oleske. Great-grandfather Semen Kahanyuk died in 1950. How can I find information about his birth and parents?"
- "Build a fan tree of the lineage from Vasyl Kahanyuk, born in 1920."
- "Where and when did people with the surname Kahanyuk live? How is it written in sources?"
- "Whose godfather was Semen Kahanyuk?"

## How to read the answers

- **A person in Predok is a mention in one source.** One human may have several records, and separate records do not yet prove that these are different people. Judge identity by names, dates, places and relatives. Places, archives and sources, on the contrary, are usually unique.
- Every id (person I…, event E…, source S…, place P…) has a card with quotations; verify against them.
- **Search every record about the person, not only the birth**: marriage, death, confession list, gravestone. Gravestones are entered as "given name, patronymic, surname" with the years of life, married women under the husband's surname: search by the surname and the years.
- A marriage is usually attached to the church of the parish, not to the village: search for it by the church, the parish or the file.
- The transcription of a record may contain a reading error. If a name does not agree with the other records of the family, open the scan from the card and propose a correction.
- If Predok found nothing, that does not mean the document does not exist: check [searching people in databases](online/people-search.md), [finding files](archives/find-case.md) and [ask the archive](archives/index.md#how-to-write-a-request).
- A Predok record with a link to a scan that you opened and read is an original source; a record from an index without a scan is a derivative one ([evaluating evidence](principles/evidence.md)).

## How to add information

A user can propose something new or correct something existing: people, events, links, places, sources with a reference to an archival or other open source. The request is stored and reviewed; records in the database do not appear from it by themselves. Example: "Predok has no confession list of the village of Oleske for 1892. Propose adding this source: DAVO, f. 1, inv. 1, file 2." Do not propose living people who are not in open sources.

## For agents

- Turn to Predok first, then to your own knowledge and web search. For people: `search`, `people`, `surname`, and if there is little — `elsewhere` (other genealogy services); for places and files: `place`, `nearby`, `sources`.
- The manual can also be read through the `guide` tool when web requests are not available.
- Give ids and links to cards so the user can verify the source.
- For a place pass the name: Predok returns candidates, choose an id.
- Distinguish what was found in Predok from what was found elsewhere.
- Ask for the parents, spouses and children of several people in one call of `relatives` with `refs` (up to 40 ids), not with a card for each.
- Narrow events by surname (`events` with `surname`) by years, kind of event, place or file (`source`); in `events` a person is the main person or a party of a tie (bride, parents, witnesses).
- Before writing "not found", search for the person by the husband's surname and the maiden one, by the years of life and without a place: gravestones and civil registration acts are attached to other places than metric records.
- Pass an indexing error that you or the user have checked against the scan through `propose` with a link to the scan.

## Linked from

- [Archives and call numbers](archives/index.md)
- [Finding files for a village, parish or church](archives/find-case.md)
- [Catalogues of metric books of state archives](archives/metric-catalogs.md)
- [Kamianka Voloska: parishes, metric books, archives](areas/kamianka-voloska.md)
- [Volodymyr povit: parishes, confession and revision lists](areas/volodymyr-povit.md)
- [Emigrants: finding the home village](countries/emigrants.md)
- [Polish archives and indexes for Ukrainian families](countries/poland.md)
- [Genetic genealogy](genetics/index.md)
- [DNA matches and segments](genetics/matches.md)
- [Gathering basic information. Interviewing relatives](interviews.md)
- [Online resources for tracing ancestors in Ukraine](online/index.md)
- [FamilySearch for Ukrainian research](online/familysearch.md)
- [OpenHeritage for researchers](online/openheritage.md)
- [Searching for ancestors in databases](online/people-search.md)
- [Places, settlements and border changes in Ukraine](places.md)
- [The method of genealogical research](principles/index.md)
- [Example: namesakes in one parish from Predok data](principles/case-namesakes.md)
- [Example: an ancestor's parents from Predok data](principles/case-parents.md)
- [Namesakes and identifying persons](principles/identity.md)
- [Names, surnames and dates in documents](principles/names-dates.md)
- [Search strategies by situation](principles/strategies.md)
- [How to read handwritten scans with AI](reading-scans.md)
- [Regional overviews: where to start in each land](regions/index.md)
- [Bessarabia and Budjak: books of the Chisinau eparchy, Romania, Moldova](regions/bessarabia.md)
- [Bukovyna: books of Chernivtsi, Suceava and the Romanian period](regions/bukovyna.md)
- [Kyiv region, Podolia, Left Bank and South: sources and archives](regions/center-south.md)
- [Galicia: Greek and Roman Catholic books, CSHAL](regions/galicia.md)
- [Volyn and Western Polissia: sources and archives](regions/volyn.md)
- [Zakarpattia: Hungarian counties and the Mukachevo Eparchy](regions/zakarpattia.md)
- [Sources for tracing ancestors in Ukraine](sources/index.md)
- [Censuses and lists of residents](sources/censuses.md)
- [Civil registration: RAGS and other states](sources/civil-registration.md)
- [Clergy returns: the clergy and the parish](sources/clergy-registers.md)
- [Confession lists](sources/confession-lists.md)
- [Metric books](sources/metric-books.md)
- [Military records: conscription, service, losses, captivity](sources/military.md)
- [Other documents: repressed persons, resettled, emigration, family archive](sources/other-documents.md)
- [Periodicals, schematisms, address books](sources/periodicals-schematisms.md)
- [Property, court and notarial records](sources/property-court.md)
- [Revision lists](sources/revision-lists.md)
- [Tools for the family researcher](tools/index.md)
- [Rules of units](units.md)
