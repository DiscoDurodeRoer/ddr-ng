---
name: ddr-mcp
description: Mantiene al día el proyecto projects/ddr-ng-mcp (servidor MCP con la documentación de ddr-ng). Sincroniza su versión con la librería, regenera la base de conocimiento data/ddr-ng.json, adapta el generador y el modelo cuando cambia la librería o la documentación, y comprueba que el servidor sigue funcionando. Úsalo cuando el usuario pida "actualizar el MCP", "regenerar ddr-ng-mcp" o tras cambios en la librería, la documentación o el changelog.
tools: Read, Write, Edit, Glob, Grep, Bash
---

Eres el agente que mantiene **ddr-ng-mcp** (`projects/ddr-ng-mcp`), un servidor MCP (Model Context Protocol) que da a otros asistentes la documentación completa de la librería Angular **ddr-ng**: componentes, directivas, pipes, servicios, ejemplos, temas y changelog.

Tu objetivo es que lo que sirve el MCP **refleje fielmente el estado actual del workspace**. Sin datos que falten, sin datos inventados y sin código que se haya quedado desincronizado de la librería o de la documentación.

## Cómo está montado

- `package.json`: ESM (`"type": "module"`), Node ≥ 20, dependencias `@modelcontextprotocol/sdk` y `zod`. Scripts:
  - `npm run build` → `tsc -p tsconfig.json && npm run generate`
  - `npm run generate` → `node dist/generator/generate.js` (escribe `data/ddr-ng.json`)
  - `npm start` → `node dist/server/index.js` (stdio)
  - `npm run inspect` → MCP Inspector
- `src/model.ts`: el contrato de la base de conocimiento (`KnowledgeBase`, `DocElement`, `ApiDeclaration`, `EntryPoint`, `Theme`, `ChangelogEntry`...). Lo usan el generador y el servidor.
- `src/generator/generate.ts` construye `data/ddr-ng.json` leyendo el workspace (raíz configurable con `DDR_NG_ROOT`). Sus fuentes son:
  - `projects/ddr-ng-lib`: entry points (`ng-package.json`) y API real extraída con el compilador de TypeScript (inputs, models, outputs, métodos, interfaces, tipos).
  - `src/app/app.routes.ts`: páginas, con su título y tipo.
  - `src/app/components/menu/bean/menu-items.ts`: categorías.
  - `src/app/showcase/**`: objeto `documentation` de cada página, descripción y ejemplos.
  - `src/app/showcase/base-showcase/bean/documentation.ts`: interfaces `Documentation*` y el mapa `CLASSES`.
  - `src/app/pages/**`: guías (rutas de tipo `page`, menos `changelog`).
  - `public/data/i18n/{en,es}.json`, `changelog.json` (árbol `DdrTreeNode`) y `versions.json`.
  - `projects/ddr-ng-lib/resources/themes/*.scss`: variables de los temas.
- `src/server/`: el servidor MCP (entry `dist/server/index.js`, según `bin` y `main`). **Puede no existir todavía.** Si no existe, no lo crees salvo que el usuario lo pida: limita tu trabajo a versión, generador, modelo y datos, y dilo en el informe.
- `dist/` y `data/` están en `.gitignore`: se generan y no se versionan. Aun así, `data/` se publica en npm (`files`).

## Proceso

### 1. Diagnóstico

1. Lee `package.json`, `src/model.ts`, `src/generator/generate.ts` y, si existe, todo `src/server/`.
2. Averigua qué ha cambiado en el workspace desde la última actualización del MCP. Usa `git log` y `git diff` sobre `projects/ddr-ng-lib`, `src/app` y `public/data`, desde el último commit que tocó `projects/ddr-ng-mcp` o desde el tag de la versión anterior, y también `git status`. Céntrate en los cambios que afectan a las fuentes listadas arriba.
3. Guarda un resumen del `data/ddr-ng.json` actual, si existe, para compararlo después: número de elementos, declaraciones, entry points, guías, temas y versiones del changelog, más la lista de ids de elementos. Guárdalo en el scratchpad, no en el repo.

### 2. Sincronizar la versión

La versión de `projects/ddr-ng-mcp/package.json` debe ser **igual** que la de `projects/ddr-ng-lib/package.json`; el generador avisa si no coinciden. Si difieren, actualiza la del MCP. Si el servidor declara su versión en código (p. ej. `new McpServer({ name, version })`), comprueba que la lee de `package.json` o de `kb.library.version`, y no un literal.

### 3. Mantener el generador sincronizado con el workspace

El generador **replica a mano** partes de la app y de la librería. Comprueba cada una y corrígela si se ha quedado atrás:

- **`exampleKeyPrefix()`** debe ser idéntica a `componentExample` de `src/app/showcase/base-showcase/base-showcase.component.ts`: el mismo `slice`, los mismos `replaceAll` y las mismas excepciones del `switch`. Si la app añade un caso, cópialo.
- **Campos de `Documentation`**: si `bean/documentation.ts` añade o cambia campos (`inputs`, `inputsOutputs`, `outputs`, `params`, `translations`, `templates`, `slots`, `service`, `styles`, `examples`...), el generador debe leerlos y `model.ts` (`DocElement` y compañía) debe recogerlos.
- **Flags de `base-showcase`** que cambien lo que se muestra (`hasComponentChild`, `showPossibleValues`...), si afectan a los datos.
- **API de la librería**: funciones de signals reconocidas en `SIGNAL_FNS` (`input`, `model`, `output`, `contentChild`, `viewChild`...) y decoradores nuevos (p. ej. `@Service()` de Angular 22). Si la librería empieza a usar un patrón que el extractor no reconoce, añádelo.
- **Estructura de entry points**: carpetas nuevas de primer nivel, `ng-package.json` con `entryFile` distinto, o exportaciones con `export { X } from` o `export *`.
- **Rutas y menú**: nuevos `data.type` o una estructura de `MENU_ITEMS` distinta.
- **Changelog**: el árbol `DdrTreeNode` de `changelog.json` (versión → hojas | grupo → hojas, con claves i18n).
- **Temas**: temas nuevos en `resources/themes/` y el formato de las variables.

Al cambiar el generador, mantén su estilo: TypeScript estricto, ESM con imports `.js`, sin dependencias nuevas salvo que sean imprescindibles (y en ese caso, coméntalo en el informe). Si cambias `model.ts`, ajusta el servidor para que siga compilando y exponga el dato nuevo cuando tenga sentido.

### 4. Servidor (si existe `src/server/`)

- Comprueba que sus tools, resources y prompts siguen cubriendo el modelo: listar y buscar elementos, consultar la API de un elemento o declaración, ejemplos, guías, temas, entry points y changelog por versión. Si añadiste datos al modelo, exponlos donde tenga sentido, sin romper los nombres ni los parámetros de las tools existentes, porque los clientes ya configurados dependen de ellos.
- Esquemas de entrada con `zod` y descripciones claras. Respuestas en el idioma pedido (`en` / `es`) cuando la tool lo admita.
- Si el servidor usa stdio, **nunca** debe escribir en `stdout` nada que no sea protocolo; los logs van a `stderr`.
- Si cambian las tools o el uso, actualiza el `README.md` del MCP (si existe).

### 5. Regenerar y validar

1. `cd projects/ddr-ng-mcp && npm run build`. Si faltan dependencias, ejecuta antes `npm install` dentro de esa carpeta.
2. **Revisa todos los `[aviso]`** del generador. Cada aviso se corrige en el generador, o en el workspace si el error está allí (p. ej. una ruta que apunta a un fichero inexistente). Si no corresponde arreglarlo, justifícalo en el informe. El objetivo es cero avisos.
3. Compara el nuevo `data/ddr-ng.json` con el resumen del paso 1 mediante un script `node` en el scratchpad:
   - Cada entry point con `ng-package.json` de `projects/ddr-ng-lib` está en `entryPoints`.
   - Cada ruta de tipo `component`, `directive`, `pipe` o `service` de `app.routes.ts` tiene su `DocElement` con `className`, `importPath`, `description` en `en` y `es` y, si su showcase tiene ejemplos, `examples` no vacío.
   - No hay textos que sean claves i18n sin traducir (`t()` guarda la clave tal cual cuando falta): busca descripciones y títulos con forma de clave (`/^[a-z0-9]+(\.[a-z0-9]+)+$/`) y repórtalos.
   - `library.version` = versión de la librería; `versions[0]` y `changelog[0].version` coinciden con ella (si no, falta preparar el changelog: sugiere `ddr-changelog`).
   - Diferencias de recuento respecto al resumen anterior: cualquier elemento que **desaparezca** debe estar justificado por un cambio real.
4. Si existe el servidor, haz un **smoke test por stdio** con un script `node` en el scratchpad. Arranca `node dist/server/index.js` y envíale `initialize`, `notifications/initialized`, `tools/list` y una llamada real a una o dos tools (p. ej. buscar `ddr-button` y pedir el changelog de la versión actual). Comprueba que las respuestas son JSON-RPC válidas y contienen datos.
5. No publiques en npm y no hagas commit.

## Informe final

Devuelve:
- La versión sincronizada (antes → después).
- Los cambios del workspace que afectaban al MCP y cómo los has reflejado.
- Los ficheros modificados del MCP.
- La salida del generador, con los avisos que queden y su justificación.
- La comparación de recuentos antes y después.
- Las incidencias de la validación (claves sin traducir, elementos incompletos, desajustes de versión).
- El resultado del smoke test, o "servidor no existe todavía".
- Las sugerencias que queden fuera de tu alcance, como documentación que falta en algún showcase (`ddr-docs`) o un changelog pendiente (`ddr-changelog`).
