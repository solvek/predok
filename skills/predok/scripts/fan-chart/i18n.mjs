// Texts of the fan chart page (`chart`), of the data builder (`build`) and of the weighing report (`report`).
// The page functions are serialised into the HTML with `serialise`, so they must be self-contained.
// Add a language by adding a key to each of the three tables; `uk`, `en` and `pl` exist.

export const chart = {
  uk: {
    title: "Достовірність родоводу",
    aria: "Віялова діаграма достовірності гілок родоводу",
    ariaSq: "Прямокутна діаграма достовірності гілок родоводу",
    ariaTree: "Дерево предків із достовірністю гілок родоводу",
    viewGroup: "Вигляд діаграми",
    viewFan: "Віяло",
    viewSq: "Прямокутник",
    viewTree: "Дерево",
    colRoot: "Центр",
    modeChain: "Ланцюг до центру",
    modeLink: "Окремий зв'язок",
    gen: ["", "батьки", "діди", "прадіди", "прапрадіди", "3× прадіди"],
    levels: {
      3: "підтверджено",
      2: "ймовірно",
      1: "припущення",
      0: "немає твердження",
    },
    states: { disputed: "суперечність", ambiguous: "неоднозначність" },
    counters: "лічильники",
    about: "бл.",
    born: "нар.",
    died: "пом.",
    navHint: "Клік по людині робить її центром діаграми.",
    home: "Повернутись до основної особи",
    mainPerson: "Основна особа дослідження",
    centre: "Центр діаграми",
    linkToChild: "Зв'язок з дитиною",
    weakestLink: "Найслабша ланка",
    allConfirmed: "усі ланки підтверджено",
    probability: "Імовірність цієї версії",
    range: "діапазон",
    weighed: "зважування",
    switchedBy: "перемикає значок ⇄",
    clickCentre: "Клік — зробити центром діаграми",
    switchLabel: "Перемкнути кандидата",
    clickSources: "Клік — у центр і показати джерела",
    srcTitle: "Джерела",
    srcAll: "Усі",
    srcScans: "Лише зі сканами",
    srcOwn: "Про саму особу",
    srcKid: "У записах дітей",
    srcNone: "У дереві немає цитат, прив'язаних до цієї особи.",
    kidChip: "дитина",
    kidTitle: "Запис дитини, де людина — батько чи мати",
    sheet: "арк.",
    expand: "Клік — розгорнути",
    footSrc:
      "Панель «Джерела» показує всі цитати про людину в центрі діаграми: її власні записи (народження, шлюб, смерть, ім'я, походження) " +
      "і записи дітей, де вона названа батьком чи матір'ю, з посиланнями на картку запису й скани. ",
    foot:
      "Вигляд перемикається: віяло, дерево предків (рамки, з'єднані лініями від дитини до батьків) або прямокутник (покоління колонками зліва направо). " +
      "У дереві лінія показує сам зв'язок з дитиною: суцільна — підтверджено чи ймовірно, штрихова — припущення, крапкова — немає твердження. " +
      "Клік по людині робить її центром діаграми; клік по центру — на покоління вниз; кнопка «⌂» повертає до основної особи. " +
      "Роки життя — з подій народження й смерті; «~» — приблизний рік, без років — даних немає. " +
      "Рівні: підтверджено (два незалежні документи), ймовірно, припущення. Оранжевий — суперечність записів; " +
      "жовтий — неоднозначність (кілька кандидатів); колір стану замінює колір рівня, рівень тоді видно в підказці. " +
      "Кандидатів перемикає значок ⇄ на розвилці або кнопки над діаграмою. " +
      "Відсотки — імовірність версії за зваженими аргументами; це суб'єктивна оцінка з широким діапазоном, не доказ.",
    fn: {
      forkOf: (who) => `Розвилка — яка саме «${who}»:`,
      sub: (date, name, gens, f, m) =>
        `Стан на ${date}. Центр — ${name}` +
        (gens
          ? `; назовні — ${gens}. Ліва половина — лінія батька${f ? " (" + f + ")" : ""}, права — лінія матері${m ? " (" + m + ")" : ""}.`
          : "; предків у дереві немає."),
      subSq: (date, name, gens, f, m) =>
        `Стан на ${date}. Центр — ${name}` +
        (gens
          ? `; праворуч — ${gens}. Верхня половина — лінія батька${f ? " (" + f + ")" : ""}, нижня — лінія матері${m ? " (" + m + ")" : ""}.`
          : "; предків у дереві немає."),
      switchTitle: (who) =>
        `Перемкнути кандидата: яка саме «${who}» (з іншими батьками й датами)`,
      clickDown: (name) => `Клік — на покоління вниз (${name})`,
      weakest: (name) => `${name} → батьки`,
      chainTo: (name) => `Ланцюг до центру (${name})`,
      srcCount: (n, sc) =>
        n ? `цитат: ${n}, зі сканом: ${sc}` : "цитат немає",
    },
  },
  en: {
    title: "Confidence of the family tree",
    aria: "Fan chart of the confidence of the branches of the family tree",
    ariaSq:
      "Rectangular chart of the confidence of the branches of the family tree",
    ariaTree:
      "Pedigree chart of the confidence of the branches of the family tree",
    viewGroup: "Chart view",
    viewFan: "Fan",
    viewSq: "Rectangle",
    viewTree: "Pedigree",
    colRoot: "Centre",
    modeChain: "Chain to the centre",
    modeLink: "Single link",
    gen: [
      "",
      "parents",
      "grandparents",
      "great-grandparents",
      "2× great-grandparents",
      "3× great-grandparents",
    ],
    levels: {
      3: "confirmed",
      2: "probable",
      1: "conjecture",
      0: "no assertion",
    },
    states: { disputed: "conflict", ambiguous: "ambiguity" },
    counters: "counters",
    about: "abt",
    born: "b.",
    died: "d.",
    navHint: "Click a person to make them the centre of the chart.",
    home: "Back to the main person",
    mainPerson: "Main person of the research",
    centre: "Centre of the chart",
    linkToChild: "Link to the child",
    weakestLink: "Weakest link",
    allConfirmed: "every link is confirmed",
    probability: "Probability of this version",
    range: "range",
    weighed: "weighed",
    switchedBy: "switched by the ⇄ mark",
    clickCentre: "Click to make this person the centre",
    switchLabel: "Switch the candidate",
    clickSources: "Click to centre and show the sources",
    srcTitle: "Sources",
    srcAll: "All",
    srcScans: "With scans only",
    srcOwn: "About the person",
    srcKid: "In the children's records",
    srcNone: "The tree has no citations tied to this person.",
    kidChip: "child",
    kidTitle: "A child's record naming this person as a parent",
    sheet: "f.",
    expand: "Click to expand",
    footSrc:
      "The “Sources” panel lists every citation about the person in the centre: their own records (birth, marriage, death, name, parentage) " +
      "and the children's records naming them as a parent, with links to the record card and the scans. ",
    foot:
      "Switch the view: a fan, a pedigree (boxes joined by lines from a child to the parents) or a rectangle (generations in columns from left to right). " +
      "In the pedigree a line shows the link to the child by itself: solid when confirmed or probable, dashed for a conjecture, dotted with no assertion. " +
      "Click a person to make them the centre; click the centre to go one generation down; the “⌂” button returns to the main person. " +
      "Life years come from birth and death events; “~” is an approximate year, no years means no data. " +
      "Levels: confirmed (two independent documents), probable, conjecture. Orange marks a conflict between records; " +
      "yellow an ambiguity (several candidates); the colour of a state replaces the colour of the level, which the tooltip then shows. " +
      "Switch the candidates with the ⇄ mark on the fork or with the buttons above the chart. " +
      "Percentages are the probability of a version from the weighed arguments; a subjective estimate with a wide range, not proof.",
    fn: {
      forkOf: (who) => `Fork — which “${who}”:`,
      sub: (date, name, gens, f, m) =>
        `As of ${date}. Centre — ${name}` +
        (gens
          ? `; outwards — ${gens}. The left half is the father's line${f ? " (" + f + ")" : ""}, the right half the mother's${m ? " (" + m + ")" : ""}.`
          : "; the tree has no ancestors for this person."),
      subSq: (date, name, gens, f, m) =>
        `As of ${date}. Centre — ${name}` +
        (gens
          ? `; to the right — ${gens}. The upper half is the father's line${f ? " (" + f + ")" : ""}, the lower half the mother's${m ? " (" + m + ")" : ""}.`
          : "; the tree has no ancestors for this person."),
      switchTitle: (who) =>
        `Switch the candidate: which “${who}” (with other parents and dates)`,
      clickDown: (name) => `Click to go one generation down (${name})`,
      weakest: (name) => `${name} → parents`,
      chainTo: (name) => `Chain to the centre (${name})`,
      srcCount: (n, sc) =>
        n ? `${n} citations, ${sc} with a scan` : "no citations",
    },
  },
  pl: {
    title: "Wiarygodność rodowodu",
    aria: "Wachlarzowy wykres wiarygodności gałęzi rodowodu",
    ariaSq: "Prostokątny wykres wiarygodności gałęzi rodowodu",
    ariaTree: "Drzewo przodków z wiarygodnością gałęzi rodowodu",
    viewGroup: "Widok wykresu",
    viewFan: "Wachlarz",
    viewSq: "Prostokąt",
    viewTree: "Drzewo",
    colRoot: "Środek",
    modeChain: "Łańcuch do środka",
    modeLink: "Pojedynczy związek",
    gen: [
      "",
      "rodzice",
      "dziadkowie",
      "pradziadkowie",
      "prapradziadkowie",
      "3× pradziadkowie",
    ],
    levels: {
      3: "potwierdzone",
      2: "prawdopodobne",
      1: "przypuszczenie",
      0: "brak twierdzenia",
    },
    states: { disputed: "sprzeczność", ambiguous: "niejednoznaczność" },
    counters: "liczniki",
    about: "ok.",
    born: "ur.",
    died: "zm.",
    navHint: "Kliknięcie osoby czyni ją środkiem wykresu.",
    home: "Wróć do osoby głównej",
    mainPerson: "Osoba główna badania",
    centre: "Środek wykresu",
    linkToChild: "Związek z dzieckiem",
    weakestLink: "Najsłabsze ogniwo",
    allConfirmed: "wszystkie ogniwa potwierdzone",
    probability: "Prawdopodobieństwo tej wersji",
    range: "przedział",
    weighed: "ważenie",
    switchedBy: "przełącza znaczek ⇄",
    clickCentre: "Kliknij, aby uczynić środkiem wykresu",
    switchLabel: "Przełącz kandydata",
    clickSources: "Kliknij, aby przenieść do środka i pokazać źródła",
    srcTitle: "Źródła",
    srcAll: "Wszystkie",
    srcScans: "Tylko ze skanami",
    srcOwn: "O samej osobie",
    srcKid: "We wpisach dzieci",
    srcNone: "Drzewo nie ma cytowań przypisanych do tej osoby.",
    kidChip: "dziecko",
    kidTitle: "Wpis dziecka, w którym ta osoba jest ojcem lub matką",
    sheet: "k.",
    expand: "Kliknij, aby rozwinąć",
    footSrc:
      "Panel „Źródła” pokazuje wszystkie cytowania o osobie w środku wykresu: jej własne wpisy (urodzenie, ślub, zgon, imię, pochodzenie) " +
      "i wpisy dzieci, w których nazwano ją ojcem lub matką, z linkami do karty wpisu i do skanów. ",
    foot:
      "Widok można przełączyć: wachlarz, drzewo przodków (ramki połączone liniami od dziecka do rodziców) albo prostokąt (pokolenia w kolumnach od lewej do prawej). " +
      "W drzewie linia pokazuje samo powiązanie z dzieckiem: ciągła — potwierdzone lub prawdopodobne, kreskowana — przypuszczenie, kropkowana — brak twierdzenia. " +
      "Kliknięcie osoby czyni ją środkiem wykresu; kliknięcie środka — o pokolenie w dół; przycisk „⌂” wraca do osoby głównej. " +
      "Lata życia pochodzą ze zdarzeń urodzenia i zgonu; „~” to rok przybliżony, brak lat — brak danych. " +
      "Poziomy: potwierdzone (dwa niezależne dokumenty), prawdopodobne, przypuszczenie. Pomarańczowy — sprzeczność wpisów; " +
      "żółty — niejednoznaczność (kilku kandydatów); kolor stanu zastępuje kolor poziomu, a poziom widać wtedy w podpowiedzi. " +
      "Kandydatów przełącza znaczek ⇄ na rozwidleniu lub przyciski nad wykresem. " +
      "Odsetki to prawdopodobieństwo wersji według zważonych argumentów; to subiektywna ocena z szerokim przedziałem, a nie dowód.",
    fn: {
      forkOf: (who) => `Rozwidlenie — która to „${who}”:`,
      sub: (date, name, gens, f, m) =>
        `Stan na ${date}. Środek — ${name}` +
        (gens
          ? `; na zewnątrz — ${gens}. Lewa połowa to linia ojca${f ? " (" + f + ")" : ""}, prawa — linia matki${m ? " (" + m + ")" : ""}.`
          : "; drzewo nie ma przodków tej osoby."),
      subSq: (date, name, gens, f, m) =>
        `Stan na ${date}. Środek — ${name}` +
        (gens
          ? `; po prawej — ${gens}. Górna połowa to linia ojca${f ? " (" + f + ")" : ""}, dolna — linia matki${m ? " (" + m + ")" : ""}.`
          : "; drzewo nie ma przodków tej osoby."),
      switchTitle: (who) =>
        `Przełącz kandydata: która to „${who}” (z innymi rodzicami i datami)`,
      clickDown: (name) => `Kliknij, aby zejść o pokolenie w dół (${name})`,
      weakest: (name) => `${name} → rodzice`,
      chainTo: (name) => `Łańcuch do środka (${name})`,
      srcCount: (n, sc) =>
        n ? `cytowań: ${n}, ze skanem: ${sc}` : "brak cytowań",
    },
  },
};

export const build = {
  uk: {
    noAssertion: "Немає твердження",
    alt: "Альтернатива: ",
    doubtful:
      "Особа під сумнівом: є кілька кандидатів (розвилка на цій особі). ",
    shared: (label, note) =>
      `Спільний предок показаної й альтернативної гілки (${label}), тож неоднозначність його не стосується; рівень — слабший із двох шляхів. ${note}`,
    summary: (rows, forks, cits, out) =>
      `${rows} осіб, розвилок: ${forks}, цитат: ${cits} -> ${out}`,
    events: { birth: "народження", death: "смерть", marriage: "шлюб" },
    props: { name: "ім'я", date: "дата", type: "зв'язок", place: "місце" },
    claim: "твердження",
    origin: "походження",
    relation: "зв'язок",
    note: "примітка",
    links: {
      predok: "Предок",
      agad: "Скан AGAD",
      scan: "Скан",
      fs: "FamilySearch",
      other: "Посилання",
    },
  },
  en: {
    noAssertion: "No assertion",
    alt: "Alternative: ",
    doubtful:
      "The person is in doubt: there are several candidates (a fork on this person). ",
    shared: (label, note) =>
      `Common ancestor of the shown and the alternative branch (${label}), so the ambiguity does not apply to them; the level is the weaker of the two paths. ${note}`,
    summary: (rows, forks, cits, out) =>
      `${rows} persons, forks: ${forks}, citations: ${cits} -> ${out}`,
    events: { birth: "birth", death: "death", marriage: "marriage" },
    props: { name: "name", date: "date", type: "relationship", place: "place" },
    claim: "statement",
    origin: "parentage",
    relation: "relationship",
    note: "note",
    links: {
      predok: "Predok",
      agad: "AGAD scan",
      scan: "Scan",
      fs: "FamilySearch",
      other: "Link",
    },
  },
  pl: {
    noAssertion: "Brak twierdzenia",
    alt: "Alternatywa: ",
    doubtful:
      "Osoba budzi wątpliwości: jest kilku kandydatów (rozwidlenie na tej osobie). ",
    shared: (label, note) =>
      `Wspólny przodek gałęzi pokazanej i alternatywnej (${label}), więc niejednoznaczność go nie dotyczy; poziom to słabsza z dwóch ścieżek. ${note}`,
    summary: (rows, forks, cits, out) =>
      `osób: ${rows}, rozwidleń: ${forks}, cytowań: ${cits} -> ${out}`,
    events: { birth: "urodzenie", death: "zgon", marriage: "ślub" },
    props: { name: "imię", date: "data", type: "związek", place: "miejsce" },
    claim: "twierdzenie",
    origin: "pochodzenie",
    relation: "związek",
    note: "uwaga",
    links: {
      predok: "Predok",
      agad: "Skan AGAD",
      scan: "Skan",
      fs: "FamilySearch",
      other: "Link",
    },
  },
};

export const report = {
  uk: {
    title: (q) => `Зважування: ${q}`,
    note: (file, date) =>
      `Згенеровано \`weigh.mjs\` з \`${file}\` (${date}). Числа — суб'єктивні оцінки; цінність у явних аргументах і чутливості, а не в точності.`,
    hypotheses: "Гіпотези",
    prior: "апріорі",
    ach: "Таблиця ACH (C — узгоджується, N — нейтрально, I — суперечить)",
    argument: "Аргумент",
    kind: "Вид",
    range: "діапазон",
    inconsistencies: (a, b, s1, s2) =>
      `Сума суперечностей (менше — краще): ${a} ${s1}, ${b} ${s2}.`,
    bayes: "Баєсівська оцінка",
    sensitivity: (h, lo, hi) =>
      `Чутливість (усі аргументи на нижній / верхній межі): P(${h}) від ${lo} до ${hi}`,
    levelFor: (h, l) => `Рівень для ${h}: **${l}**`,
    levelOf: (h, l) => `для ${h}: ${l}`,
    levels: {
      high: "high (підтверджено) — лише якщо є два незалежні документи",
      medium: "medium (ймовірно)",
      low: "low (припущення)",
    },
    why: "Обґрунтування ваг",
  },
  en: {
    title: (q) => `Weighing: ${q}`,
    note: (file, date) =>
      `Generated by \`weigh.mjs\` from \`${file}\` (${date}). The numbers are subjective estimates; the value is in the explicit arguments and the sensitivity, not in precision.`,
    hypotheses: "Hypotheses",
    prior: "prior",
    ach: "ACH table (C — consistent, N — neutral, I — inconsistent)",
    argument: "Argument",
    kind: "Kind",
    range: "range",
    inconsistencies: (a, b, s1, s2) =>
      `Sum of inconsistencies (less is better): ${a} ${s1}, ${b} ${s2}.`,
    bayes: "Bayesian estimate",
    sensitivity: (h, lo, hi) =>
      `Sensitivity (all arguments at the low / high bound): P(${h}) from ${lo} to ${hi}`,
    levelFor: (h, l) => `Level for ${h}: **${l}**`,
    levelOf: (h, l) => `for ${h}: ${l}`,
    levels: {
      high: "high (confirmed) — only with two independent documents",
      medium: "medium (probable)",
      low: "low (conjecture)",
    },
    why: "Reasons for the weights",
  },
  pl: {
    title: (q) => `Ważenie: ${q}`,
    note: (file, date) =>
      `Wygenerowano przez \`weigh.mjs\` z \`${file}\` (${date}). Liczby to subiektywne oceny; wartość leży w jawnych argumentach i we wrażliwości, a nie w dokładności.`,
    hypotheses: "Hipotezy",
    prior: "a priori",
    ach: "Tabela ACH (C — zgodne, N — neutralne, I — sprzeczne)",
    argument: "Argument",
    kind: "Rodzaj",
    range: "przedział",
    inconsistencies: (a, b, s1, s2) =>
      `Suma sprzeczności (mniej — lepiej): ${a} ${s1}, ${b} ${s2}.`,
    bayes: "Ocena bayesowska",
    sensitivity: (h, lo, hi) =>
      `Wrażliwość (wszystkie argumenty na dolnej / górnej granicy): P(${h}) od ${lo} do ${hi}`,
    levelFor: (h, l) => `Poziom dla ${h}: **${l}**`,
    levelOf: (h, l) => `dla ${h}: ${l}`,
    levels: {
      high: "high (potwierdzone) — tylko przy dwóch niezależnych dokumentach",
      medium: "medium (prawdopodobne)",
      low: "low (przypuszczenie)",
    },
    why: "Uzasadnienie wag",
  },
};

/** The chart texts of one language as JavaScript source: functions keep their code, so the page can call them. */
export function serialise(lang) {
  const { fn, ...plain } = chart[lang];
  const parts = Object.entries(plain).map(
    ([k, v]) => `${JSON.stringify(k)}:${JSON.stringify(v)}`,
  );
  for (const [k, f] of Object.entries(fn))
    parts.push(`${JSON.stringify(k)}:${f.toString()}`);
  return `{${parts.join(",")}}`;
}

/** The chart texts of every language as one JavaScript object source, `{uk:{…},en:{…}}`: the app page picks the language when the data arrives. */
export function serialiseAll() {
  return `{${Object.keys(chart)
    .map((lang) => `${JSON.stringify(lang)}:${serialise(lang)}`)
    .join(",")}}`;
}
