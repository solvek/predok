---
title: "Research log and negative results"
description: "How to record every search, both found and empty, so as not to repeat it: log fields, result statuses, why \"not found\" does not mean \"did not exist\"."
lang: en
url: https://predok.ai/en/w/principles/research-log
updated: 2026-11-26
see: [strategies.md, ../tools/glx.md]
---

# Research log and negative results

A research log is a list of everything you have already searched: where, what, for which years and with what result. Without it, in a month you will not remember whether you looked through the confession lists of the 1870s, and you will look through them a second time. And an empty search not entered in the log cannot be used as an argument.

## What to record

One row is one search:

| Field | Example (illustrative) |
| --- | --- |
| Date of the search | 2026-11-20 |
| Question | parents of Ivan Koval, b. about 1885, village of N |
| Where searched | Predok; FamilySearch; DAZhO, f. 1, inv. N, file N |
| What exactly was examined | metric books of parish N, births 1883–1887, fol. 1–120 |
| How searched | page browsing / search by surname Koval, Kowal / index |
| Result | found / not found / partial / unavailable / not examined |
| Link | scan address, image number |
| Conclusion and next step | record 1885, fol. 34; next — confession list of 1890 |

An ordinary spreadsheet (Google Sheets, Excel) or a Markdown file will do. For large research — [GLX](../tools/glx.md): its log has separate fields for each search, and the results are fixed values (`found`, `not_found`, `partial`, `unavailable`, `not_searched`…).

## Result statuses

Distinguish:

- **found** — the record exists, the citation is recorded;
- **not found** — the source was examined completely within the stated limits, there is no record;
- **partial** — not everything was examined (folios are missing, the search was limited to the first hundred results, the index is incomplete);
- **unavailable** — the file is not digitized, the site requires sign-in or did not open, the scan is restricted;
- **not examined** — the source is known, but you have not got to it yet.

A site error, a sign-in page, a captcha, an empty page are **unavailable**, not "not found". A Google search of an archive's site is not a search of that archive's database.

Years for which no archive holds the books (a gap in the fond) are also **unavailable**: nobody could have found the record there. A search of a database where the source is indexed not for all its years is **partial** until the scan has been examined.

## Why "not found" does not mean "did not exist"

A record may be missing because:

- the books for those years are lost or the fond survived incompletely;
- the event was recorded in another parish: a neighbouring one, by the place of the wedding, by the place of service;
- the family was of another religion (Greek Catholics, Roman Catholics, Lutherans, Old Believers, Jews);
- the village then belonged to another parish, povit or state ([places](../places.md));
- the index missed the record or misread the surname;
- the surname was written in another language or form;
- you searched the wrong years or the wrong place;
- the record was added later — in the margin or at the end of the book.

So write: "no record found in the metric books of parish N for 1883–1887 (DAZhO, f., inv., file)", not "Ivan was not born in N".

## When absence becomes evidence

A negative result carries weight only when:

1. the source survived completely for the needed years (check for missing folios and years);
2. the person would certainly have been included (lived in this parish, had this religion);
3. all spelling variants have been checked;
4. the search was done by browsing pages, not by index alone.

For example, a complete confession list where Petro's family is present but Ivan is absent from it is already an argument. The absence of a death record does not prove that a person lived on.

## How to decide the next step

After each log entry answer: what changed in what is known, and where to search next. It helps to keep a separate list of open tasks with a reference to the log row each came from. Keep the list of rejected versions with reasons at the head of the research — so you do not return to them without new facts ([hypotheses](hypotheses.md)).

## For agents

- Keep the log yourself, without waiting to be asked, if the research has more than one step: the question, the list of searches (including empty ones), the open tasks. At the end of an answer show what was searched without result.
- "Searched" means there is a real tool response. A planned or imagined search is not a search.
- Write "not found" only with its limits: resource, query, years, place. An error, sign-in, captcha, timeout, truncated result is "unavailable" or "partial".
- Before proposing a search, check the log and notes: perhaps it has already been done.
- If the user keeps the research in files, offer [GLX](../tools/glx.md) or a table in [git](../tools/git.md); there the log will outlive the end of the conversation.

## Linked from

- [Archives and call numbers](../archives/index.md)
- [Finding files for a village, parish or church](../archives/find-case.md)
- [DNA matches and segments](../genetics/matches.md)
- [Gathering basic information. Interviewing relatives](../interviews.md)
- [Searching for ancestors in databases](../online/people-search.md)
- [The method of genealogical research](index.md)
- [Example: namesakes in one parish from Predok data](case-namesakes.md)
- [Example: an ancestor's parents from Predok data](case-parents.md)
- [Evaluating evidence and confidence levels](evidence.md)
- [Hypotheses and conflicting sources](hypotheses.md)
- [Names, surnames and dates in documents](names-dates.md)
- [The Genealogical Proof Standard (GPS)](proof-standard/index.md)
- [Search strategies by situation](strategies.md)
- [How to read handwritten scans with AI](../reading-scans.md)
- [Civil registration: RAGS and other states](../sources/civil-registration.md)
- [Confession lists](../sources/confession-lists.md)
- [Metric books](../sources/metric-books.md)
- [Revision lists](../sources/revision-lists.md)
- [The Chrome browser for an AI agent](../tools/chrome.md)
- [GLX: a family archive in files](../tools/glx.md)
