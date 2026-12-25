# council-dev-kit

[עברית](README.he.md)

Build software with AI more safely: one AI writes the code, **Gemini reviews every pull request**, and shared rules and skills guide the work. Free to use. You bring your own Gemini key and pay Google for its use.

## What is inside

| Part | What it does |
|---|---|
| `setup-project` | Writes working rules that every AI tool in your project reads, in your language and at your level |
| `connect-council` | Connects your project to the council: Gemini posts its review on every pull request |
| `improve-request` | Turns a rough idea into a clear request, and explains what was missing |
| `review-project` | Checks an existing project at nine stations, and says what to do first |

## Install

You need a GitHub account and a project on GitHub.

**Claude Code.** In the terminal:

```bash
claude plugin marketplace add liarzim/council-dev-kit
claude plugin install council-dev-kit@council-dev-kit
```

Start a new session in your project's folder and write "set up the rules in this project", and then "connect the council".

**Other tools.** Download this repository (Code, Download ZIP) and copy the folders in `plugin/skills` to the folder where your tool reads skills. In Antigravity that is `.agents/skills/` in the project.

**Without any tool.** Only the council:
1. Copy [`council.yml`](plugin/skills/connect-council/assets/council.yml) to `.github/workflows/council.yml` in your project.
2. Copy [`council.json`](plugin/skills/connect-council/assets/council.json) to `.github/council.json` and fill it in.
3. Create a key in [Google AI Studio](https://aistudio.google.com/apikey), connect it to billing and set a monthly spend cap.
4. In your project on GitHub: Settings, Secrets and variables, Actions, New repository secret. Name it `GEMINI_API_KEY`.
5. Open a pull request. Gemini posts its review as a comment.

## Settings in `council.json`

| Field | Meaning |
|---|---|
| `language` | `en` or `he`, the language of the review |
| `about` | What the project does and who uses it |
| `focus` | The mistakes that would hurt most |
| `neverSend` | Paths that never go to Google: `folder/`, `*.dat`, or one exact path |

## Your code and Google

- The review runs in your own GitHub Actions. Nothing reaches the author of this kit.
- Changed code files are sent to Google in full. Never sent: Markdown, env files, spreadsheets, PDF files, images, documents, databases, backups, key files, Docker Compose files, and your `neverSend` paths.
- If a change adds something that looks like a password or key, the review stops and nothing is sent. **This filter catches common patterns, not everything.**
- Use a paid key. With unpaid use, Google may use the content to improve its products, and people may read it. See [Google's terms](https://ai.google.dev/gemini-api/terms).
- For a project at work, ask your employer first.

## Good to know

- A red check means there was no review. A green check can still have findings: read the comment.
- Changes under 10 lines are skipped, unless they touch the database, login, permissions or server code.
- At most 4 automatic reviews per pull request. Start more by hand from the Actions tab.
- Pull requests from forks are not reviewed, so that strangers cannot use your key.
- Gemini can be wrong and can miss problems. It does not replace your own check.

## Versions

Your project uses a fixed version, such as `@v1.0.0`, so an update here does not change it. To update, change the number in `council.yml`. For the strictest setup, use the full commit SHA instead of the version. Skills: `claude plugin update council-dev-kit@council-dev-kit`.

## Uninstall

Delete `council.yml` and `council.json`, delete the secret, and delete the key in Google AI Studio. Skills: `claude plugin uninstall council-dev-kit@council-dev-kit`.

## License

[MIT](LICENSE). No warranty and no promise of support.
