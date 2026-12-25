# council-dev-kit

Public. Never put secrets, personal data or facts about a private project here.

- `review.mjs`, `action.yml`: the council. No packages. Other people's projects run it with their own key, so treat every change as security work.
- `plugin/skills/<name>/`: one skill each, self-contained with its `assets`.
- Every text for users exists in Hebrew and English. Change both together.
- `node test/council.mjs` and `node test/kit.mjs` must pass before a pull request.
- Work on a branch. The owner merges and publishes versions.

## New version
1. Change the number in `plugin/.claude-plugin/plugin.json`, `assets/council.yml` and both rules files. The tests check that they match.
2. Merge, then publish the GitHub release with the same number. Never move a published version.
