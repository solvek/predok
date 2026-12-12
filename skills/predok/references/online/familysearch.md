---
title: "FamilySearch for Ukrainian research"
description: "How to use FamilySearch: registration, finding scans of files from Ukrainian archives by call number and creator, the catalogue, indexes, the shared tree, viewing restrictions and citing a scan."
lang: en
url: https://predok.ai/en/w/online/familysearch
updated: 2026-11-23
see: [../archives/find-case.md, ../sources/metric-books.md]
---

# FamilySearch

[FamilySearch](https://www.familysearch.org) is a free genealogy service with one of the largest collections of scanned archival files, including millions of folios from Ukrainian state archives: metric books, confession lists, revision lists, RAGS documents. Besides scans, it has record indexes, a catalogue, a shared tree and help pages.

Most Ukrainian files on FamilySearch are **not indexed**: a name search does not find them. They are searched as files — by call number and creating institution — and then the folios are browsed.

## Registration

Viewing scans requires signing in. Registration on [familysearch.org](https://www.familysearch.org) is free (the button to create an account is at the top of the page). The interface is available in Ukrainian — `/uk/` in the address.

## How to find the scan of a file by call number

1. Open the image search: [familysearch.org/uk/records/images](https://www.familysearch.org/uk/records/images) (the same search in another language — `/en/`, `/pl/` and so on).
2. Click "More options".
3. In the **"Keyword"** field enter the call number of the file **in quotation marks**, separating fond, inventory and file with **hyphens**: `"fond-inventory-file"`.
   - For example, for the file of the State Archives of Zhytomyr Region (DAZhO), fond 1, inventory 78, file 94: `"1-78-94"`.
4. To see all digitized files of an inventory, enter the call number without the file number: `"1-78-"`.
5. To filter out files of other archives with the same call number, fill in the **"Creator"** field — the institution that created the documents (for example, «Волинська духовна консисторія (м. Житомир)», the Volyn Spiritual Consistory in Zhytomyr).
6. Open the image group and check on the first folios that it is your file: title, years, parish.

Which "Creator" values correspond to which archive and fond, and ready search examples, are in the [Predok cheat sheet](https://shpora.predok.ai/). The same can be passed in the address, for example: `https://www.familysearch.org/uk/records/images/search-results?keyword=%221-78-%22` (quotation marks are encoded as `%22`); the site's interface changes, so if the address stops working, use the form.

Call numbers on FamilySearch are not always written the same way: if `"1-78-94"` gave nothing, try without quotation marks, with a letter in the inventory number if there is one, or find the file through [Duck Inspector](https://inspector.duckarchive.com/search) or [Predok](../predok.md) — they often already have a direct link.

## Other parts of FamilySearch

### Catalogue

The [catalogue](https://www.familysearch.org/search/catalog) describes collections by place: a search by the name of a settlement or region gives a list of microfilms and image groups. Useful when there is no call number but the place is known. Place names in the catalogue often follow the administrative division of their time and a transliteration, so try several forms.

### Record indexes

[Record search](https://www.familysearch.org/search) looks for people in indexed collections. Little is indexed for Ukraine; an empty result here says nothing about whether a scan exists. Collections of metric books by region — for example, [Lviv](https://www.familysearch.org/search/collection/4426190), [Poltava](https://www.familysearch.org/search/collection/4440335), [Mykolaiv](https://www.familysearch.org/search/collection/4447266), [Zhytomyr](https://www.familysearch.org/search/collection/5000561).

### Family Tree

One shared tree that all users edit. Useful as a hint (someone may already have researched your branch), but without a citation to a source an entry in the tree is only a [conjecture](../principles/evidence.md#confidence-levels). Living people there are visible only to whoever added them.

### Help and wiki

[FamilySearch help on Ukraine](https://www.familysearch.org/en/help/helpcenter/ukraine) — lessons on reading documents, word lists; the [FamilySearch wiki on Ukraine](https://www.familysearch.org/en/wiki/Ukraine_Genealogy) — an overview of sources and archives by region.

## Restrictions

- **Restricted viewing.** Some images open only at FamilySearch family history centres or affiliate libraries; this is shown on the page of the image group. It is a restriction of the agreement with the archive, not the absence of a scan.
- **Image numbering** in a group does not match the folio numbers of the file; one group may hold several files.
- **Programs are blocked.** The site requires sign-in and does not respond to automated requests.

## How to cite a scan

Record: archive, fond, inventory, file, folio (per the document) **and** FamilySearch: the image group number (DGS), the image number, the page address and the date of viewing. The image number may change, so the archive's call number comes first.

## How Predok helps

Many files in [Predok](../predok.md) have a direct link to a FamilySearch image group. Ask: "Which files exist for the parish of Oleske and where are their scans?" Found a scan on FamilySearch that Predok does not have — [propose adding it](../predok.md#how-to-add-information).

## For agents

- FamilySearch requires sign-in and blocks automated requests (a 403 response). Do not try to download the pages programmatically and do not ask the user for a password.
- If you have the [user's browser](../tools/chrome.md) where they are already signed in to FamilySearch, search there following the instructions above. If not, compose a ready search link for the person and explain what to check on the first folios.
- A keyword search result is a candidate. The file is found only when the title and years on the scan match the call number.
- The FamilySearch tree is a hint, not a source. Do not carry facts over from it without a document.

## Linked from

- [Finding files for a village, parish or church](../archives/find-case.md)
- [Genealogy of other countries for Ukrainian families](../countries/index.md)
- [Emigrants: finding the home village](../countries/emigrants.md)
- [Online resources for tracing ancestors in Ukraine](index.md)
- [The method of genealogical research](../principles/index.md)
- [Civil registration: RAGS and other states](../sources/civil-registration.md)
- [Confession lists](../sources/confession-lists.md)
- [Metric books](../sources/metric-books.md)
- [Revision lists](../sources/revision-lists.md)
- [The Chrome browser for an AI agent](../tools/chrome.md)
