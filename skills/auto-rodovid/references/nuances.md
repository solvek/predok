# Nuances met in practice

Every point is a mistake or a find from a real run; the names in the examples
are invented. Write new ones into `nuances.md` of the research folder, not
here: this file is replaced when the plugin is updated.

## Searching in Predok

- **Give a place or a source.** A search by a common surname alone is slow and
  may be cut off: use `people` with `place` or `source`.
- **Try every form of a surname.** An index may have «Юхимчук» where the scan
  has «Юхимукъ», and a search for «Юфимук» finds neither. ф/х, и/і, -ук/-чук/-юк
  and a dropped ending are the usual differences.
- **Given name and patronymic may be swapped.** A scribe wrote Stepan son of
  Danylo as «Данило Степановъ». Search by surname and village without the given
  name too, and compare the wife and children.
- **A similar name is not always the same name.** If the wife, children and
  neighbours match, it is probably one person, but two different names (not two
  forms of one) stay in the record as a discrepancy.
- **Wives and children in confession lists have no surname.** Search by the
  household, not by the person.
- **A short source may have a fuller one behind it.** Follow records that came
  from a genealogical table to the table: it may link the scan of every record.
- **A table and the database loaded from it are one source,** not two
  independent confirmations.

## Places

- **A village has several names.** If the modern one gives nothing, take the
  names of the period from the `place` card and search by each.
- **The family may have lived in the next village of the parish.** Search the
  whole parish.
- **A parish changes its church.** After a new church is consecrated the same
  village stands under another one, and in Predok these are two places.

## Files and scans

- **The archive code decides everything.** In Supriaha the State Archive of
  Volyn Oblast is `ДАВоО` and of Zhytomyr Oblast `ДАЖО`; the code `ДАВО` finds
  nothing from Volyn and looks like "there is none".
- **Read the title page of the file.** What a list calls the main revision may
  be a supplementary one of another year.
- **Look for an open copy before asking for a FamilySearch sign-in.** `sources`
  in Predok shows the links; some files are on Wikimedia Commons as a PDF. The
  preview there is small: ask for a larger page image (`page<N>-3840px` in the
  address of the page image).
- **Frame numbers differ** between FamilySearch, a PDF and the sheet's own
  numbering. Always write whose number it is.
- **An empty answer of a command is not "there is none".** A catalogue may be
  silent because the request failed or its index does not cover the region.
  Check with a file you know exists; send requests to one site one after
  another, not in parallel.

## Machine text

- **Look at every voice.** Several models read one line and are wrong in
  different places; two mangled readings together often give the surname.
- **Ages and numbers come from the scan only.** The machine gives 71 where the
  scan has 21, and on that depends whether the man can be the father.
- **Search by the whole household:** wife, children and neighbours are more
  reliable than one surname.

## Ages and dates

- Ages in confession lists drift by several years. When the whole household
  matches, this is a discrepancy, not another person.
- A date of baptism outweighs an age in a confession list.

## People

- **Compare the godparents of two families on the scan.** The full record
  ("Mariia Petrova, wife of Hryhorii N") may show a direct ancestor, where a
  ready table has only a name and a surname, or a wrong year.
- **Relationship by marriage is not a common ancestor.** A marriage between two
  families shows where to look and proves no blood relationship.

## Metric books

- **Marriages of a brother or sister give the grandfather.** The father may
  stand there with his patronymic: "Pavlo, son of Tymofii Ivanovych".
- **A bride's surname at her second marriage is that of her first husband.**
  Her own is in the record of the first marriage.
- **Godparents and witnesses** support that it is the same family, but do not
  prove the kinship.
- **Check a contradictory patronymic** on several children, and look for a
  namesake in the parish: there may really be two men.
- **A missing sheet** shows in a gap in the record numbers. Log the gap.
- **The month** often stands on the previous page. Check the year against the
  yearly total («Итого»).
- **The years in the title of a file** may be wrong: look through to the last frame.
- **Similar surnames in cursive** (Гнатюк and Гнатчук): enlarge the line.
- **Forms of one name:** Church Slavonic, official and spoken — Параскева and
  Параска, Іларіон and Ларіон, Ксенія and Оксана; a patronymic with -ів/-ов or
  with -ович.

## Private and museum collections

- A local museum may hold books that the state archive lacks.
- If a link to a shared folder does not open, search for the folder by its
  name: it may have been moved. Do not ask a stranger for access in the
  person's name; tell the person whom to ask.

## Nyshporka

- **A file is registered first, then queued, then read.** Take the exact
  commands from its own skills.
- **Without a graphics card** a thousand pages take most of a day. The queue
  survives the end of the conversation: log what is in it, and check it at the
  start of the next one.
- **Hand over nothing by default.** Queueing a file with the option to share
  sends the text to Supriaha when it is read: use it only on the person's yes.
- **Choose the script by the pages, not by the region:** a parish that kept
  books in Russian before 1918 may have kept them in Polish in the 1920s, and
  then the Latin model is needed.

## Imennyk

- **Do not copy scans:** let the case point to the folder where they already lie.
- **The keys of people** are unique within one reading.
- **A doubt about a surname** needs a surname filled in. If the word was not
  read at all, leave the field empty and add a note.
- **Text hidden in the binding** is not completed without marking a doubt.

## Confidence chart

- In `src` the fields `own` and `kid` are lists, not strings.
- Save the data to a file before calling `fan_chart`: after a format error you
  would have to build them again.
