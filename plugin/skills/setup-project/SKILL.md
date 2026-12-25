---
name: setup-project
description: Sets up shared working rules in a software project, so that every AI tool (Claude Code, Antigravity, Gemini, Codex, Cursor) follows them, adjusted to the user's name, level and language. Use for "תקין את הכללים בפרויקט", "תגדיר לי פרויקט חדש", "set up the rules", "set up this project", or to update rules that were installed before. Not for writing the application itself.
---

# Set up a project

Install one set of rules that every coding tool reads. Speak the user's language and explain each file in one sentence.

## Rules
- Work on a branch `setup-rules`, and open a pull request. Never merge it; the user approves the rules.
- Never delete or silently change rules that the project already has. If an old rule contradicts a new one, show both and ask.
- Use only facts you saw in the project. Mark what you do not know as a question.

## 1. Look
Read the README, `AGENTS.md`, `CLAUDE.md`, `GEMINI.md`, package files, workflows and deploy settings. Find: what it does, how to run and test it, what a merge to `main` triggers, and which data is private.

## 2. Ask, only what the project does not answer
- Name to address them by. Tell them that it is saved in the project, and is visible to all if the project is public.
- Language for explanations: Hebrew or English.
- Level: beginner, some experience, or developer.
- Freedom: work on a branch and stop for approval before every merge (recommended), or also stop for approval of each plan.

## 3. Write
1. `AGENTS.md`: the project's facts first, in up to 20 lines, then the rules from `assets/rules.he.md` or `assets/rules.en.md`. Replace `{{NAME}}`, `{{LANGUAGE}}`, `{{LEVEL}}` and `{{FREEDOM}}`. No `{{` may remain. Keep the marker lines, they let a later update replace only the rules.
2. `CLAUDE.md`: the line `@AGENTS.md`. If the file exists, add the line at its top and keep the rest.
3. `GEMINI.md`: one line that sends to `AGENTS.md`, then the four most important rules in short, because some tools do not follow the link.
4. `.gitignore`: add `.env` and `.env.*`, with `!.env.example`, if missing. If an env file is already in git, say so: its secrets have to be replaced, and ignoring it is not enough.

## 4. Update an existing installation
If `AGENTS.md` has the marker lines, compare the version in them with the one in the assets. Show what changes, and replace only the text between the markers. Rules that the user edited there are theirs: ask.

## 5. Finish
Show the full `AGENTS.md`, because an automatic reviewer usually skips Markdown. Say what was not checked. Suggest the next step: `connect-council` for a second reviewer, or `review-project` for an existing system.
