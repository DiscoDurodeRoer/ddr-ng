# ddr-ng-mcp

[MCP](https://modelcontextprotocol.io) (Model Context Protocol) server with the full documentation of the Angular library [ddr-ng](https://www.ddr-ng.com). It lets Claude (Claude Code, Claude Desktop or any MCP client) look up the real API of every component, directive, pipe and service, their examples, the guides, the themes and the changelog, instead of making up inputs or outputs.

The version of `ddr-ng-mcp` matches the version of `ddr-ng`.

## What it includes

The information is extracted from the workspace itself at build time (`npm run build`) and saved in `dist/ddr-ng-mcp/data/ddr-ng.json` (in the workspace root `dist`):

| Source | Information |
| --- | --- |
| `projects/ddr-ng-lib` (code) | Entry points, selectors, pipe names, `input()`/`model()`/`output()` with type, default value and whether they are required, public methods of services and pipes, interfaces, types, constants and functions (`provideDdr`...) |
| `src/app/showcase` | Descriptions, tables of inputs/outputs/parameters, templates, slots, translation keys, CSS classes and every example (HTML + TS + SCSS) |
| `src/app/pages` | Guides: get started, themes and translations |
| `public/data` | English and Spanish texts, changelog and versions |
| `resources/themes/*.scss` | SCSS variables of each theme |

## Tools

| Tool | What it is for |
| --- | --- |
| `ddr_overview` | Overview: version, installation, usage rules, index of elements and entry points |
| `ddr_list_elements` | Lists the elements, filtering by type (`component`, `directive`, `pipe`, `service`) or category |
| `ddr_get_element` | Full documentation of an element: import, selector, inputs, models, outputs, templates, slots, translations, CSS classes, related types, undocumented API and differences between docs and code |
| `ddr_get_examples` | Code of an element's examples (by number or filtering by title) |
| `ddr_search` | Text search in elements, types, guides, changelog and theme variables |
| `ddr_get_api` | Exact TypeScript declaration (`DdrSelectItem`, `DdrTheme`, `provideDdr`...) or all those of an entry point (`ddr-ng/types`) |
| `ddr_get_guide` | `get-started`, `themes` and `translate` guides |
| `ddr_get_theme` | SCSS variables of the themes |
| `ddr_get_changelog` | Changes per version |

Elements can be requested by id (`ddr-button`), class (`DdrButtonComponent`), selector, pipe name (`ddrTranslate`) or title (`toast service`). Every tool accepts `lang: 'en' | 'es'`.

It also exposes **resources** (`ddr-ng://overview`, `ddr-ng://elements/{id}`, `ddr-ng://guides/{id}`, `ddr-ng://changelog`) and the **prompt** `ddr_build_ui`.

## Build

```bash
cd projects/ddr-ng-mcp
npm install
npm run build        # builds the package in ../../dist/ddr-ng-mcp: server, generator and data/ddr-ng.json
npm test             # starts the server over stdio and tests every tool
npm run check-docs   # lists differences between the documentation and the library code
npm run inspect      # opens the MCP Inspector to try it by hand
```

From the workspace root: `npm run build-mcp`, `npm run test-mcp`, `npm run check-docs`, `npm run pack-mcp` (build + tests + `npm pack`, leaves `dist/ddr-ng-mcp-<version>.tgz` in the root to try the package before publishing) and `npm run publish-mcp`.

Like the library (`dist/ddr-ng`), the build output goes to the root `dist/ddr-ng-mcp`, which is the package published to npm. `scripts/dist.mjs` cleans that folder before each build and writes its `package.json` (without scripts or devDependencies) and this README. When run from `dist`, the server and the generator resolve their dependencies in the root `node_modules`, so `@modelcontextprotocol/sdk`, `zod` and `typescript` are also root devDependencies, with the same versions as here.

`npm run build` must be run again every time the library or its documentation changes.

## Using it with Claude

### Claude Code in this repository

The `.mcp.json` file at the root already registers the server. After building it, open Claude Code at the repository root and accept the `ddr-ng` server (or check it with `/mcp`).

### Claude Code in another project

```bash
claude mcp add ddr-ng -- node /path/to/ddr-ng/dist/ddr-ng-mcp/server/index.js
# or, once published on npm:
claude mcp add ddr-ng -- npx -y ddr-ng-mcp
```

### Claude Desktop

In `claude_desktop_config.json`:

```json
{
  "mcpServers": {
    "ddr-ng": {
      "command": "npx",
      "args": ["-y", "ddr-ng-mcp"],
      "env": { "DDR_NG_MCP_LANG": "es" }
    }
  }
}
```

### Environment variables

| Variable | Description |
| --- | --- |
| `DDR_NG_MCP_LANG` | Default language of the descriptions: `en` (default) or `es` |
| `DDR_NG_MCP_DATA` | Alternative path to the `ddr-ng.json` file |
| `DDR_NG_ROOT` | (Generator only) root of the ddr-ng workspace |

## Publishing

```bash
# from the workspace root: check-version + build + tests + npm publish ./dist/ddr-ng-mcp
npm run publish-mcp
```

The package only includes `server`, `data` and this README (not `generator`). The version is not edited by hand: `npm version` in the workspace root syncs it with the library's (`scripts/sync-version.mjs`), and the generator warns if they differ. In this repository, the `/release-mcp` Claude Code skill runs the whole process with its checks.

## Structure

```
projects/ddr-ng-mcp/
  src/
    model.ts               -> knowledge base types
    generator/generate.ts  -> extracts the workspace information into data/ddr-ng.json (and public/data/api.json)
    generator/api.ts       -> the only extractor of the library API (TypeScript type checker);
                              it also generates public/data/api.json for the app (`npm run generate-api`, --api-only)
    generator/common.ts    -> shared utilities (paths, translations, literal evaluation)
    generator/check-docs.ts-> docs ↔ code differences report
    server/index.ts        -> MCP server (stdio): tools, resources and prompt
    server/knowledge.ts    -> loading and lookup of elements
    server/render.ts       -> Markdown output
    server/search.ts       -> text search
  scripts/dist.mjs         -> cleans and prepares dist/ddr-ng-mcp (package.json and README)
  scripts/smoke-test.mjs   -> end-to-end test with the MCP client

dist/ddr-ng-mcp/           -> generated (not versioned): the package published to npm
  server/                  -> compiled server (published)
  generator/               -> compiled generator (not published)
  data/ddr-ng.json         -> knowledge base (published)
```
