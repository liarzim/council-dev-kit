---
name: connect-council
description: Connects a GitHub project to the AI Council, so that Gemini reviews every pull request and posts its findings as a comment. Use for "חבר את המועצה", "תוסיף ביקורת של Gemini", "connect the council", "add a Gemini reviewer", or when a connected council check is red. Not for reviewing one change yourself.
---

# Connect the council

One AI writes the code, Gemini reviews it. This skill adds two files to the user's project through a pull request. Speak the user's language, in simple words, and say what each step does before doing it.

## Rules
- Work on a branch. Never commit to `main` and never merge; the user merges.
- Never ask for the Gemini key, read it, or type it. The user pastes it into GitHub alone. If it appears in the chat, tell them to replace it.
- The user pays Google for their own key. Do not turn on billing or accept terms for them.
- Never overwrite an existing `council.yml` or `council.json`. Show the difference and ask.

## 1. Check the project
Look before asking: the GitHub address, the default branch, whether the project is public, existing files in `.github`, and folders that hold real data. If you cannot write to the repository, give the user both files and the exact GitHub pages to add them on.

## 2. Get agreement
Tell the user, and wait for a clear yes:
- The changed code files are sent to Google, in full. Known data files, env files and anything that looks like a secret are filtered out, but no filter catches everything.
- With a paid key, Google says it does not use the content to improve its products. With an unpaid key it may, and people may read it. Use a paid key. Terms: https://ai.google.dev/gemini-api/terms
- For a work project, their employer has to allow it.

## 3. Write the two files
On a new branch `connect-council`:
1. Copy `assets/council.yml` to `.github/workflows/council.yml`, unchanged.
2. Copy `assets/council.json` to `.github/council.json` and fill it in:
   - `language`: `he` or `en`, the language of the review comments.
   - `about`: what it does, who uses it, main technologies. No personal data.
   - `focus`: the mistakes that would hurt most here.
   - `neverSend`: private paths. `folder/` is a folder from the project root, `*.dat` is an ending, anything else is one exact path.

Show the filled `council.json` to the user, and correct it with them.

## 4. The key, before the pull request
Ask the user to do this, one step at a time:
1. In https://aistudio.google.com/apikey create a key, connect it to billing, and set a monthly spend cap.
2. In the project on GitHub open Settings, then Secrets and variables, then Actions, then New repository secret.
3. Name: `GEMINI_API_KEY`. Paste the key as the secret, and save.
4. Write "ready" here, without the key.

## 5. Open the pull request and check
Push the branch and open the pull request. It is its own first test: Gemini should post a comment on it.

| What you see | What it means |
|---|---|
| A review comment | It works. |
| `GEMINI_API_KEY is missing` | The secret is not there, or its name is different. |
| `Gemini answered 400` or `403` | The key is wrong or not allowed. The user creates a new one. |
| `Gemini answered 429` | The spend cap or the quota is used up. |
| `Unable to resolve action` | The version in `council.yml` does not exist. |
| No check at all | Actions are turned off in the project's settings. |
| Check skipped | A draft, or it came from a fork. Forks never get the key. |

Read the findings. For each one, check it against the code and say if it is right. Gemini can be wrong.

## 6. Finish
Report what ran and what you did not check. Then tell the user:
- Merging this pull request turns the council on for the next ones. To turn it off, delete `council.yml`.
- After the merge, Actions, Council review, Run workflow, with an empty number, runs a self test.
- A red check means there was no review. A green check can still have findings, or mean that nothing needed review.
- Do not make it a required check at first: when the budget runs out, merging would be blocked.
