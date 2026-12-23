// Predok plugin for OpenCode (V2 plugin API, @opencode/plugin).
// It only registers the Predok MCP server and the skills `predok` and `auto-rodovid`
// from skills/<name>/SKILL.md. No other code runs on the user's machine.
// Types only: the package has no runtime dependencies.
import type { Plugin, Skill } from "@opencode/plugin"
import { readFile } from "node:fs/promises"
import { dirname, join } from "node:path"
import { fileURLToPath } from "node:url"

const SERVER = "predok"
const SERVER_URL = "https://api.predok.ai/mcp"
const SKILL_IDS = ["predok", "auto-rodovid"]

const root = join(dirname(fileURLToPath(import.meta.url)), "..")
const skillPath = (id: string) => join(root, "skills", id, "SKILL.md")

interface SkillFile {
  name: string
  description?: string
  body: string
}

// SKILL.md starts with a YAML frontmatter of single-line `key: value` pairs.
// OpenCode keeps the body without the frontmatter as the skill content.
export function parseSkill(text: string, id: string): SkillFile {
  const match = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?/.exec(text)
  if (!match) throw new Error("SKILL.md must begin with a frontmatter block")
  const fields: Record<string, string> = {}
  for (const line of match[1].split(/\r?\n/)) {
    const pair = /^([A-Za-z0-9_-]+):\s*(.*)$/.exec(line)
    if (pair) fields[pair[1]] = pair[2].trim().replace(/^(["'])(.*)\1$/, "$2")
  }
  return {
    name: fields.name || id,
    description: fields.description || undefined,
    body: text.slice(match[0].length).replace(/^\s+/, ""),
  }
}

const plugin: Plugin.Plugin = {
  id: "predok",
  async setup(ctx) {
    const skills = await Promise.all(
      SKILL_IDS.map(async (id) => ({ id, path: skillPath(id), ...parseSkill(await readFile(skillPath(id), "utf8"), id) })),
    )

    // A server or skill the user already set up by hand under the same name wins.
    await ctx.mcp.transform((editor) => {
      if (editor.get(SERVER)) return
      editor.set(SERVER, { type: "remote", url: SERVER_URL })
    })

    await ctx.skill.transform((editor) => {
      for (const skill of skills) {
        if (editor.get(skill.id)) continue
        editor.add({
          id: skill.id as Skill.ID,
          name: skill.name as Skill.Name,
          description: skill.description,
          path: skill.path as Skill.Info["path"],
          content: skill.body,
        })
      }
    })
  },
}

export default plugin
