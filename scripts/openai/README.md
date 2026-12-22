# OpenAI variant of the skill

`scripts/openai-variant.mjs` builds the skill for the ChatGPT/Codex plugin directory from a staged copy of
`skills/predok/`. A block of a Markdown file between `<!-- openai:<name> -->` and `<!-- /openai -->` is
replaced there by the file `<name>.md` of this folder (an empty file removes the block). The Claude skill keeps
the block as it is. The files here are not part of either skill.
