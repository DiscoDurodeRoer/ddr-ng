# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Qué es este repositorio

Workspace de Angular 22 con dos proyectos (ver `angular.json`):

- **`ddr-ng-lib`** (`projects/ddr-ng-lib/`): la librería de componentes `ddr-ng` que se publica en npm. Prefijo de selectores `ddr`. Se empaqueta con ng-packagr en `dist/ddr-ng`.
- **`ddr-ng`** (`src/`): la aplicación de documentación/showcase (ddr-ng.com), que **consume la librería ya compilada** desde `dist/ddr-ng`.

Además, fuera de `angular.json`, hay un paquete Node independiente:

- **`ddr-ng-mcp`** (`projects/ddr-ng-mcp/`): servidor MCP (stdio) con toda la documentación de la librería para Claude. `npm run build` (desde su carpeta, o `npm run build-mcp` desde la raíz) genera `data/ddr-ng.json` extrayendo la API del código de `projects/ddr-ng-lib` y la documentación de `src/app/showcase`, `src/app/pages` y `public/data`. Hay que regenerarlo cuando cambien la librería o sus showcases. Lo registra `.mcp.json` en la raíz. `npm run check-docs` lista diferencias entre showcases y código. Ver su `README.md`.

La versión mayor de `ddr-ng` siempre coincide con la mayor de Angular (rama `v22` ↔ Angular 22).

## Comandos

```bash
npm run build-library          # ng build ddr-ng-lib --watch (compila la librería a dist/ddr-ng en modo watch)
npm start                      # ng serve de la app de documentación (http://localhost:4200)
npm run start-library          # ng serve en el puerto 5200
npm run test-library           # tests de la librería (Vitest, sin watch)
npm run test-build-library     # build de la librería + tests
npm run install-library-local  # build de la librería + npm i ./dist/ddr-ng
npm run build-documentation    # build de producción de la app de documentación
npm run publish                # build + tests + npm publish desde dist/ddr-ng
```

Ejecutar un solo fichero de test (builder `@angular/build:unit-test` con runner Vitest):

```bash
ng test ddr-ng-lib --watch false --include "components/button/**/*.spec.ts"
```

No hay linter configurado (sólo Prettier como dependencia).

## Flujo de desarrollo importante

La app de documentación **no** importa el código fuente de la librería: `tsconfig.json` mapea `ddr-ng/*` a `./dist/ddr-ng/*`, y `package.json` instala `ddr-ng` como `file:dist/ddr-ng`. Los estilos de la app también se cargan desde `node_modules/ddr-ng/resources/themes/*.scss`. Por tanto:

1. Hay que compilar la librería (`npm run build-library`) antes de servir o compilar la app.
2. Los cambios en la librería sólo se ven en la app tras recompilarla (el modo watch lo hace automáticamente).
3. Dentro de la propia librería, los ficheros también se importan entre sí por la ruta pública (`import { DdrTooltipDirective } from 'ddr-ng/directives/tooltip'`), no por rutas relativas entre entry points.

## Arquitectura de la librería (`projects/ddr-ng-lib/`)

- **Entry points secundarios**: cada componente/directiva/pipe/servicio es un entry point propio de ng-packagr (`ddr-ng/components/button`, `ddr-ng/directives/tooltip`, `ddr-ng/pipes/safe`, `ddr-ng/toast`, `ddr-ng/translate`, `ddr-ng/providers/config`, etc.). Cada carpeta tiene la misma forma:
  ```
  <nombre>/
    index.ts          -> export * from './public-api'
    public-api.ts     -> exporta lo público de src/
    ng-package.json   -> { "lib": { "entryFile": "public-api.ts" } }
    src/              -> ddr-<nombre>.component.{ts,html,scss}, ddr-<nombre>.spec.ts, bean/, services/...
  ```
  Al añadir un elemento nuevo hay que crear esa estructura, añadir la exportación en el `public-api.ts` raíz de la librería y, si la app lo necesita con un patrón de ruta nuevo, en `paths` de `tsconfig.json`.
- **Mínimas dependencias**: un objetivo de la librería es depender de lo menos posible. Antes de añadir una dependencia (o un peer) hay que justificarla y preferir APIs nativas de Angular/navegador o código propio; si una dependencia deja de usarse, se elimina de `package.json` y de `allowedNonPeerDependencies`.
- **Estilo de código**: componentes standalone, `ViewEncapsulation.None`, API basada en signals (`input()`, `output()`, `signal`, `computed`, `effect`), `inject()` en lugar de constructor, y el decorador `@Service()` de Angular 22 para servicios.
- **Base Bootstrap 5 + Bootstrap Icons**: la librería se apoya en Bootstrap (`^5.3`) y Bootstrap Icons (`^1.11`) como base visual. Las plantillas usan clases de Bootstrap (`btn`, `form-control`, `row`/`col-*`, `d-flex`…) y los iconos se ponen como `<i class="bi bi-...">`; los inputs de icono de los componentes (`icon`, `iconShowOptions`…) reciben clases de Bootstrap Icons (p. ej. `'bi bi-caret-down-fill'`). La librería **no** incluye su CSS: quien la consume debe añadir `bootstrap.min.css` y `bootstrap-icons.min.css` en `styles` de `angular.json` junto al tema (así lo hace la app de documentación y lo indica el README). Al crear o modificar componentes, reutilizar clases e iconos de Bootstrap antes que estilos propios.
- **Compartidos**:
  - `constants/` — `DdrConstantsService` expone las constantes de `constants-ddr.ts` (modos de botón, orientaciones, tamaños, temas…). Los componentes la inyectan y la usan como valores por defecto de sus inputs.
  - `types/` — tipos unión (`DdrTheme`, `DdrSize`, `DdrOrientation`…) derivados de esas constantes.
  - `models/` — modelos de datos públicos (`DdrSelectItem`, `DdrAction`, `DdrButton`…). Los modelos específicos de un componente viven en su `src/bean/`.
- **Configuración global**: `provideDdr({ theme, translate })` (`providers/config`) combina `provideDdrTheme` (aplica la clase del tema al `<body>` mediante `DdrThemeService` en un app initializer) y `provideDdrTranslate` (`DdrTranslateService` carga `<path><idioma>.json` por HttpClient; se usa con el pipe `ddrTranslate`).
- **Temas**: `resources/themes/ddr-{blue,dark,purple}.scss` definen variables SCSS y `@use` `resources/styles.scss` y `fonts.scss`. `resources/` se copia como asset al paquete. Bootstrap, bootstrap-icons y jquery son dependencias directas permitidas (`allowedNonPeerDependencies`).
- **Tests**: Vitest + jsdom (`vitest.config.ts`), `*.spec.ts` junto al componente, usando `TestBed` y `vi`. Los mensajes de `expect` suelen estar en español.

## Arquitectura de la app de documentación (`src/`)

- `app.routes.ts`: una ruta lazy (`loadComponent`) por elemento de la librería (`ddr-button`, `ddr-translate-pipe`…). `data.title` y `data.type` (`page`, `component`, `pipe`, `service`, `directive`…) describen la página. Para que aparezca en el menú lateral también hay que añadirla en `components/menu/bean/menu-items.ts`.
- `showcase/<x>-showcase/`: cada página define un objeto `Documentation` (ver `showcase/base-showcase/bean/documentation`) con ejemplos (`htmlCode`/`tsCode` como strings), inputs, outputs, estilos, etc., y lo pasa a `BaseShowcaseComponent`, que renderiza pestañas, tablas y el código resaltado con Prism. Los ejemplos vivos están en `showcases/<x>-showcase-N/`.
- `public/data/`: datos estáticos que se cargan por `fetch` (`DataService`) o por el servicio de traducción: `i18n/{en,es}.json` (todos los textos de la documentación, incluidas las claves del changelog como `22.0.3.change.1`), `changelog.json`, `versions.json`, `languages.json`.

## Publicar una versión

Según los commits `version X.Y.Z`, al subir versión se actualizan: `version` en `package.json` raíz y en `projects/ddr-ng-lib/package.json`, la versión en `README.md` y `projects/ddr-ng-lib/README.md` (badge y `npm install ddr-ng@X.Y.Z`), y en la app `public/data/versions.json`, `public/data/changelog.json` y las traducciones del changelog en `public/data/i18n/*.json`. También `version` en `projects/ddr-ng-mcp/package.json` (el generador del MCP avisa si no coincide) y regenerar el MCP con `npm run build-mcp`.
