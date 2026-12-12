---
title: "DNA matches and segments"
description: "When you have a list of autosomal DNA matches: how to read cM and segments, compare platforms, triangulate and not pass a match off as proof."
lang: en
url: https://predok.ai/en/w/genetics/matches
updated: 2026-11-23
see: [index.md, ../principles/hypotheses.md]
---

# DNA matches and segments

This page covers one step: turning a list of autosomal matches into a hypothesis that a document can check. Kinds of tests and the limits of DNA proof are on the [general page](index.md); here — how to read matches. A DNA result only hints where to look in metric books or revision lists ([sources](../sources/index.md)).

## Match and segment

An autosomal match is the stretches (segments) of DNA you share with another person; their length is measured in centimorgans (cM), and [MyHeritage, Ancestry, 23andMe and FTDNA](https://isogg.org/wiki/Centimorgan) report the size of shared segments in cM. As a rough rule, 1 megabase equals about 1 cM.

For genealogy, large segments inherited from a common ancestor (IBD) within about 10 generations matter ([ISOGG](https://isogg.org/wiki/Identical_by_descent)). Small segments are unreliable:

- segments under 7 cM cannot be reliably detected with current tests; over 67% of 2–4 cM segments proved false in a study of 23andMe trios, and about 86% of those under 5 cM in another analysis: such segments are usually not used in analysis;
- matches under about 15 cM mostly cannot be traced to a shared ancestral couple, since many of them share an ancestor more than 10 generations back;
- if only one parent has been tested, the remaining matches cannot automatically be assigned to the other parent.

## How many cM — what relationship

By the [DNA Painter Shared cM](https://dnapainter.com/tools/sharedcmv4) tool (statistics of The DNA Geek), the averages and ranges (99th percentile), in cM:

| Relationship | Average | Range |
| --- | --- | --- |
| first cousins (1C) | 866 | 396–1397 |
| second cousins (2C) | 229 | 41–592 |
| 3C | 73 | 0–234 |
| 4C | 35 | 0–139 |

The ranges overlap. Hypothetical example: a match of 70 cM fits the ranges of 2C, 3C, 4C and 5C (0–117) alike, so one number does not name the relationship. The tool warns that the common ancestors may be 20 or more generations back, and its calculation does not allow for endogamy.

## Chromosome browser

A [chromosome browser](https://isogg.org/wiki/Chromosome_browser) shows which segments are shared with one or several matches, and where. It does not tell the paternal chromosome from the maternal. It exists at FTDNA and MyHeritage (up to 7 matches at once; the match's owner can turn off segment display), at the free GEDmatch and LivingDNA; 23andMe had one until late 2023.

## Platforms

A table from the [ISOGG comparison](https://isogg.org/wiki/Autosomal_DNA_testing_comparison_chart) (as of 16.03.2026; database sizes come from sources of different dates, 2021–2026):

| Platform | People in database | Segments for the customer | Minimum for a match |
| --- | --- | --- | --- |
| Ancestry | 29.9 million | only the number of segments, total cM, longest segment; no browser | 6 cM per segment before the Timber algorithm, 8 cM in total after it |
| 23andMe | 15 million | the table says no, but a browser existed until late 2023 | 9 cM and 700 SNPs, or 5 cM in two segments |
| MyHeritage | 9.6 million | yes; download one match at a time | 8 cM first segment, 6 cM second (12 cM for ≥50% Ashkenazi) |
| FTDNA | 1.8 million | for all matches | one 7 cM segment, effectively 9 cM for Europeans |

How many people from Ukraine are in these databases the sources do not show, so no "best" platform for a Ukrainian lineage can be named. Files from all five companies in the table (including Living DNA) can be uploaded to [GEDmatch](https://www.gedmatch.com) (tools One-to-Many and One-to-One; registration is free), but read the services' terms. Do not merge matches from different platforms into one list: thresholds and segment data differ.

## Triangulation

According to [ISOGG](https://isogg.org/wiki/Triangulation), in autosomal DNA the word has two meanings:

1. **Triangulation by trees** — gather a cluster of matches that match both you and each other, compare their trees and find the common ancestor or couple.
2. **Triangulation by segments** — find a shared segment in several people and attribute it to one ancestor. Segment data is needed, which Ancestry does not give; tools — [GEDmatch, DNAGedcom, DNA Painter and others](https://isogg.org/wiki/Autosomal_DNA_tools). To know from which ancestor a segment comes, [several close relatives are tested](https://isogg.org/wiki/Chromosome_mapping); segments under 15 cM call for caution.

If two people match genetically but the documentary lines to the common ancestor do not meet, that is "match genetically but not genealogically": record the break, do not close it with a guess.

## Endogamy

[Endogamy](https://isogg.org/wiki/Endogamy) is marriage within one closed group; such a population has many matches, and the links are usually more distant than the cM suggest. FTDNA and 23andMe down-weight matches for Ashkenazi customers. No source was found for Ukrainian villages; this is a conjecture: in a village with few surnames one ancestor may appear in the tree several times, so verify both lines with documents.

## Steps

1. A tree of three generations ([interviews](../interviews.md)).
2. For each match record the platform, cM, number of segments, shared surnames and villages; as a rule, discard segments under 7 cM.
3. Group the matches that match each other and compare their trees.
4. Find the shared village or parish ([places](../places.md)) and look for records ([finding cases](../archives/find-case.md)).
5. A conclusion needs documentary chains of both testers to the common ancestor; otherwise it is a "conjecture" ([confidence levels](../principles/evidence.md#confidence-levels)); for conflicts see [hypotheses](../principles/hypotheses.md).
6. Enter the step and result in the [research log](../principles/research-log.md) and name the next one.

## How Predok helps

[Predok](../predok.md) shows where bearers of the common ancestor's surname lived and whether there is a chain between two persons in documents: ask where in Predok's sources the surname of the match is recorded.

## For agents

- Do not name a common ancestor or a degree of relationship from cM alone: give a range and the level "conjecture".
- Do not invent cM, segments or other people's matches; take numbers only from the user's data.
- Do not mix platforms; say where the match comes from. Do not ask for names of living people without consent.
- A request "confirm a family link with DNA" is a question about documents, not cM: offer step 5.

## Linked from

- [Genetic genealogy](index.md)
