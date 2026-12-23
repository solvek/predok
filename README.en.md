# predok-plugin

[Українська](README.md) · **English** · [Polski](README.pl.md)

An open [predok.ai](https://predok.ai) plugin for AI agents (Claude Code and
other harnesses) that helps you research your family tree and find ancestors
who lived in what is now Ukraine and neighbouring regions.

## What's inside

| Component | What it does |
|-----------|--------------|
| **Skill `predok`** | Genealogy research methodology. The methodology lives inside the skill (`skills/predok/references/`, in English) and is updated automatically with every change of the predok.ai knowledge base ([English](https://predok.ai/en/w/), [Ukrainian](https://predok.ai/uk/w/)). |
| **Skill `auto-rodovid`** (Auto-rodovid) | Builds the fullest possible tree of a person's ancestors from Ukrainian lands, branch by branch and generation by generation. Searches Predok, works out which archival files are needed, takes texts already read from Supriaha or reads scans with [Nyshporka](https://predok.ai/en/w/reading-scans), writes the finds into an [Imennyk](https://github.com/solvek/imennyk) bank and marks how certain each link is. Also looks for common ancestors of two people. Nyshporka and Imennyk are separate programs; the skill works without them too, but reads handwriting more slowly. |
| **MCP server `predok`** | The `https://api.predok.ai/mcp` server, installed together with the plugin, gives the agent access to the Predok database: people, events, places, surnames, archival sources with call numbers and scans. The agent looks for records there. |

## Installation

The simplest way: give your AI assistant (an agent in a terminal, or a chat in ChatGPT, Claude or Gemini) this prompt, and it installs everything itself or leads you step by step:

```
Install Predok by the instructions at https://predok.ai/install
```

Signing in with Google is up to you: the assistant tells you what to do. The same steps by hand are below.

### Claude Code

In a Claude Code session:

```
/plugin marketplace add solvek/predok
/plugin install predok-plugin@predok
```

The second command opens the plugin panel, where you choose **who** gets it:

| Option | Where it applies | Where it is recorded |
|--------|------------------|----------------------|
| **Install for you** (user) | all your projects on this machine | `~/.claude/settings.json` |
| **Install for all collaborators on this repository** (project) | this repository, for everyone who works on it | `.claude/settings.json` (committed to git) |
| **Install for you, in this repo only** (local) | only this folder, only for you | `.claude/settings.local.json` |

To use the plugin in one folder only, start Claude Code in that folder and
choose **local** (or **project**). The same from a terminal:

```bash
claude plugin marketplace add solvek/predok
claude plugin install predok-plugin@predok --scope local
```

The marketplace itself (`marketplace add`) is only a catalog: it enables
nothing until you install the plugin.

The plugin's server is not picked up at once: run `/reload-plugins` (or restart
Claude Code), otherwise `/mcp` will not show it.

### Gemini CLI

```bash
gemini extensions install https://github.com/solvek/predok --consent
```

The `--consent` flag skips the confirmation prompt.

### Antigravity

```bash
agy plugin install https://github.com/solvek/predok
```

The command installs the skills and the MCP server together, for both the
Antigravity CLI and the Antigravity app.

### Codex

The repository is also a Codex plugin: the skill and the MCP server install
together.

```bash
codex plugin marketplace add solvek/predok
codex plugin add predok-plugin@predok
```

Or open the plugin directory (**Plugins**) in Codex, choose the **Predok**
marketplace and install **predok-plugin**. To enable or disable the plugin for
a single repository, add to its `.codex/config.toml`:

```toml
[plugins."predok-plugin@predok"]
enabled = true
```

**Without the plugin, by hand:**

1. MCP server — with commands (they write to `~/.codex/config.toml`):

   ```bash
   codex mcp add predok --url https://api.predok.ai/mcp
   codex mcp login predok
   ```

   or by hand in `~/.codex/config.toml`:

   ```toml
   [mcp_servers.predok]
   url = "https://api.predok.ai/mcp"
   ```

2. Skill — copy the `skills/predok` folder to `~/.agents/skills/` (all
   projects) or to `.agents/skills/` at the root of a repository.

### OpenCode

For OpenCode V2 the repository is also a plugin: the server and the skill are
installed with one command.

```bash
opencode plugin add github:solvek/predok
```

Or by hand in `~/.config/opencode/opencode.json`:

```json
{
  "$schema": "https://opencode.ai/config.json",
  "plugins": ["github:solvek/predok"]
}
```

If you already set up a `predok` server or a `predok` skill by hand, the
plugin leaves them as they are.

Without the plugin (and in OpenCode V1):

1. MCP server — run the command in the project folder (writes to the project
   config) or with `--global` (all projects):

   ```bash
   opencode mcp add predok --global --url https://api.predok.ai/mcp
   ```

   or by hand in `~/.config/opencode/opencode.json` (global) or
   `opencode.json` at the project root:

   ```json
   {
     "$schema": "https://opencode.ai/config.json",
     "mcp": {
       "servers": {
         "predok": { "type": "remote", "url": "https://api.predok.ai/mcp" }
       }
     }
   }
   ```

   In older OpenCode versions the server goes directly under `mcp`, without
   `servers`.

2. Skill — copy the `skills/predok` folder to `~/.config/opencode/skills/` (all
   projects) or to `.opencode/skills/` at the project root.

### Cursor

1. MCP server — the file `~/.cursor/mcp.json` (all projects) or
   `.cursor/mcp.json` at the project root (that project only):

   ```json
   {
     "mcpServers": {
       "predok": { "url": "https://api.predok.ai/mcp" }
     }
   }
   ```

2. Skill — add the contents of `skills/predok/SKILL.md` as a rule in the
   project's `.cursor/rules/`, and put the folders `references/` (the
   methodology), `guides/` and `scripts/` of `skills/predok/` next to it, so its
   paths lead to the files.

### Claude (app and claude.ai)

Add Predok as a connector: **Settings → Connectors → Add custom connector**,
URL `https://api.predok.ai/mcp`. Step-by-step guide:
[predok.ai/en/help/connector](https://predok.ai/en/help/connector).

### Other harnesses

1. Add the MCP server `https://api.predok.ai/mcp` (Streamable HTTP transport)
   to your harness's MCP settings file. It is usually JSON like this — check
   your harness's docs for the file name and exact format:

   ```json
   {
     "mcpServers": {
       "predok": { "type": "http", "url": "https://api.predok.ai/mcp" }
     }
   }
   ```

2. Add [`skills/predok/SKILL.md`](skills/predok/SKILL.md) as a
   skill, rule or system instruction if your harness supports it, together
   with the folders `references/` (the methodology), `guides/` and `scripts/` of
   `skills/predok/` next to it.

## Signing in to Predok

The MCP server uses OAuth: you sign in with a Google account. Searching and
reading are counted in units; the rules are at <https://predok.ai/en/w/units>.

- **Claude Code:** `/mcp` → `plugin:predok-plugin:predok` (or `predok` if you
  added the server directly) → **Authenticate**, sign in in the browser and
  return to the terminal.
- **Gemini CLI:** `/mcp auth predok`.
- **Antigravity:** in the CLI, `/mcp` → `predok-plugin_predok` → **Authenticate**; in
  the app, the sign-in opens in the browser when the plugin first calls the server.
- **Codex:** `codex mcp login predok`.
- **OpenCode:** `/mcps` → `predok` or `opencode mcp auth predok`.
- **Other harnesses:** [connection guide](https://predok.ai/en/help/agents).

If you forget, the skill tells you what to do when the server asks you to sign in.

After signing in, just tell the agent what you know about your ancestors: the first real request is the connection check. (An agent that installs the plugin by the [instructions](INSTALL.md) reminds you to sign in, makes no trial requests to the database and asks where to start the research.)

## Usage

Tell the agent what you know about your ancestors and what you want to find,
for example:

> My great-grandfather Ivan Koval was born around 1890 in a village in Volhynia.
> Where do I start?

The agent reads the relevant sections of the methodology, drafts a research
plan, and suggests sources, archives and online resources with links to
predok.ai.

To have the agent extend the whole tree on its own rather than answer one question, call the skill `auto-rodovid`:

> Build my family tree with the auto-rodovid method. Here is what I already know: …

## Repository layout

```
.claude-plugin/
  plugin.json        Claude Code plugin manifest
  marketplace.json   marketplace for /plugin marketplace add
.mcp.json            predok.ai MCP server configuration
gemini-extension.json  Gemini CLI extension manifest
.antigravity-plugin/  Antigravity plugin manifest and the README for its marketplace
mcp_config.json      MCP server configuration for Antigravity
plugin.json, mcp.json  Codex plugin manifest (Agent Plugins)
.agents/plugins/
  marketplace.json   marketplace for codex plugin marketplace add
skills/predok/SKILL.md  the skill: how to work
skills/predok/references/  the methodology (the English predok.ai knowledge base); generated, do not edit by hand
skills/predok/guides/  rules the skill opens when needed (`fan-chart.md`: the confidence fan chart)
skills/predok/assets/AGENTS.md  instructions template for a researcher's folder (the skill offers it in a new project)
skills/predok/scripts/fan-chart/  scripts of the confidence fan chart (Node: `render.mjs`, `from-glx.mjs`, `weigh.mjs`)
skills/predok/scripts/scan-region/  script that shows the scan region behind a citation (Node: `region.mjs`)
skills/auto-rodovid/  the auto-rodovid skill: how to work, nuances (`references/nuances.md`), an .xlsx table as text (`scripts/xlsx-dump.mjs`), the icon
docs/                internal documents
scripts/build-skill-zip.sh  builds dist/predok-skill.zip with the skill for Claude.ai and MCP, and dist/predok-plugin-openai.zip with the whole plugin for the OpenAI plugin directory
.github/workflows/   package.yml — builds the zips and rolling release `skill`; release.yml — release on a version tag
```

Every push to `main` updates the release `skill`: the archives
`https://github.com/solvek/predok/releases/download/skill/predok-skill.zip` (the skill) and `predok-plugin-openai.zip`
(the whole plugin with the skill without the page about the Chrome browser, which OpenAI's scan rejects, and with the MCP
server) always match `main`. The predok.ai MCP server takes the skill from there, the OpenAI plugin directory takes the plugin. When the version in `plugin.json` has no
tag yet, the same workflow tags the commit and creates a release of that version (Latest): to release a
version, bump it in the manifests (`scripts/check-versions.sh`) and push to `main`.

## Contributing

Suggestions about the methodology itself go to [predok.ai](https://predok.ai).
Suggestions about the plugin go to issues and pull requests in this repository.
The project's primary language is Ukrainian.

## License

[MIT](LICENSE)
