---
title: "Evaluating evidence and confidence levels"
description: "How to evaluate a source, information and evidence (original or copy, primary or secondary, direct or indirect) and how to mark every conclusion: confirmed, probable, conjecture."
lang: en
url: https://predok.ai/en/w/principles/evidence
updated: 2026-11-26
see: [proof-standard/index.md, identity.md, hypotheses.md]
---

# Evaluating evidence and confidence levels

One and the same document can be strong evidence for one fact and weak evidence for another. A death record reliably attests the date of death, but the age and parents of the deceased in it were given by a relative who may not have known. That is why you evaluate not a document as a whole, but **each statement** in it.

## Three questions for each statement

### 1. What source: original, derivative or authored

| Kind of source | What it is | Examples |
| --- | --- | --- |
| **Original** | the first record of an event or its exact image | a parish metric book, its scan or microfilm |
| **Derivative** | copied, extracted or indexed from another source | the consistory copy of metric books, an extract, an archival certificate, an index, a transcription, a database |
| **Authored** | another person's conclusions based on sources | a family history, an online tree, an article, a book on the history of a village |

A scan or microfilm of an original is evaluated as the original if it is legible and complete. An index without a scan is only a derivative source: it contains reading errors and omissions. The second (consistory) copy of metric books was also copied and may contain the copyist's errors, but it was created independently of later indexes.

### 2. What information: primary, secondary or undetermined

- **Primary** — from someone who knew the fact for certain: the father who brought the child to baptism; the priest who married the couple.
- **Secondary** — from hearsay or from memory years later: the age of the deceased in a death record, the place of birth in a Soviet passport.
- **Undetermined** — it is not known who gave the information: often in confession lists and revision lists.

One record holds different information: in a death record the date of death is primary, the age is secondary.

### 3. What evidence: direct, indirect or negative

Evidence is evaluated against **a specific question**:

- **Direct** — the source itself answers the question: "Ivan, son of Petro".
- **Indirect** — the answer follows only from combining several sources: Petro was godfather to all of Semen's children, lived next door, bears the same nickname.
- **Negative** — the absence of a record where it should be: in the complete confession list of 1890 there is no Ivan in Petro's household. Negative evidence carries weight only when the source is complete and would certainly have contained the record ([research log](research-log.md)).

An indirect conclusion is always set out in writing: which sources, how they are connected, why other explanations fall away.

## Independence of sources

Two sources are independent if neither could have been copied from the other and they were not created by the same informant. Not independent:

- the parish and the consistory copy of one book;
- a record and its index or transcription;
- trees on different sites that copied one another;
- two AI answers about the same scan.

Independent: a birth record, a confession list and a marriage record twenty years later.

## Typical errors of the clerk and the informant

- Age "by eye", rounded to 5 and 10 years.
- The name of the mother or godparent mixed up with a neighbouring record.
- A missed record, added later in the margin or at the end of the year.
- A surname written by ear or translated into another language.
- The copyist of the consistory copy skipped a line or got a date wrong.

## Confidence levels

Every conclusion is marked with one of three levels. This is a scale of confidence in a single statement, not in a tree as a whole.

| Level (Ukrainian) | When | GLX |
| --- | --- | --- |
| **Confirmed** (*підтверджено*) | The [proof standard](proof-standard/index.md) is met: there is direct evidence from an original or several independent sources that agree; namesakes and alternatives have been checked; there are no conflicts | `confidence: high` |
| **Probable** (*ймовірно*) | One original source without conflicts; or several derivative ones that agree; or well-correlated indirect evidence, but the search is not yet exhaustive | `confidence: medium` |
| **Conjecture** (*припущення*) | Family lore, someone else's tree, an index without a scan, an inference, a DNA match without a documentary chain | `confidence: low` |

Three additional marks, independent of the level:

- **conflict** (*суперечність*) — there is a source that contradicts the conclusion, and the conflict is not yet resolved ([hypotheses and conflicts](hypotheses.md)); in GLX — `status: disputed`;
- **ambiguity** (*неоднозначність*) — the records do not contradict one another, but two or more candidates fit them (two namesakes of the same age in one village), and no document has yet chosen between them ([several candidates](hypotheses.md#several-candidates-and-no-deciding-document)); in GLX — `status: ambiguous`;
- **disproven** (*спростовано*) — the version was tested and rejected; it is not deleted but kept with the reason, so as not to return to it a second time; in GLX — `status: disproven`.

A conflict and an ambiguity are different states. A conflict is resolved by explaining which source is wrong; an ambiguity, by finding the trait that tells the candidates apart.

A level can be changed only by a new source or a new analysis, and the change is recorded with its reason. The GLX column shows how to record these levels in [GLX](../tools/glx.md) files.

### How to mark

In notes, tables and answers the level is written next to the statement, together with the source (illustrative examples, invented data):

> Ivan Koval was born on 3 (15) May 1885 in the village of N — **confirmed** (metric record: archive, f., inv., file, fol.; confession list of 1890: …).
> Petro's father was Semen Koval — **conjecture** (family lore; no document found yet).
> Ivan's wife was Maria Petrenko — **probable**, **conflict**: in the marriage record of 1907 she is 19, in the confession list of 1910 — 25.

## What to check before a conclusion

1. Has the original (scan) been read, not just the index?
2. Who is the informant for each needed fact, and could they have known it?
3. Is there a second independent source?
4. Is there a namesake in the same place and time?
5. Are there biological or chronological impossibilities (a mother aged 60 at a child's birth, a child a year after the father's death)?
6. Is it recorded where you searched without result?

## For agents

- Mark the level of **every** conclusion in your answer to the person. In Ukrainian — «підтверджено», «ймовірно», «припущення»; in English — `confirmed`, `probable`, `conjecture`; in other languages — the equivalents of these words.
- A find from Predok is a record from a source with a call number. If the scan was opened and read, it is an original; if only an index or transcription, it is a derivative source, and without another source the highest level is "probable".
- Data from other people's trees, Geni, MyHeritage, FamilySearch Family Tree are always "conjecture" until a document is found.
- Your own reading of a manuscript is a hypothesis until the person has checked it against the scan. Mark illegible parts `[illegible]`, do not guess.
- Do not raise the level because a version is plausible or because the user wants it.

## Linked from

- [Polish archives and indexes for Ukrainian families](../countries/poland.md)
- [Genetic genealogy](../genetics/index.md)
- [DNA matches and segments](../genetics/matches.md)
- [Online resources for tracing ancestors in Ukraine](../online/index.md)
- [FamilySearch for Ukrainian research](../online/familysearch.md)
- [Searching for ancestors in databases](../online/people-search.md)
- [How Predok helps](../predok.md)
- [The method of genealogical research](index.md)
- [Example: an ancestor's parents from Predok data](case-parents.md)
- [Hypotheses and conflicting sources](hypotheses.md)
- [Names, surnames and dates in documents](names-dates.md)
- [The Genealogical Proof Standard (GPS)](proof-standard/index.md)
- [Confidence fan chart](proof-standard/confidence-chart.md)
- [How to read handwritten scans with AI](../reading-scans.md)
- [Censuses and lists of residents](../sources/censuses.md)
- [Civil registration: RAGS and other states](../sources/civil-registration.md)
- [Clergy returns: the clergy and the parish](../sources/clergy-registers.md)
- [Confession lists](../sources/confession-lists.md)
- [Metric books](../sources/metric-books.md)
- [Military records: conscription, service, losses, captivity](../sources/military.md)
- [Other documents: repressed persons, resettled, emigration, family archive](../sources/other-documents.md)
- [Periodicals, schematisms, address books](../sources/periodicals-schematisms.md)
- [Property, court and notarial records](../sources/property-court.md)
- [Revision lists](../sources/revision-lists.md)
- [GLX: a family archive in files](../tools/glx.md)
