---
name: release
description: Prepares and publishes a version of the ddr-ng library end to end. Bumps the version (or resumes the one in preparation), generates the changelog with the ddr-changelog agent, regenerates api.json and the MCP, runs every check (version, build, tests, documentation) and stops before publishing to npm so the user can confirm. Use it when the user types /release or asks to "cut a version", "prepare the release" or "publish ddr-ng".
argument-hint: "[X.Y.Z | patch | minor | major]"
disable-model-invocation: true
---

# /release

Prepare the `ddr-ng` version given in `$ARGUMENTS` (it may be empty). Work in the main conversation, announce each step in one line and **do not publish, commit, create tags or push without explicit confirmation** in step 6.

If a step fails, stop, explain the error with its output and propose how to fix it (or the agent that fixes it). Do not move on to the next step until it is solved or the user decides to continue.

## 1. Starting point

1. Read `version` from the root `package.json` (current V), the `@angular/core` version in `dependencies` and the branch (`git branch --show-current`).
2. Last published tag (P): `git tag --sort=-v:refname | head -1`. Tags are the version without `v` (`22.0.3`).
3. `git status --short`: if there are uncommitted changes, summarize them by folder. It is not an error (the release usually includes them), but the user needs to know.
4. Check that the major of V matches Angular's and the branch (`v22` ↔ Angular 22 ↔ `22.x.y`). If not, stop and ask.

## 2. Version

Decide the release version (R):

- **Empty `$ARGUMENTS`**:
  - If V > P and tag V does not exist, the version is already in preparation: R = V. Do not run `npm version`.
  - If V = P (already published), ask with AskUserQuestion: `patch`, `minor` or `major`, showing the number each one would produce.
- **`$ARGUMENTS` with a version or `patch`/`minor`/`major`**:
  - If V is already in preparation (V > P with no tag) and the request does not give V, ask whether to change the version in preparation or keep V.
  - If it needs bumping: `npm version <argument>`. The `version` hook runs `sync-version` and `build-mcp`. `.npmrc` has `git-tag-version=false`, so it neither commits nor tags.

Afterwards, `npm run check-version` must pass. Never write the version by hand in any file: if something is not synced, the fix goes in `scripts/sync-version.mjs`.

## 3. Changelog

1. Look at node `R` in `public/data/changelog.json`:
   - It does not exist or has `children: []` → launch the **`ddr-changelog`** agent.
   - It already has changes → show them as a tree with their Spanish text (from `public/data/i18n/es.json`) and ask whether they are fine or should be reviewed with `ddr-changelog` to add what is missing.
2. The agent starts with no context: give it the version R, the previous tag P and tell it to compare P with the current state, including uncommitted changes.
3. Show the user the resulting tree and the breaking changes the agent highlights. If they ask for changes, make them yourself or launch the agent again.

## 4. Regenerate

```bash
npm run generate-api   # public/data/api.json
npm run build-mcp      # dist/ddr-ng-mcp, with data/ddr-ng.json (with the changelog already written)
npm run test-mcp
```

If the MCP generator fails because the library or the documentation changed, launch the **`ddr-mcp`** agent with the error.

## 5. Checks

Run them in this order and note the result of each:

1. `npm run check-version`
2. `npm run test-build-library` (library build + tests). If tests fail, show which ones and offer to launch **`ddr-tests`** to fix them. Do not change library logic to make a test pass without asking.
3. `npm run check-docs`. Differences between showcases and code do not block, but show them and ask whether to fix them now with **`ddr-docs`** or leave them.
4. `npm run build-documentation` (includes `generate-api`).
5. That the data JSON files are still valid:
   `node -e "['public/data/changelog.json','public/data/versions.json','public/data/i18n/es.json','public/data/i18n/en.json'].forEach(f=>JSON.parse(require('fs').readFileSync(f,'utf8')))"`

## 6. Summary and confirmation

Show a short summary:

- Version R (and previous P), branch.
- Number of changelog changes and the breaking ones.
- Result of each check (✔/✘ and warnings).
- Modified files (`git status --short`), grouped.

Ask with AskUserQuestion what to do (several can be chosen, in this order):

1. **Commit and tag**: `git add -A`, commit with message `version R` (the history's format) and tag `R` without `v`. Do not push unless asked.
2. **Publish `ddr-ng` to npm**: `npm run publish` (reruns `check-version` and `test-build-library` and publishes from `dist/ddr-ng`). If npm asks for an OTP code or a login, do not ask for it in the chat: tell the user to run it themselves with `! npm run publish`.
3. **Publish `ddr-ng-mcp`**: only if the user asks, and after `ddr-ng` is published. Follow the `/release-mcp` skill (`.claude/skills/release-mcp/SKILL.md`), skipping the checks already done here.
4. **Nothing yet**: leave everything ready and list what is left.

When done, say what was done and what is left (pushing the branch and the tag, deploying the documentation to ddr-ng.com…).
