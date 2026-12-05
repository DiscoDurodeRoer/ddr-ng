# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this repository is

Angular 22 workspace with two projects (see `angular.json`):

- **`ddr-ng-lib`** (`projects/ddr-ng-lib/`): the `ddr-ng` component library published to npm. Selector prefix `ddr`. Packaged with the `@angular/build:library` builder into `dist/ddr-ng`.
- **`ddr-ng`** (`src/`): the documentation/showcase app (ddr-ng.com), which **consumes the already built library** from `dist/ddr-ng`.

In addition, outside `angular.json`, there is a standalone Node package:

- **`ddr-ng-mcp`** (`projects/ddr-ng-mcp/`): an MCP server (stdio) with the library's full documentation for Claude. `npm run build` (from its folder, or `npm run build-mcp` from the root) generates `data/ddr-ng.json` by extracting the API from the `projects/ddr-ng-lib` code and the documentation from `src/app/showcase`, `src/app/pages` and `public/data`. Its API extractor (`src/generator/api.ts`) is the only one in the repository: it also generates `public/data/api.json` for the app (`npm run generate-api` from the root, which runs automatically before `npm start` and `npm run build-documentation`; requires `npm install` in `projects/ddr-ng-mcp`). It must be regenerated when the library or its showcases change. It is registered by `.mcp.json` at the root. `npm run check-docs` lists differences between showcases and code. See its `README.md`.

The major version of `ddr-ng` always matches Angular's major (branch `v22` ↔ Angular 22).

## Commands

```bash
npm run build-library          # ng build ddr-ng-lib --watch (builds the library into dist/ddr-ng in watch mode)
npm start                      # ng serve of the documentation app (http://localhost:4200)
npm run start-library          # ng serve on port 5200
npm run test-library           # library tests (Vitest, no watch)
npm run test-build-library     # library build + tests
npm run install-library-local  # library build + npm i ./dist/ddr-ng
npm run build-documentation    # production build of the documentation app
npm run publish                # build + tests + npm publish from dist/ddr-ng
```

Run a single test file (`@angular/build:unit-test` builder with the Vitest runner):

```bash
ng test ddr-ng-lib --watch false --include "components/button/**/*.spec.ts"
```

There is no linter configured (only Prettier as a dependency).

## Important development flow

The documentation app does **not** import the library source code: `tsconfig.json` maps `ddr-ng/*` to `./dist/ddr-ng/*`, and `package.json` installs `ddr-ng` as `file:dist/ddr-ng`. The app styles are also loaded from `node_modules/ddr-ng/resources/themes/*.scss`. Therefore:

1. The library must be built (`npm run build-library`) before serving or building the app.
2. Library changes only show up in the app after rebuilding it (watch mode does it automatically).
3. Inside the library itself, files also import each other through the public path (`import { DdrTooltipDirective } from 'ddr-ng/directives/tooltip'`), not through relative paths between entry points.

## Library architecture (`projects/ddr-ng-lib/`)

- **Secondary entry points**: each component/directive/pipe/service is a secondary entry point (`ddr-ng/components/button`, `ddr-ng/directives/tooltip`, `ddr-ng/pipes/safe`, `ddr-ng/toast`, `ddr-ng/translate`, `ddr-ng/providers/config`, etc.). Every folder has the same shape:
  ```
  <name>/
    index.ts          -> export * from './public-api'
    public-api.ts     -> exports the public parts of src/
    src/              -> ddr-<name>.component.{ts,html,scss}, ddr-<name>.spec.ts, bean/, services/...
  ```
  Entry points are declared in `exports` of `projects/ddr-ng-lib/package.json` (`"./components/button": "./components/button/public-api.ts"`); there is no `ng-package.json` anymore. The build configuration (output, assets, `allowedNonPeerDependencies`) is in the `build` target of `angular.json`. To add a new element, create that structure, add its entry in `exports`, add the export to the library's root `public-api.ts` and, if the app needs it with a new path pattern, to `paths` in `tsconfig.json`. The `/new-element <name>` skill (`.claude/skills/new-element/`) does this end to end: it agrees on the API and chains the `ddr-create`, `ddr-theme`, `ddr-a11y`, `ddr-tests` and `ddr-docs` agents.
- **Resolution of `ddr-ng/*`**: the app resolves it against `dist/ddr-ng` (`paths` in the root `tsconfig.json`). The library does not: `tsconfig.lib.json` overrides those `paths` (resolves through `exports`) and `tsconfig.spec.json` maps them to the source code, so tests do not need `dist`.
- **Minimal dependencies**: one goal of the library is to depend on as little as possible. Before adding a dependency (or a peer) it must be justified, preferring native Angular/browser APIs or own code; if a dependency stops being used, it is removed from `package.json` and from `allowedNonPeerDependencies` (in `angular.json`).
- **Code style**: standalone components, `ViewEncapsulation.None`, signal-based API (`input()`, `output()`, `signal`, `computed`, `effect`), `inject()` instead of the constructor, and Angular 22's `@Service()` decorator for services.
- **Bootstrap 5 + Bootstrap Icons base**: the library relies on Bootstrap (`^5.3`) and Bootstrap Icons (`^1.11`) as its visual base. Templates use Bootstrap classes (`btn`, `form-control`, `row`/`col-*`, `d-flex`…) and icons are written as `<i class="bi bi-...">`; the components' icon inputs (`icon`, `iconShowOptions`…) take Bootstrap Icons classes (e.g. `'bi bi-caret-down-fill'`). The library does **not** ship their CSS: consumers must add `bootstrap.min.css` and `bootstrap-icons.min.css` to `styles` in `angular.json` next to the theme (the documentation app does so and the README says so). When creating or modifying components, reuse Bootstrap classes and icons before custom styles.
- **Shared**:
  - `constants/` — `DdrConstantsService` exposes the constants of `constants-ddr.ts` (button modes, orientations, sizes, themes…). Components inject it and use it as the default values of their inputs.
  - `types/` — union types (`DdrTheme`, `DdrSize`, `DdrOrientation`…) derived from those constants.
  - `models/` — public data models (`DdrSelectItem`, `DdrAction`, `DdrButton`…). Component-specific models live in its `src/bean/`.
- **Global configuration**: `provideDdr({ theme, translate })` (`providers/config`) combines `provideDdrTheme` (applies the theme class to `<body>` through `DdrThemeService` in an app initializer) and `provideDdrTranslate` (`DdrTranslateService` loads `<path><language>.json` through HttpClient; used with the `ddrTranslate` pipe).
- **Themes**: `resources/themes/ddr-{blue,dark,purple}.scss` define SCSS variables and `@use` `resources/styles.scss` and `fonts.scss`. `resources/` is copied as an asset into the package. Bootstrap, bootstrap-icons and jquery are allowed direct dependencies (`allowedNonPeerDependencies`).
- **Tests**: Vitest + jsdom (`vitest.config.ts`), `*.spec.ts` next to the component, using `TestBed` and `vi`. `expect` messages are usually in Spanish.

## Documentation app architecture (`src/`)

- `app.routes.ts`: one lazy route (`loadComponent`) per library element (`ddr-button`, `ddr-translate-pipe`…). `data.title` and `data.type` (`page`, `component`, `pipe`, `service`, `directive`…) describe the page. To show up in the side menu it must also be added to `components/menu/bean/menu-items.ts`.
- `showcase/<x>-showcase/`: each page defines a `Documentation` object (see `showcase/base-showcase/bean/documentation`) with examples, inputs, outputs, styles, etc., and passes it to `BaseShowcaseComponent`, which renders tabs, tables and code highlighted with Prism. The live examples are in `showcases/<x>-showcase-N/`. Instead of copying code and tables (old way: `htmlCode`/`tsCode` as strings and `inputs`/`outputs` arrays), the new way is:
  - `examples[i].source: '<x>-showcase/showcases/<x>-showcase-N/<x>-showcase-N.component'`: the HTML/TS/SCSS is read from those files (they are copied as assets to `/showcase-src`, see `angular.json`, and loaded by `ShowcaseSourceService`).
  - `api: { inputs?, outputs?, selector? }`: the inputs/outputs tables come from `public/data/api.json`; entries in `api.inputs`/`api.outputs` override fields by name, add rows or hide them with `hidden: true`. The description uses the key `<prefix>.input.<name>` (or lowercase, or camelCase split by dots). Every page already uses it; overrides remain only where the generated data does not work.
- `public/data/`: static data loaded through `fetch` (`DataService`) or by the translation service: `i18n/{en,es}.json` (all the documentation texts, including changelog keys like `22.0.3.change.1`), `changelog.json`, `versions.json`, `languages.json` and `api.json` (generated, see `ddr-ng-mcp`).

## Publishing a version

The only source of the version is `version` in the root `package.json`. To bump it:

```bash
npm version 22.1.1     # or patch / minor / major
```

`.npmrc` has `git-tag-version=false`, so it neither commits nor tags. The `version` hook runs `npm run sync-version` (`scripts/sync-version.mjs`) and then `npm run build-mcp`. The script propagates the version to `projects/ddr-ng-lib/package.json`, `projects/ddr-ng-mcp/package.json`, both `README.md` files (badge and `npm install ddr-ng@X.Y.Z`) and `src/app/version.ts` (the `VERSION` constant, used by the header and get-started; not edited by hand). It also adds the version at the beginning of `public/data/versions.json` and an empty node in `public/data/changelog.json`. What remains manual is the changelog content and its translations in `public/data/i18n/*.json` (`ddr-changelog` agent). `npm run check-version` checks that everything matches without writing anything; `npm run publish` runs it before publishing. Do not write the version as a literal anywhere else: if it is needed somewhere new, add it to the script.

The `/release [X.Y.Z | patch | minor | major]` skill (`.claude/skills/release/`) runs this whole process: it bumps the version or resumes the one in preparation, launches `ddr-changelog`, regenerates `api.json` and the MCP, runs the checks and stops before committing, tagging or running `npm publish` to ask for confirmation. The `/release-mcp` skill (`.claude/skills/release-mcp/`) publishes `ddr-ng-mcp` with the same version: it never bumps it, and npm does not allow republishing a version, so MCP fixes after a release need a new library version.
