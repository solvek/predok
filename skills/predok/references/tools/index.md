---
title: "Tools for the family researcher"
description: "What to install so that an AI agent can lead the research with you: Predok, the Chrome browser with your sign-ins, GLX for keeping the family tree in files, git and GitHub for the history of changes, Nyshporka for reading scans."
lang: en
url: https://predok.ai/en/w/tools
updated: 2026-11-23
see: [glx.md, git.md, chrome.md, ../reading-scans.md]
---

# Researcher's tools

For a simple question the [Predok chat](https://predok.ai/en/help/chat) is enough. For research that lasts for weeks, with hundreds of scans and dozens of people, the tools below are useful. All of them are optional and free (except for the subscription to an AI assistant); install what you need.

| Tool | What for | When it is needed |
| --- | --- | --- |
| [Predok](../predok.md) | a database of people, places and archival files with links to sources; the manual | always, from the first step |
| [The Chrome browser for the agent](chrome.md) | the agent itself opens sites where you are already signed in: FamilySearch, MyHeritage, Ancestry, archives | when sites with sign-in or without programmatic access are needed |
| [GLX](glx.md) | family tree, sources, evidence and a research log in files on your computer; a web page with the tree | when the research is longer than one conversation |
| [git and GitHub](git.md) | free storage with the history of all changes | when you want not to lose work and to see what changed |
| [Nyshporka](../reading-scans.md) | reading handwritten scans and searching for a surname in hundreds of folios | when files are found but are hard to read |

## How they work together

1. The agent (Claude Code, Codex, Gemini CLI and so on) with the [Predok plugin](../predok.md#plugin-for-ai-agents) asks Predok about the village, parish, files and people.
2. In your Chrome the agent opens the scans on FamilySearch or an archive's site.
3. Nyshporka reads the scans and searches for the surname; you check the finds on the clippings.
4. The agent records what is confirmed in GLX: people, events, sources, confidence level, research log.
5. Each step is committed to git and kept on GitHub.
6. What is new and confirmed by a document is [proposed to Predok](../predok.md#how-to-add-information), so that others do not search for it again.

## For agents

- Offer a tool when it solves a specific problem of the user, and explain in one sentence why. Do not insist: one can work without them.
- Before installing a program, ask for permission and show the commands. Install nothing without consent.
- If the user is not technical, offer the simplest option (a spreadsheet instead of GLX, GitHub Desktop instead of the command line).

## Linked from

- [How Predok helps](../predok.md)
- [How to read handwritten scans with AI](../reading-scans.md)
- [The Chrome browser for an AI agent](chrome.md)
