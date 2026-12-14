---
title: "How to index a case for Predok"
description: "Two ways to index an archival case and send it to Predok: by hand in a Google Sheet or Excel from the template, or with an agent and the Imennyk skill. Read when someone wants to index documents or share their indexes."
lang: en
url: https://predok.ai/en/w/indexing
updated: 2026-12-14
see: [reading-scans.md, sources/metric-books.md, sources/confession-lists.md, units.md]
---

# How to index a case for Predok

An index of a case is not a list of surnames but everything the document says about people: who was born, married or died, when and where, who the parents, spouse, godparents and witnesses were, the household, age, estate, place of origin. Every record is tied to the scan it was read from. Predok enters such an index into its database as people, events and ties, and other researchers find their ancestors through it.

There are two ways: by hand in a spreadsheet, or with an agent and the Imennyk skill. Both results are sent to Predok the same way.

## Way 1. By hand in a spreadsheet

Suits a small case, one parish over a few years, and those used to spreadsheets.

1. Open the template [Predok Template](https://docs.google.com/spreadsheets/d/1MvUksdJrNasmpSpNuTA4gavTFVYBSZRqObB_9BiFJvA/edit?usp=sharing) and make your own copy: File → Make a copy. For Excel: File → Download → Microsoft Excel (.xlsx).
2. The tab «Довідка» explains every column and holds the lists of values. The other tabs are filled examples: births of Khvorostiv in 1864, marriages of 1938, deaths of 1928 and the confession list of Zaturtsi of 1912. Look at them when unsure how to write something.
3. **One tab is one case.** At the top is the header of the case: archive, call number (fond/opys/sprava), title, years, type of document, link to the scans. If Predok already has the case, write its number `S…` from its card into «Джерело».
4. **A record is a row with an «Подія» (event)** (Народження, Шлюб, Смерть, Сповідь…), with its date, place and record number. Below it are the rows of the people of the record, each with a «Роль» (role): Основна (the child, the deceased, the head of the household), Наречений, Наречена, Батько, Мати, Хресний батько чи мати, Свідок, Офіціант and others.
5. **The key «Особа».** Give every person a key (п1, п2…). The same person in several records (a priest, a godmother) keeps the same key. The column «Відносно» holds the keys of those the role is told to: parents to the child, the bride's parents to the bride, in a confession list a son's wife to the son. An empty «Відносно» means "to the main person".
6. **Write as in the document.** Given names, surnames, estate («селянин», «міщанин»), marital status («першим шлюбом», «вдова»), age («37р», «6м»). Do not fill in anything: what the document does not say stays empty. Mark what is read uncertainly in the column «Сумнів» with its variants.
7. The column «Скан» of each row holds the scan number, and «Посилання» links to it. A record without a link to its scan cannot be checked.

The full rules of the sheet, for those who write their own tools, are in [docs/indexing/record-sheet.md](https://github.com/solvek/grapa/blob/main/docs/indexing/record-sheet.md).

## Way 2. With an agent and the Imennyk skill

Suits large cases: hundreds of folios of confession lists or metric books. [Imennyk](https://github.com/solvek/imennyk) is an open skill for an AI agent (Claude Code and others). The agent reads the scans page by page and writes people, events and ties into a **bank**, a file of the case on your computer. Words it is not sure of become doubts with variants.

1. Install the skill: in Claude Code `/plugin marketplace add solvek/imennyk`, then `/plugin install imennyk@imennyk`. For other agents see the [Imennyk README](https://github.com/solvek/imennyk#readme).
2. Tell the agent what you have: "Index the case: the scans are in the folder …, it is a confession list", or give a link to the case on FamilySearch.
3. Review what was read in Gortach, Imennyk's local page: the scan next to the reading, the agent's doubts, the mark "checked by a person". The agent makes mistakes, most often in surnames, so a person's check is part of the work.
4. A bank can also be exported into a spreadsheet of the same form as the template: tell the agent "export the bank to a sheet".

Reading costs you the limits of your subscription or the tokens of your agent; Imennyk itself is free.

## How to send it to Predok

Everything is sent through the [contribution form](https://predok.ai/en/contribute/upload) (sign-in needed); a bank can also be sent with the command `imennyk submit` of Imennyk.

- **An Imennyk bank** is the zip file Imennyk packs.
- **A spreadsheet** is an `.xlsx` or `.csv` file, several files in one `.zip`, or a link to a Google Sheet. A sheet behind a link must be open to anyone with the link (Share → "Anyone with the link").
- **A family tree** is GEDCOM (`.ged` or `.zip`); only the dead are entered from it.

Instead of a file you can give a direct `http(s)` link to the file or a link to a file in Google Drive. Before sending you accept the [terms of contribution](https://predok.ai/en/contribute/consent). Predok's curator checks a sample of the reading against the scans; the state of a contribution is in your [profile](https://predok.ai/en/account). What happens to it next is on the [contributions](https://predok.ai/en/contribute) page.


## For agents

- A person who asks how to share indexes or how to index gets both ways with links to the template and to Imennyk; advise Imennyk for a large case and the spreadsheet for a few dozen records.
- An agent with the Imennyk skill reads and banks by itself; without it, do not promise to read hundreds of scans, but offer to install the skill.
- A sheet from the template can also be filled in conversation: copy the records from a text the person gave into rows of the template. Do not invent what is not in the document.
