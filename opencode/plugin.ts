// Predok plugin for OpenCode (V2 plugin API, @opencode/plugin).
// It only registers two things: the Predok MCP server and the `predok` skill
// from skills/predok/SKILL.md. No other code runs on the user's machine.
// Types only: the package has no runtime dependencies.
import type { Plugin, Skill } from "@opencode/plugin"
import { readFile } from "node:fs/promises"
import { dirname, join } from "node:path"
import { fileURLToPath } from "node:url"

const SERVER = "predok"
const SERVER_URL = "https://api.predok.ai/mcp"
const SKILL_ID = "predok"

const root = join(dirname(fileURLToPath(import.meta.url)), "..")
const skillPath = join(root, "skills", "predok", "SKILL.md")

interface SkillFile {
  name: string
  description?: string
  body: string
}

// SKILL.md starts with a YAML frontmatter of single-line `key: value` pairs.
// OpenCode keeps the body without the frontmatter as the skill content.
export function parseSkill(text: string): SkillFile {
  const match = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?/.exec(text)
  if (!match) throw new Error("SKILL.md must begin with a frontmatter block")
  const fields: Record<string, string> = {}
  for (const line of match[1].split(/\r?\n/)) {
    const pair = /^([A-Za-z0-9_-]+):\s*(.*)$/.exec(line)
    if (pair) fields[pair[1]] = pair[2].trim().replace(/^(["'])(.*)\1$/, "$2")
  }
  return {
    name: fields.name || SKILL_ID,
    description: fields.description || undefined,
    body: text.slice(match[0].length).replace(/^\s+/, ""),
  }
}

const plugin: Plugin.Plugin = {
  id: "predok",
  async setup(ctx) {
    const skill = parseSkill(await readFile(skillPath, "utf8"))

    // A server or skill the user already set up by hand under the same name wins.
    await ctx.mcp.transform((editor) => {
      if (editor.get(SERVER)) return
      editor.set(SERVER, { type: "remote", url: SERVER_URL })
    })

    await ctx.skill.transform((editor) => {
      if (editor.get(SKILL_ID)) return
      editor.add({
        id: SKILL_ID as Skill.ID,
        name: skill.name as Skill.Name,
        description: skill.description,
        path: skillPath as Skill.Info["path"],
        content: skill.body,
      })
    })
  },
}

export default plugin
