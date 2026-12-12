---
title: "Hypotheses and conflicting sources"
description: "How to state a version, find alternatives, search not only for confirmation but also for refutation, and what to do when sources contradict each other."
lang: en
url: https://predok.ai/en/w/principles/hypotheses
updated: 2026-11-27
see: [evidence.md, research-log.md]
---

# Hypotheses and conflicting sources

Most family relationships before the 19th century are not recorded directly: they are inferred from several sources. So the researcher works with versions all the time. The danger is to search only for what confirms a favourite version and not to notice the rest.

## When to read

- You suppose a relationship that no document names directly.
- Sources differ in age, names, place.
- Family lore says one thing, documents another.
- A DNA match "points" to a specific ancestor.

## How to work with a hypothesis

1. **State it as one statement.** "Petro Koval of Oleske (b. about 1850) is the son of Semen Koval". Do not mix several relationships in one hypothesis: "Maria is Petro's wife, and his father was probably Semen" is two statements with different confidence.
2. **Write down alternatives.** Who else could have been the father? Could Petro have come from another village? Could there have been two Petros?
3. **For each version decide what will confirm it and what will refute it.** For example: if Petro is Semen's son, Semen's confession list of 1855 should have a son Petro of about 5; if not, he will not be there.
4. **Search first for what can refute it.** A check that cannot refute anything proves nothing.
5. **Record the result.** If the version is confirmed, state the [confidence level](evidence.md#confidence-levels). If rejected, mark it "disproven" with the reason and a citation: this is a result too.
6. **Do not build further on what is untested.** If the relationship "Petro is Semen's son" is only a conjecture, everything you find about Semen's ancestors is only conditional too. Mark such a branch as conditional until the link is confirmed.

## Typical hypotheses and how to test them

| Question | How to test |
| --- | --- |
| Are two mentioned persons one person? | Table of descriptors and impossibility test — [identification](identity.md) |
| Are people with the same surname relatives? | Godparents, witnesses, a shared household in confession and revision lists; the same surname by itself proves nothing |
| Is this birth record that of my ancestor? | Parents, patronymic, age in later records; a search for namesakes of the same year |
| Did the family move from another region? | Revision lists (notes "arrived from…"), confession lists of neighbouring years, metric books of the previous place, surname distribution |
| Does a DNA match confirm a relationship? | Documentary chains of both testers to the common ancestor — [genetic genealogy](../genetics/index.md) |

## When sources conflict

1. **Write the conflict down exactly**: what each source says, verbatim, with a citation.
2. **Evaluate each statement** separately: original or copy, who the informant was, how much time had passed since the event ([evaluating evidence](evidence.md)).
3. **Look for an explanation**: a clerk's error, an age "by eye", a mixed-up neighbouring record, a namesake, a second marriage, a different calendar style.
4. **Do not vote by majority.** Three records that repeat one error do not outweigh one accurate record.
5. **Find one more source** that can resolve the conflict.
6. Until the conflict is resolved, the conclusion carries the mark **conflict** and cannot be "confirmed".

## Several candidates and no deciding document

Sometimes the records do not contradict one another, but two or more people fit them: two women named Paraska with the same surname, born a year apart in one village, and a marriage record that does not name the bride's parents. This is not a conflict but an **ambiguity** ([confidence levels](evidence.md#confidence-levels)).

1. **List every candidate** and explain who has already been excluded and why: died as an infant, too young, married to someone else ([identifying persons](identity.md)).
2. **Mark the statement about each candidate** as "conjecture" with the mark "ambiguity". Do not silently pick the "more plausible" one.
3. **Set apart what does not depend on the choice.** If the candidates are relatives (first cousins, say), their common ancestors are ancestors under any version: only the branches where the candidates differ are ambiguous. The common part can be researched further with the ordinary levels.
4. **Look for the document that tells them apart**: a record with the parents, the house number or the age, a confession list with the family, the death record of one of the candidates.

### Weighing the versions

While there is no such document, write the arguments down explicitly, so that it is visible what the advantage of one version rests on:

1. **A table "argument — version"** (analysis of competing hypotheses, [ACH](https://en.wikipedia.org/wiki/Analysis_of_competing_hypotheses)): for each argument mark whether it is consistent with each version, neutral, or contradicts it. The preferred version is the one the fewest arguments contradict, not the one the most arguments support.
2. **The weight of an argument**: how many times more probable it is under one version than under the other (a [Bayes factor](https://en.wikipedia.org/wiki/Bayes_factor)). Write down not only the number but also the bounds within which it may lie, and a short explanation of where it comes from. An argument equally compatible with both versions (the age of both candidates fits) has the weight 1 and changes nothing.
3. **Multiply the weights** and see how the result changes with the lower and the upper bounds. A wide range means the conclusion rests on subjective estimates: look for a document, do not refine the numbers.
4. **Weighing never raises the level above "probable".** "Confirmed" comes only from sources under the [proof standard](proof-standard/index.md), not from a calculation. Put the numbers next to the conclusion as an explanation, not as evidence.
5. **Show the versions on the chart.** Each candidate becomes a separate option of a fork on the [confidence fan chart](proof-standard/confidence-chart.md): switch between the versions and see what changes in the tree; the percentage with its range stands next to the candidate. The chart is refreshed after every recalculation. The script `weigh.mjs` of the [plugin for agents](https://github.com/solvek/predok/tree/main/skills/predok/scripts/fan-chart) computes the table and the numbers from a file of arguments.

For each argument state the kind of source and of evidence ([evaluating evidence](evidence.md)): someone else's tree and the absence of a DNA match weigh little, a record from an original weighs much.

## Family lore

Lore is a valuable hint about a place, a surname, a resettlement, but not evidence. Most often the substance and the place in lore are accurate, while dates, degrees of kinship and "noble origin" are not. Write lore down verbatim, who told it and from whom they heard it ([interviews](../interviews.md)), and test it as a hypothesis.

## For agents

- Language models tend to build the neatest story: merge namesakes, pick the "most popular" value, fill gaps with something plausible. Deliberately do the opposite: keep alternatives open.
- In every search plan name at least one result that would refute the version and the source where to look for it.
- Do not bend a conclusion to the user's wish (to find a "noble" or famous ancestor). If asked to prove a certain version, first argue why it might be wrong.
- Do not delete rejected versions: show them in the log with the status "disproven" and the reason.
- Tell a "conflict" (the records say different things) from an "ambiguity" (several candidates, the records do not contradict) and name the state by that word. Do not mark the common ancestors of candidates who are relatives as ambiguous.
- When weighing versions, show the user the table of arguments and the range, not a single number; do not raise the level above "probable" on the calculation alone.
- Write each candidate without a deciding document as a separate "child — parents" link with its own level, not only as a note; research the ancestors of the alternative candidate at least one generation up. Show the probability with its range and refresh the [chart](proof-standard/confidence-chart.md) after every recalculation.

## Linked from

- [Genetic genealogy](../genetics/index.md)
- [DNA matches and segments](../genetics/matches.md)
- [The method of genealogical research](index.md)
- [Example: namesakes in one parish from Predok data](case-namesakes.md)
- [Evaluating evidence and confidence levels](evidence.md)
- [The Genealogical Proof Standard (GPS)](proof-standard/index.md)
- [Confidence fan chart](proof-standard/confidence-chart.md)
- [Research log and negative results](research-log.md)
- [Search strategies by situation](strategies.md)
- [Git and GitHub to keep your research](../tools/git.md)
