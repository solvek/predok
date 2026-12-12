---
title: "Example: namesakes in one parish from Predok data"
description: "A real worked example: several men with the same given name and surname live in one village, and there are dozens of records about their children. Read it to see how to tell namesakes apart by patronymic and wife, test for impossibility and avoid merging two people into one."
lang: en
url: https://predok.ai/en/w/principles/case-namesakes
updated: 2026-11-23
regions: [center-south]
confessions: [orthodox]
records: [metric-books]
places: [P2031]
see: [identity.md, hypotheses.md]
---

# Example: namesakes in one parish

A real example from [Predok](../predok.md) data: the cards are open on the site and the records are named by file call number, folio and act number. It applies the method of [identifying persons](identity.md) to real records and is not a ready-made pedigree: the conclusions are only "probable", because the scans of the files were not viewed here and the index may be wrong.

## When to read

You found a record in a village about a child of a man with the name and surname you need, and you want to know whether he is your ancestor or one of his namesakes. The list of features and the impossibility rules are in [namesakes and identifying persons](identity.md), the levels in the [proof standard](proof-standard/index.md).

## Starting information and the question

[Politanky](https://predok.ai/e/P2031) (now Vinnytsia oblast): the parish of St Michael's church. The metric books 1883–1895 and 1896–1900 are files of the State Archives of Vinnytsia Oblast 904/26/73 and 904/26/139; the index is on [Koreni](https://koreni.org.ua/DAViO-904-26-73/1/). Among 87 births of 1883–1899 with a father named Malykhatka there are about 30 different pairs "given name + patronymic" (32 by spelling in the index, some of them variants of one name). The commonest is Vasyl, and in the records he is "Vasilii Malykhatka" with no features other than the patronymic and the wife's name.

**Question:** is this one Vasyl Malykhatka or several, and is the Vasyl Matfeiev who has children by two women one man?

## Steps

1. **Collect all the records.** Query: father Vasyl, surname Malykhatka, Politanky, 1883–1899. Predok gives 11 births; in one the father's name is illegible ("V…ii").
2. **Build a table of features** (every mention in Predok is a separate person, and there is no merging between records):

| Patronymic | Wife | Children (year, record) | Godparents with the same patronymic |
| --- | --- | --- | --- |
| Matfeiev | Daria Yevfimova | [1885](https://predok.ai/e/E78858), [1887](https://predok.ai/e/E79097), [1888](https://predok.ai/e/E79252), [1890](https://predok.ai/e/E79587) (father's name illegible) | — |
| Matfeiev | Kseniia Ilarionova | [1894](https://predok.ai/e/E80147), [1896](https://predok.ai/e/E73973), [1898](https://predok.ai/e/E74141) | Yakiv Ilarionov Malykhatka (1894, 1896) |
| Kyrylov | Afanasiia Avhustynova | [1893](https://predok.ai/e/E79892), [1895](https://predok.ai/e/E80230), [1897](https://predok.ai/e/E74031) | Yosyp Kyrylov Malykhatka (1893); Ivan Avhustynov Doskoch (1895, another surname) |
| Petrov | Anna Petrova | [1887](https://predok.ai/e/E79092) | — |

3. **Tell them apart by the strong features.** Patronymic and wife divide the records into three groups whose wives' names do not overlap. A godparent with the same patronymic as the father or the wife only hints at kinship: a **conjecture**, not proof.

## Impossibility test

- **Petrov or Matfeiev?** On [7 November 1887](https://predok.ai/e/E79092) a child was born to Vasyl Petrov and Anna, and on [6 December 1887](https://predok.ai/e/E79097) to Vasyl Matfeiev and Daria; both acts are on the same folio 165 (acts 72 and 77). One man could not be in two families with different wives within a month, so these are **different men**: **probable**, because the index does not rule out a scribe's or indexer's error.
- **One Matfeiev or two?** [Daria died on 12 January 1893](https://predok.ai/e/E79942), and [Vasyl Matfeiev married Kseniia on 2 May 1893](https://predok.ai/e/E79941). Daria's children are of 1885–1890, Kseniia's of 1894–1898: no overlap. A marriage less than four months after Daria's death makes the two Matfeievs one widower: **probable**. Predok has nine more births of 1900–1918 to Vasyl Matfeiev and Kseniia, the last on [8 May 1918](https://predok.ai/e/E77084) (two children were born on 5 October 1914: [one](https://predok.ai/e/E76704), [the other](https://predok.ai/e/E76705)): this strengthens the link to the death of 1919 but does not prove it. A second Matfeiev namesake with the same history cannot be excluded.
- **Soft discrepancies.** At the 1893 marriage Vasyl is 44, in the [death record of 17 February 1919](https://predok.ai/e/E75899) he is 60: a difference of about ten years. In Daria's death record she is 23, yet her first child was born when she would have been 15–16. Such discrepancies are a reason to open the scan, not to split a person: a **conflict**, possibly a mistake in the age. Reading "V…ii" (1890) as the same Vasyl Matfeiev, by the patronymic and the wife: **probable**.
- **Kyrylov.** Predok has the [marriage of Vasyl Kyrylov and Afanasiia Avhustynova on 11 October 1887](https://predok.ai/e/E79112) (folio 169, act 14; he is 23, she is "Doskoch" in the record) and [his death on 26 December 1919](https://predok.ai/e/E75961) (file 904/26/196, folio 161; aged 55). The wife is the same as in the records of the children of 1893–1897, and the ages agree (born about 1864): **probable**, one person. The godfather of 1895, Ivan Avhustynov Doskoch, bears the patronymic and the maiden surname of Afanasiia: possibly her brother — a **conjecture**.
- **Absent.** There are no marriage or death records of Vasyl Petrov in Predok; this is only "not found in this index" ([research log](research-log.md)).

## Conclusion

- The Vasyl Malykhatkas with the patronymics Matfeiev, Kyrylov and Petrov are three different men: Matfeiev and Petrov — **probable**; Kyrylov is set apart by another wife and patronymic, and his marriage and death in Predok agree with the children and the ages — **probable**.
- Vasyl Matfeiev, the father of the children of 1885–1898, is one person who was widowed in 1893 and married again: **probable**; the age in the records of 1893 and 1919 is a **conflict**.
- Yakiv Ilarionov Malykhatka is Kseniia's brother: **conjecture**.

Do not build a whole family tree from this: identity is **not established** until the scans of the acts of 1885–1898, the 1893 marriage and the 1919 death are compared with the index.

## What next

- Open the scans of the files 904/26/73 (folios 165, 169, 251, 339, 341, 378), 904/26/139 (folios 37, 70) and 904/26/196 (folios 152, 161), read the ages of Vasyl and Daria, the "V…ii" of 1890 and the patronymics.
- Look for the birth of Vasyl Matfeiev: the ages at the marriage and at death give two birth years (about 1848 and 1858), and the birth record will show which is right.
- Enter the searches, the empty ones too, in the [log](research-log.md); work through similar pairs of namesakes in this village (Hryhorii, Martyn, Semen) the same way.

## How Predok helps

Ask: "Show all births of 1883–1899 in Politanky where the father is Vasyl Malykhatka, with patronymic, wife and godparents." Predok replies with cards that carry the file call number, folio and act; you build the table of features.

## For agents

- Do not merge mentions on a name match: show the table of features (patronymic, wife, years, godparents) and what is missing.
- An age from the index is approximate: a difference of a few years does not split a person, ten years is a reason to open the scan.
- A person decides identity; you name the feature that would prove it and the record where to look for it.

## Linked from

- [The method of genealogical research](index.md)
- [Namesakes and identifying persons](identity.md)
