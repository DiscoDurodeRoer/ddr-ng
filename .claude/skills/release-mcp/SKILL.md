---
name: release-mcp
description: Prepares and publishes the ddr-ng-mcp package (projects/ddr-ng-mcp) to npm. Checks that its version matches the library and that this version is not on npm yet, makes a clean build of the server and the knowledge base, validates the data against the workspace, runs the stdio smoke test, reviews the package contents and stops before npm publish so the user can confirm. Use it when the user types /release-mcp or asks to "publish the MCP", "release ddr-ng-mcp" or "upload the MCP to npm".
argument-hint: "[--dry-run]"
disable-model-invocation: true
---

# /release-mcp

Prepare the npm release of `ddr-ng-mcp` (`projects/ddr-ng-mcp`). Work in the main conversation, announce each step in one line and **do not publish, commit, tag or push without explicit confirmation** in step 6. With `--dry-run` in `$ARGUMENTS`, run steps 1–5 and stop after the summary.

The version of `ddr-ng-mcp` always equals the library's: `scripts/sync-version.mjs` writes it, never edit it by hand. This skill never bumps versions: that is `/release`.

If a step fails, stop, explain the error with its output and propose the fix (or the `ddr-mcp` agent, which maintains the generator and the server). Do not continue until it is solved or the user decides to.

## 1. Version

1. Read `version` from the root `package.json` (V) and from `projects/ddr-ng-mcp/package.json`. Run `npm run check-version`: if it fails, stop and suggest `npm run sync-version`.
2. Is V already published for the MCP? `npm view ddr-ng-mcp@V version` (a 404 for the whole package means it was never published: first release, go on).
   - If V is already on npm, **stop**: npm does not allow republishing a version. Explain it and ask with AskUserQuestion: bump the library with `/release` (patch) and publish both, or wait for the next library version.
3. Is the library already published with that version? `npm view ddr-ng@V version`.
   - If not, warn that the MCP would document a `ddr-ng` version users cannot install yet, and ask whether to run `/release` first, continue anyway or stop.
4. Does the workspace match the released library? If tag `V` exists, `git diff --stat V -- projects/ddr-ng-lib src/app public/data`. If there are differences, the MCP would include changes that are not in `ddr-ng@V`: show them and ask whether to continue, or to publish from the tag state (`git stash` / a worktree on `V`, the user decides). If tag `V` does not exist, just mention it.

## 2. Clean build

The package is built in the root `dist/ddr-ng-mcp` (like the library in `dist/ddr-ng`). `npm run build-mcp` already builds from scratch: it deletes `dist/ddr-ng-mcp` first, because `tsc` does not delete outputs of removed sources.

```bash
npm install                                  # only if root node_modules is missing or out of date
npm --prefix projects/ddr-ng-mcp install     # only if projects/ddr-ng-mcp/node_modules is missing
npm run build-mcp                            # dist/ddr-ng-mcp: server, generator, package.json, README and data/ddr-ng.json
```

Review every `[aviso]` printed by the generator. The goal is zero warnings: each one is fixed in the generator or the workspace (launch `ddr-mcp` if it is the generator), or justified to the user before publishing.

## 3. Validate the data

With a short `node` script in the scratchpad, check `dist/ddr-ng-mcp/data/ddr-ng.json`:

- `library.version`, `versions[0]` and `changelog[0].version` equal V. If the changelog for V is missing or empty, stop: it is prepared with `ddr-changelog` (or `/release`).
- Every `exports` entry of `projects/ddr-ng-lib/package.json` is in `entryPoints`.
- Every route of type `component`, `directive`, `pipe` or `service` in `src/app/app.routes.ts` has its element, with `description` in `en` and `es`. Match each route object on its own (routes of type `page`, such as `get-started`, have no element).
- No description or title is an untranslated i18n key (`/^[a-z0-9]+(\.[a-z0-9]+)+$/`).

Also run `npm run check-docs` and show the differences between docs and code: they do not block, but the user decides whether to fix them first with `ddr-docs`.

## 4. Server tests

```bash
npm run test-mcp               # scripts/smoke-test.mjs: starts the server over stdio and calls every tool, resource and prompt
```

Also check that `dist/ddr-ng-mcp/server/index.js` starts with the `#!/usr/bin/env node` shebang (needed for `npx ddr-ng-mcp`).

## 5. Package contents

`npm pack --dry-run ./dist/ddr-ng-mcp` from the root. Check that the package contains only `package.json`, `README.md`, `server/**` and `data/ddr-ng.json`: no `generator/`, `model.js`, `src/`, `scripts/`, `node_modules/` or files from the scratchpad. Note the package size and the file count.

Then show a short summary:

- Version V, whether it is the first MCP release, and whether `ddr-ng@V` is on npm.
- Generator warnings left (with their justification) and `check-docs` differences.
- Smoke test result.
- Package size and file list.

## 6. Confirmation and publishing

Ask with AskUserQuestion:

1. **Publish to npm**: `npm publish ./dist/ddr-ng-mcp` from the root (always with the `./` path: without it npm takes the name as a registry package). If npm asks for an OTP code or a login, do not ask for it in the chat: tell the user to run it themselves with `! npm publish ./dist/ddr-ng-mcp` (or `! npm run publish-mcp`, which also reruns build and tests). Afterwards confirm with `npm view ddr-ng-mcp@V version`.
2. **Nothing yet**: leave everything built and list what is left.

The root `dist/` is in `.gitignore`, so publishing leaves nothing to commit. If steps 2–3 changed the generator or the workspace, list those files and leave the commit to the user (or `/release`).

When done, remind the user how to use it: `claude mcp add ddr-ng -- npx -y ddr-ng-mcp`.
