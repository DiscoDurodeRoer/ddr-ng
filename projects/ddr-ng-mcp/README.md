# ddr-ng-mcp

Servidor [MCP](https://modelcontextprotocol.io) (Model Context Protocol) con toda la documentación de la librería Angular [ddr-ng](https://www.ddr-ng.com). Permite que Claude (Claude Code, Claude Desktop o cualquier cliente MCP) consulte la API real de cada componente, directiva, pipe y servicio, sus ejemplos, las guías, los temas y el changelog, en lugar de inventarse inputs u outputs.

La versión de `ddr-ng-mcp` coincide con la de `ddr-ng`.

## Qué incluye

La información se extrae al compilar (`npm run build`) del propio workspace y se guarda en `data/ddr-ng.json`:

| Fuente | Información |
| --- | --- |
| `projects/ddr-ng-lib` (código) | Entry points, selectores, nombres de pipes, `input()`/`model()`/`output()` con tipo, valor por defecto y obligatoriedad, métodos públicos de servicios y pipes, interfaces, tipos, constantes y funciones (`provideDdr`...) |
| `src/app/showcase` | Descripciones, tablas de inputs/outputs/parámetros, templates, slots, claves de traducción, clases CSS y todos los ejemplos (HTML + TS + SCSS) |
| `src/app/pages` | Guías: get started, temas y traducciones |
| `public/data` | Textos en inglés y español, changelog y versiones |
| `resources/themes/*.scss` | Variables SCSS de cada tema |

## Tools

| Tool | Para qué sirve |
| --- | --- |
| `ddr_overview` | Visión general: versión, instalación, reglas de uso, índice de elementos y entry points |
| `ddr_list_elements` | Lista los elementos, filtrando por tipo (`component`, `directive`, `pipe`, `service`) o categoría |
| `ddr_get_element` | Documentación completa de un elemento: import, selector, inputs, models, outputs, templates, slots, traducciones, clases CSS, tipos relacionados, API sin documentar y diferencias entre docs y código |
| `ddr_get_examples` | Código de los ejemplos de un elemento (por número o filtrando por título) |
| `ddr_search` | Búsqueda por texto en elementos, tipos, guías, changelog y variables de tema |
| `ddr_get_api` | Declaración TypeScript exacta (`DdrSelectItem`, `DdrTheme`, `provideDdr`...) o todas las de un entry point (`ddr-ng/types`) |
| `ddr_get_guide` | Guías `get-started`, `themes` y `translate` |
| `ddr_get_theme` | Variables SCSS de los temas |
| `ddr_get_changelog` | Cambios por versión |

Los elementos se pueden pedir por id (`ddr-button`), clase (`DdrButtonComponent`), selector, nombre del pipe (`ddrTranslate`) o título (`toast service`). Todas las tools aceptan `lang: 'en' | 'es'`.

También expone **resources** (`ddr-ng://overview`, `ddr-ng://elements/{id}`, `ddr-ng://guides/{id}`, `ddr-ng://changelog`) y el **prompt** `ddr_build_ui`.

## Compilar

```bash
cd projects/ddr-ng-mcp
npm install
npm run build        # compila TypeScript y genera data/ddr-ng.json
npm test             # arranca el servidor por stdio y prueba todas las tools
npm run check-docs   # lista diferencias entre la documentación y el código de la librería
npm run inspect      # abre el MCP Inspector para probarlo a mano
```

Desde la raíz del workspace: `npm run build-mcp`, `npm run test-mcp` y `npm run check-docs`.

Hay que volver a ejecutar `npm run build` cada vez que cambie la librería o su documentación.

## Usarlo con Claude

### Claude Code en este repositorio

El fichero `.mcp.json` de la raíz ya registra el servidor. Tras compilarlo, abre Claude Code en la raíz del repositorio y acepta el servidor `ddr-ng` (o compruébalo con `/mcp`).

### Claude Code en otro proyecto

```bash
claude mcp add ddr-ng -- node /ruta/a/ddr-ng/projects/ddr-ng-mcp/dist/server/index.js
# o, una vez publicado en npm:
claude mcp add ddr-ng -- npx -y ddr-ng-mcp
```

### Claude Desktop

En `claude_desktop_config.json`:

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

### Variables de entorno

| Variable | Descripción |
| --- | --- |
| `DDR_NG_MCP_LANG` | Idioma por defecto de las descripciones: `en` (por defecto) o `es` |
| `DDR_NG_MCP_DATA` | Ruta alternativa al fichero `ddr-ng.json` |
| `DDR_NG_ROOT` | (Solo el generador) raíz del workspace de ddr-ng |

## Publicar

```bash
cd projects/ddr-ng-mcp
npm run build && npm test
npm publish
```

El paquete solo incluye `dist/server`, `data` y este README. Al subir de versión la librería, actualiza también `version` en `projects/ddr-ng-mcp/package.json` (el generador avisa si no coinciden).

## Estructura

```
projects/ddr-ng-mcp/
  src/
    model.ts               -> tipos de la base de conocimiento
    generator/generate.ts  -> extrae la información del workspace a data/ddr-ng.json
    generator/check-docs.ts-> informe de diferencias docs ↔ código
    server/index.ts        -> servidor MCP (stdio): tools, resources y prompt
    server/knowledge.ts    -> carga y búsqueda de elementos
    server/render.ts       -> salida en Markdown
    server/search.ts       -> búsqueda por texto
  scripts/smoke-test.mjs   -> test de extremo a extremo con el cliente MCP
  data/ddr-ng.json         -> generado (no se versiona)
```
