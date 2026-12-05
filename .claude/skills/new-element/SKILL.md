---
name: new-element
description: Creates a complete new element of the ddr-ng library (component, directive or pipe) by coordinating the project agents. Agrees on the API with the user and then chains ddr-create, ddr-theme, ddr-a11y, ddr-tests and ddr-docs, regenerates api.json and the MCP and verifies builds and tests. Use it when the user types /new-element or asks for "a complete new component", "create ddr-X with tests and documentation" or "add an element to the library end to end".
argument-hint: "<name> [description]"
---

# /new-element

Create the element described in `$ARGUMENTS` end to end: code, themes, accessibility, tests, documentation and MCP. You coordinate in the main conversation and the agents do each part. **Do not commit.**

Each agent starts with no context: in every call give it the agreed spec (step 2), the file paths and a summary of what the previous agents did. Do not ask it to infer again something already decided.

## 1. Gather the information

Take what you can from `$ARGUMENTS` and the conversation. Ask with **a single** AskUserQuestion only what is missing:

- **Name** in kebab-case with no prefix (`rating` → `ddr-rating`).
- **Type**: component, directive or pipe (decides the folder: `components/`, `directives/`, `pipes/`).
- **What it does** and whether it is a **form control**.
- Whether it has **its own colors** (needs a block in the themes).
- **Menu category** in the documentation: `menu.data`, `menu.buttons`, `menu.form`, `menu.composite`, `menu.others`, `menu.directives`, `menu.services` or `menu.pipes`.

Check with Glob that `projects/ddr-ng-lib/<folder>/<name>` does not exist yet and search with `mcp__ddr-ng__ddr_search` for anything similar in the library. If there is, tell the user in case it is better to extend it instead of creating another one.

## 2. Agree on the API (before writing code)

Read the most similar existing element and `projects/ddr-ng-lib/constants/` and `types/`. Propose a short spec:

- Selector and class (`ddr-<name>`, `Ddr<Name>Component`).
- Inputs, models and outputs with type and default value. Reuse the names the library already uses (`size`, `theme`, `orientation`, `icon`, `label`, `name`, `disabled`, `ariaLabel`…), the types in `types/` and the default values from `DdrConstantsService`.
- Bootstrap and Bootstrap Icons classes it will use, instead of custom styles.
- New dependencies: none, unless strongly justified (the library depends on as little as possible).

Show it and wait for the user to approve or correct it. Changing the API now is cheap; later it affects tests, themes and documentation.

## 3. Chain the agents

Announce each one in one line when it starts and summarize its report in two or three lines when it ends. If one fails or leaves the build or the tests broken, stop and fix it (or ask) before continuing.

1. **`ddr-create`**: creates the structure, the entry point in `exports` and the root `public-api.ts`, the smoke test and, if it has colors, the block in the three themes. Give it the full approved spec.
2. **`ddr-theme`** (only if it has colors): reviews the block `ddr-create` added in `ddr-blue`, `ddr-dark` and `ddr-purple`, that it uses each theme's variables and has enough contrast.
3. **`ddr-a11y`**: audits and fixes the newly created element (semantics, ARIA, keyboard, focus). If it proposes changing the approved public API, check with the user first.
4. **`ddr-tests`** and **`ddr-docs`**, in parallel (they touch different files):
   - `ddr-tests`: extends the smoke test with inputs, outputs, states and the keyboard behavior `ddr-a11y` added.
   - `ddr-docs`: creates the showcase with examples, the route in `app.routes.ts`, the menu entry in the chosen category and the `es` and `en` translations. It must **not** touch the changelog.

## 4. Regenerate and verify

```bash
npx ng build ddr-ng-lib
npm run test-library
npm run generate-api
npx ng build ddr-ng --configuration development
npm run build-mcp
npm run check-docs
```

If the MCP generator or `check-docs` fail because of the new element, launch **`ddr-mcp`** or **`ddr-docs`** with the error.

## 5. Final report

- Element created: selector, entry point (`ddr-ng/<folder>/<name>`) and final API (if it changed from the approved one, say why).
- Created and modified files, grouped by library, themes, tests, documentation and MCP.
- Result of each check in step 4.
- Pending items: warnings from `ddr-a11y` or `check-docs` that were left, and a reminder that the change will go into the changelog when running `/release` (or with `ddr-changelog`).
