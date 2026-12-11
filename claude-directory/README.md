# Predok

Genealogy research in Ukraine with [Predok](https://predok.ai): a database of genealogical records of
Ukraine where every person, event and place rests on a source, with its archive, call number, page and,
where there is one, a link to the scan.

This plugin has two parts:

- **The Predok MCP server** (`https://api.predok.ai/mcp`): search people by name and surname, open
  villages, towns and parishes with their jurisdiction by period, list the archival files of a place
  with years, call numbers and scan links, see relatives and family trees as the records name them,
  explore surnames, open the citation behind a fact down to the scan, get leads from other genealogy
  services, and propose a missing record from a published source.
- **The `predok` skill**: the research method — how to plan a search, which sources exist for which
  years and regions, how to read them and how to write to an archive. The manual is in the skill
  itself (`skills/predok/references/`), updated with every change of the Predok knowledge base.

## Sign-in and units

The server asks you to sign in with a Predok account the first time it is used. Calls are counted in
units; every account has a free monthly limit. Your balance is on your profile at predok.ai.

## Examples

- "Which archival files does Predok have for the village of Olesk in Volhynia? Give call numbers and
  years."
- "My great-grandfather was born about 1890 in a village in Volhynia. Where do I start?"
- "What parish and povit did this village belong to in the 19th century, and which villages are nearby?"

## Links

- Documentation: https://predok.ai/help/connector and https://predok.ai/help/agents
- Support: support@predok.ai, https://predok.ai/report
- Privacy policy: https://predok.ai/privacy
- Terms: https://predok.ai/terms

This folder is the version of the plugin submitted to Anthropic's plugin directory. The full plugin, with
scripts that draw a confidence fan chart of a tree and cut the marked place out of a scan, is at
https://github.com/solvek/predok (Claude Code: `/plugin marketplace add solvek/predok`).

## License

MIT, see [LICENSE](LICENSE).
