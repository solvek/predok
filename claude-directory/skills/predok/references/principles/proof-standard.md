---
title: "The Genealogical Proof Standard (GPS)"
description: "The five requirements after which a conclusion about a person or a family relationship can be considered proved: exhaustive search, citations, analysis, resolving conflicts, a reasoned conclusion."
lang: en
url: https://predok.ai/en/w/principles/proof-standard
updated: 2026-11-27
---

# The Genealogical Proof Standard

**The Genealogical Proof Standard (GPS)** is five requirements a conclusion must meet to be considered proved. It was formulated by the American Board for Certification of Genealogists ([BCG, Ethics and Standards](https://bcgcertification.org/ethics-standards/)) and has become generally accepted in professional genealogy. In Ukrainian this manual calls it *Стандарт генеалогічної достовірності (СГД)*. The standard does not demand absolute certainty: it demands that a conclusion be honestly supported by everything that could reasonably be found.

The GPS is applied to each separate statement: "Ivan is the son of Petro", "Maria Koval from the metric record of 1890 and Maria Petrenko from the confession list of 1900 are one person". Not to a tree as a whole.

## The five requirements

### 1. A reasonably exhaustive search

All sources that could hold the answer and are available to the researcher have been examined, not only the first one found.

- In practice: metric books **and** confession lists **and** revision lists for all the years the family lived in the parish; both copies of a book if they survived (the parish and the consistory copy); neighbouring parishes; the records of all brothers, sisters, godparents.
- "Exhaustive" does not mean "everything in the world": enough that a new source is unlikely to change the conclusion.
- Searches without a result belong here too — they are recorded in the [research log](research-log.md).

### 2. Complete and accurate source citations

Every fact has a citation by which another person will find the same record: archive, fond, inventory, file, folio, and for a scan — the address and image number ([call number](../archives/index.md#call-number-fond-inventory-file-folio)). Without a citation a fact cannot be checked, therefore it is not proved.

### 3. Analysis and correlation

Each source has been evaluated: original or copy, who gave the information and whether they knew it for certain, when the record was made ([evaluating evidence](evidence.md)). Information from different sources has been compared: age, place, names of relatives, neighbours, godparents ([identifying persons](identity.md)).

### 4. Resolution of conflicting evidence

If sources contradict each other (a different age, another mother's name), the conflict is neither ignored nor settled "by majority vote". You explain why the sources differ and why one of them deserves more trust ([hypotheses and conflicts](hypotheses.md)). Until the conflict is resolved, the conclusion cannot be "confirmed".

### 5. A soundly reasoned written conclusion

The conclusion is set out so that the reader sees what it rests on: which sources, how they are correlated, why alternatives were rejected. This is especially needed when a relationship is not recorded directly anywhere and follows from several pieces of indirect evidence.

## How this relates to confidence levels

| What is met | Level |
| --- | --- |
| All five requirements; there are independent original sources or strong direct evidence, no conflicts | **confirmed** |
| The evidence is good, but the search is not yet exhaustive or there is only one original source | **probable** |
| The conclusion rests on family lore, someone else's tree, an index without a scan, an inference | **conjecture** |
| There is an unresolved conflict | any level with the mark **conflict** |
| The records do not contradict, but several candidates fit them | "conjecture" with the mark **ambiguity** |

The definitions of the levels and how to mark them are in [confidence levels](evidence.md#confidence-levels).

## Confidence fan chart

Levels and states are written in separate assertions, but text and tables do not show the picture of the whole tree: where the weak branches are, what inherits weakness from the link below, where to direct the next search. That picture is given by a **fan chart of ancestors**: a sector is one person, the colour is the level of their link to the child or their state, the percentage is the result of [weighing the versions](hypotheses.md#weighing-the-versions). The chart proves nothing: it shows only what the researcher has recorded, so an empty or careless assertion gives a misleading colour.


### What it is for

- **A work plan.** You see which sectors are still "conjecture", and where one weak link devalues the whole branch above it.
- **A snapshot.** One file per main person, overwritten at every generation; the date stands on the page itself, and the progress is visible in the [git](../tools/git.md) history. Do not make dated copies.
- **Comparing versions.** Where there are several candidates, switch the chart to another one and see what changes in the tree.
- **A question generator.** Empty sectors and repeated names suggest the next step by themselves. In one family's research, empty sectors above the mother of the second candidate showed that this version had been researched less; a search filled them, and the pair of ancestors that now appeared in both the father's and the mother's branch revealed that under this version the parents of the main person are relatives. A check against DNA found a mistake in the earlier weighing, and the probability of the main version moved from 0.72 to 0.64. In text neither the emptiness nor the repetition catches the eye.

### What the chart shows

1. **Level and state.** The colour is the [level](evidence.md#confidence-levels): deep green is confirmed, teal is probable, pale blue is conjecture. The lightness changes in one direction, so the order of the levels reads even without colour. The states have colours of their own: orange is a conflict between records, yellow is an ambiguity. The colour of a state replaces the colour of the level, and the level of such a person is seen only in the tooltip. Two modes: "chain to the centre" (the weakest link on the path) and "single link" (only the link to the child).
2. **Alternatives.** A fork stands on a person who is not identified for certain: the question is not "whose are Maria's parents" but "which Maria". Each candidate is a separate person with her own parents and her own birth date, so a candidate's button starts with her year ("b. 1889 · …"), and the sector of the fork shows the years of the chosen candidate. The chart has a switch to each candidate (buttons above the chart and the ⇄ mark on the sector). The sectors above the fork are replaced by the ancestors of the chosen candidate with their levels; chains and counters are recalculated. The person with the fork is marked as an ambiguity herself.
3. **Probability of a version.** If the versions are weighed, the percentage stands on the candidate's button, in the sectors of their parents and in the tooltip, with the range and the date of the weighing ("64% (range 26–90%), weighed 2026-11-27"). The colour stays the colour of the level: the percentage does not raise it.
4. **Life years** under the name, full dates in the tooltip. An approximate year is marked "~".
5. **Navigation.** A click on a person makes them the centre: the chart is redrawn from them, and chains and counters are recalculated. Five generations from the centre are shown; the centre and the view are written into the page address, so a person can be linked to directly.
6. **Two views.** The fan gives the picture of the whole tree at a glance. In deep generations its sectors are narrow and the text is turned, so there is a second view, the **square**: generations in columns from left to right, the father's line at the top, the mother's at the bottom, a name and life years in each cell. It suits the fifth generation and beyond and long names better; everything else (centre, forks, percentages, tooltips, counters) works the same.
7. **Sector tooltip**: a shortened note of the assertion (what the link rests on), the level and the state, the weakest link of the chain, the other candidates.

### Rules

1. **A level belongs to the link "child — father/mother", not to a person.** If an assertion concerns only one parent, it applies only to that link; of several assertions about a link the strongest is taken.
2. **The confidence of a chain is its weakest link on the way to the centre.** An ancestor behind a "confirmed" link above a "conjecture" is shown as conjecture.
3. **Alternative hypotheses** are not drawn by default. Each becomes an option of a fork with its own assertion and its own level.
4. **Common ancestors of the candidates do not inherit the ambiguity.** They take the weaker of the two paths around the ambiguous link (the [rule of hypotheses](hypotheses.md#several-candidates-and-no-deciding-document), here in its graphical form). It holds whichever option is shown. Nor does the doubt about which person stands at the fork concern them: if both candidates are granddaughters of the same Stepan, Stepan is an ancestor of the main person whichever is chosen, and he gets no ambiguity mark.
5. **An alternative that names only one parent** takes the other from the main hypothesis.
6. **The state is separate from the level, and the probability is separate from both:** the level and the state have different colours (the states warm ones, orange and yellow), the percentage is the result of weighing. Patterns (hatching, dots) do not do: text reads badly on them.
7. **A birth date is an assertion too.** Put an exact date only when the record is tied to the person by independent evidence (the parents in the birth record match the parents in the marriage record or in the children's records). The only record with such a name in the right years is not yet identity: a sole candidate in an index turned out to be the son of a different father than the one named in his marriage. In such cases put an approximate year and write the candidate in the note.
8. **A candidate's birth date is part of the fork option.** If the candidates for one person were born in different years (a record of 1888 and one of 1889), each option carries its own date, and the chart shows the one of the chosen candidate. Write the candidate as a separate link to her parents and a separate assertion about the date of her birth.

### What data it needs

The chart needs no particular storage format: a list of "child — father/mother" links with a level, a state and an "alternative" mark is enough. The data can be collected from [GLX](../tools/glx.md#confidence-fan-chart), GEDCOM, a table or a tree in Markdown. The page takes two arrays:

- **Sectors:** the Sosa–Stradonitz number (1 is the main person, 2n the father of person n, 2n+1 the mother; always counted from the main person), a short name, birth and death dates (`ABT 1836` or `BET 1867 AND 1868` for approximate ones), the level of the link to the child (3 confirmed, 2 probable, 1 conjecture, 0 no assertion), the state (conflict, ambiguity), a mark that the ambiguity is a doubt about which person this is (common ancestors of the candidates do not inherit it), a note, a line about the other candidates and the number of the ambiguous link that this common ancestor goes around.
- **Forks:** the sector of the person in doubt, the labels of the options, for each option the probability with its range (or empty) and the candidate's own dates (or empty), and for each alternative the set of sectors that replaces everything above that person.

Ready scripts (Node) are in the [plugin for agents](https://github.com/solvek/predok/tree/main/skills/predok/scripts/fan-chart): `render.mjs` builds the page from this data, `from-glx.mjs` collects the data from a GLX archive, `weigh.mjs` computes the weighing of versions.

### Limits

- The chart shows the level the researcher recorded, not an independent check.
- Percentages are subjective estimates: the range in the example is 26–90%, so the numbers alone do not tell the candidates apart. The weighing supports exactly two hypotheses; for three candidates there will be no percentages.
- If the centre is a person above a fork or in an alternative branch, the chain is counted only up to them: an ambiguity lower in the tree is not visible on such a chart. That is right for the question "how certain are this person's ancestors", but misleading if you forget that the person's own link to the main person is in doubt.
- A fork inside an alternative branch is not expanded: that branch shows only its main version. The same pair of ancestors in two branches is drawn as two separate sectors with no mark that they are the same people.
- The colour of a state replaces the colour of the level: a "conjecture" with a conflict looks the same as a "probable" with a conflict, and the difference shows only in the tooltip.
- A candidate's own date is now tied only to the first alternative of the person; three or more candidates with different dates need an explicit tie of the date to the option.
- The square was tried on five to six columns; from the seventh generation on it is tall, and the page has to be scrolled.
- The palette was not checked against a colour-blindness simulation: telling the levels apart rests only on the lightness changing in one direction.
- Tried on one tree (Galician metric books, up to seven generations) and two forks of two candidates each.

## The standard on Galician metric books

The same five requirements, applied to the Greek Catholic metric books of Galicia. The refinements took shape during the research of one large commune with four parishes ([Kamianka Voloska](../areas/kamianka-voloska.md)).

| Requirement | What it means here |
| --- | --- |
| 1. Exhaustive search | Every kind of record about the person, not only the birth record: marriage, death, confession list, civil registration acts of the 1940s, gravestone. Every parish the hamlet belonged to in different years. Years for which no archive holds the books are "unavailable", not "not found"; a search of an index alone is "partial" ([research log](research-log.md)) |
| 2. Citations | Archive, fond, file, folio and the address of the scan. A folio you have not seen is not written |
| 3. Analysis and correlation | The house number is in every record and best tells apart households of the same surname ([metric books](../sources/metric-books.md)). A birth record of the second half of the 19th century often also names the parents of the father and of the mother with maiden surnames: this is the first evidence of one more generation; look for the second in the parents' own records |
| 4. Conflicts | First reduce the Latin, church and folk forms to one name ([names](names-dates.md)). Check the remaining discrepancy against the scan: both the priest and the indexer could have erred |
| 5. Conclusion | For each pair "child — parents" a few lines: which records, what agrees (house, names of the parents, godparents), which namesakes were excluded and why, which level |

## Example (illustrative)

Question: who was the father of Ivan, b. 1885 in the village of N?

- Birth record (original, recorded a few days after the event, the father is the informant): "Ivan, son of Petro Koval and Maria". **Direct evidence.**
- Confession list of 1890: in the household of Petro Koval, a son Ivan, 5 years old. **An independent source**, consistent.
- Ivan's marriage record of 1907: "Ivan Petrovych Koval, 22 years". Consistent.
- In those years there was another Petro Koval in the village; according to the confession lists his family had no son Ivan. The alternative has been checked.

Conclusion: it is **confirmed** that Ivan's father was Petro Koval; citations to three files are given, the namesake is excluded. The data in the example are invented; no call numbers are given.

## Common mistakes

- Treating one document as proof of a relationship it does not state directly (a godmother is not yet a relative).
- Counting sources instead of weighing them: three indexes of one record are one source.
- Not looking for a namesake because "no other candidates turned up": a sole candidate is still only a candidate.
- Writing a conclusion without explaining what it rests on.

## For agents

- Do not write "proved" or "confirmed" until you can name the sources for each of the five requirements. If requirement 1 or 4 is not met, the highest level is "probable".
- You assemble the dossier and draft the conclusion; the person decides whether the standard has been met. Say what is missing for "confirmed".
- Search every kind of record about the person (marriage, death, confession list, gravestone) before writing "not found": an empty search for a "birth" does not yet mean the person is not in the database.
- Keep the chain separately for each relationship: a proved "Ivan is the son of Petro" does not make "Petro is the son of Semen" proved.
- When the tree has three or more generations with levels set, offer the [confidence fan chart](#confidence-fan-chart) before the summary of a stage of work; keep one file and overwrite it instead of making dated copies.
- When several candidates have no deciding document, write each as a separate link with its own level, not only as a note on the main one: otherwise the chart cannot show both versions. Research the ancestors of the alternative candidate at least one generation up: that is where common ancestors and checkable differences are found.
- Show the probability of a version only with its range; a percentage does not raise the level.
