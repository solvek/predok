# Confidence fan chart

A picture of the whole tree: where the weak branches are, which weak link
lowers everything above it, where to search next. The rules (what a sector
shows, how the weakest link and common ancestors are counted) are explained in
the manual, `../references/principles/proof-standard/confidence-chart.md`; read
it before the first chart.

- **When to offer it.** Once the tree has three or more generations with
  confidence levels set, and before the summary of a stage of work, offer the
  user the chart. Keep one file per root person, named after it
  (`reports/confidence-<root id without "person-">.html`, which `render.mjs`
  uses by default), and overwrite it each time; do not make dated copies:
  earlier states stay in version history. The page has three views: a fan, a
  pedigree (boxes in generation columns, the line to each parent showing that
  link by itself) and a rectangle (the same columns as solid cells); the last
  two read better from the fifth generation on and for long names.
- **Candidates are separate links.** When several candidates fit and no
  document decides, write each as its own parent link with its own level, not
  only as a note on the main one, so the chart can show both versions. The
  fork is on the person, not only on her parents: the question is "which
  Maria", and each candidate has her own parents and her own birth date. When
  the candidates' dates differ, write the date of the alternative as its own
  `-alt` assertion on the `date` of her birth event, so the chart shows the
  date of the chosen candidate. Research
  the ancestors of the alternative candidate at least one generation up: that is
  where common ancestors and checkable differences are found. A candidate who is
  a relative shares ancestors with the main one; they are not ambiguous.
- **Probability.** If versions are weighed, show the probability with its range
  next to the candidate and rebuild the chart after every recalculation. Never
  show a percentage without the range. It does not raise the level: that comes
  from sources alone.
- **Sources of every person.** The page has a "Sources" panel: clicking a
  person puts her in the centre and lists every citation about her (her own
  records, and the children's records naming her as a parent) with links to the
  record card and the scans. So tie each citation to the assertion it supports
  (person, event or parent link), keep the scan URLs in the citation (its `url`
  or its note), and the panel fills itself; a person with no citations is a gap
  to show the user.
- **Chart that reads what the agent knows.** The chart needs only a list of
  parent links with level and state; it does not need GLX. Build the data from
  whatever the folder holds (GLX, GEDCOM, a table, Markdown notes).

- **Two ways to show it.** If the client shows apps (web ChatGPT, Claude on the
  web, desktop or mobile: the `predok` server then lists the tool `fan_chart`)
  and you cannot write files, or the user is in a chat and not in a folder,
  call the tool `fan_chart` with the chart data (`data`, `lang`, `title`): the
  chart appears in the conversation, and the answer gives a link to the same
  page for a browser (private, expires in 24 hours; tell the user so, and do
  not repeat it in other places). The tool reads nothing and costs no units;
  it needs the same data as `render.mjs`, so build it first. Where you can run
  Node and write files (a coding agent in the research folder), prefer the
  script below: the page is a file the user keeps, with no expiry. If neither
  works, give the data and say so.

Scripts, in `scripts/fan-chart/` of the skill folder (Node 20 or newer, no install
for the first one; they and `scripts/kit/` are generated from the Predok site, do not edit them):

| Script | What it does |
|--------|--------------|
| `render.mjs <data.json> [out.html | --out out.html] [--lang uk\|en] [--show 5] [--title …]` | Page from chart data; no dependencies. The format of `data.json` is in the header of the script, with the optional `src` / `cit` for the "Sources" panel. Use it for any source. Without `out.html` the page is named after `root` of the data. |
| `from-glx.mjs <tree_dir> --root <person-id> [--depth 10] [--hypotheses <dir>] [--lang uk\|en] [--out data.json]` | Chart data from a GLX archive, with the citations of every person from `citations/` and `sources/`. Needs the `yaml` package: run `npm install yaml@2.9.1` (this exact version) in the research folder. It reads parent links of type `parent_child` (the default of the Imennyk export) and `biological_parent_child`; adoptive, foster and step ties are not read; a person without a surname or a name is shown by what the archive has, and links to a citation's `scan` media count as scans. The conventions it reads (`-alt` relationships, `father` / `mother` in assertion ids, hypothesis files) are in the header of the script and in `../references/tools/glx.md`. |
| `weigh.mjs <hypotheses/name.yaml> [--lang uk\|en]` | Weighing of two hypotheses: ACH table, odds, range; writes `name.report.md`. Needs `yaml`. |

Typical run, from the research folder (the scripts are in the plugin folder;
find it with the path of `SKILL.md`):

```
node <skill>/scripts/fan-chart/from-glx.mjs tree --root person-x --out /tmp/fan.json
node <skill>/scripts/fan-chart/render.mjs /tmp/fan.json reports/confidence-x.html --lang en
```

The page is a single HTML file: tell the user where it is and how to open it.
Use the user's language for `--lang` (`uk` or `en`; `en` otherwise).
