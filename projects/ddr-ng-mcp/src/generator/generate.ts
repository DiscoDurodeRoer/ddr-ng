/**
 * Genera `data/ddr-ng.json`, la base de conocimiento que sirve el MCP.
 *
 * Fuentes (todas dentro de este workspace):
 *  - projects/ddr-ng-lib        -> entry points y API real (inputs, outputs, models, métodos, interfaces, tipos...)
 *  - src/app/app.routes.ts      -> páginas de la documentación
 *  - src/app/showcase/**        -> objeto `documentation` (tablas de API, estilos, ejemplos) y descripción
 *  - src/app/pages/**           -> guías (get started, temas, traducciones)
 *  - public/data                -> traducciones en/es, changelog y versiones
 *  - resources/themes/*.scss    -> variables de los temas
 *
 * Salidas:
 *  - data/ddr-ng.json          -> base de conocimiento del MCP
 *  - public/data/api.json      -> inputs y outputs por selector para la app de documentación (ver api.ts)
 *
 * Uso: node dist/ddr-ng-mcp/generator/generate.js [--api-only]  (desde la raíz)  (opcional: DDR_NG_ROOT=<raíz del workspace>)
 *   --api-only  genera sólo public/data/api.json
 */
import fs from 'node:fs';
import path from 'node:path';
import ts from 'typescript';
import type {
  ApiDeclaration,
  ChangelogEntry,
  DocElement,
  DocExample,
  DocRow,
  Guide,
  I18nText,
  KnowledgeBase,
  Theme,
  ThemeVariable,
} from '../model.js';
import { buildApi, buildAppApi, type AppApiElement, type AppApiItem } from './api.js';
import {
  APP_DIR,
  LIB_DIR,
  MCP_DIR,
  OUT_DIR,
  PUBLIC_DATA_DIR,
  asString,
  dedent,
  decodeEntities,
  evalNode,
  exampleKeyPrefix,
  findInitializer,
  kebab,
  parseTs,
  readJson,
  readText,
  rel,
  stripSuffix,
  t,
  walk,
  warn,
  warnings,
} from './common.js';

const OUT_FILE = path.join(OUT_DIR, 'data/ddr-ng.json');
const APP_API_FILE = path.join(PUBLIC_DATA_DIR, 'api.json');
const SITE_URL = 'https://www.ddr-ng.com';

// ---------------------------------------------------------------------------
// HTML -> Markdown (guías y descripciones)
// ---------------------------------------------------------------------------

function translateInterpolations(html: string): { en: string; es: string } {
  const replace = (lang: 'en' | 'es') =>
    html.replace(/\{\{\s*'([^']+)'\s*\|\s*ddrTranslate\s*\}\}/g, (_, key: string) => t(key)[lang]);
  return { en: replace('en'), es: replace('es') };
}

function htmlToMarkdown(html: string, tables: Record<string, string> = {}): string {
  const blocks: string[] = [];
  const keep = (md: string) => `\n\n@@BLOCK${blocks.push(md) - 1}@@\n\n`;

  let s = html.replace(/\r\n/g, '\n');
  s = s.replace(/<!--[\s\S]*?-->/g, '');
  s = s.replace(/<pre[^>]*>\s*<code([^>]*)>([\s\S]*?)<\/code>\s*<\/pre>/g, (_, attrs: string, code: string) => {
    const lang = attrs.match(/language-([\w-]+)/)?.[1] ?? '';
    return keep('```' + lang + '\n' + dedent(decodeEntities(code.replace(/<[^>]+>/g, ''))) + '\n```');
  });
  s = s.replace(/<ddr-table[\s\S]*?\[items\]="(\w+)"[\s\S]*?<\/ddr-table>/g, (_, prop: string) => keep(tables[prop] ?? ''));
  s = s.replace(/<(ddr-button|ng-template|button)\b[\s\S]*?(\/>|<\/\1>)/g, '');
  s = s.replace(/<img[^>]*alt="([^"]*)"[^>]*>/g, (_, alt: string) => (alt ? `_[${alt}]_` : ''));
  s = s.replace(/<(?:span|div|p)[^>]*class="[^"]*\bh([1-6])\b[^"]*"[^>]*>([\s\S]*?)<\/(?:span|div|p)>/g, (_, lvl: string, text: string) =>
    keep('#'.repeat(Math.min(6, Number(lvl) + 1)) + ' ' + text.trim()),
  );
  s = s.replace(/<h([1-6])[^>]*>([\s\S]*?)<\/h\1>/g, (_, lvl: string, text: string) => keep('#'.repeat(Number(lvl) + 1) + ' ' + text.trim()));
  s = s.replace(/<li[^>]*>([\s\S]*?)<\/li>/g, (_, text: string) => `\n- ${text.trim()}\n`);
  s = s.replace(/<code[^>]*>([\s\S]*?)<\/code>/g, (_, text: string) => '`' + decodeEntities(text) + '`');
  s = s.replace(/<(strong|b)>([\s\S]*?)<\/\1>/g, '**$2**');
  s = s.replace(/<a[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/g, '[$2]($1)');
  s = s.replace(/<br\s*\/?>/g, '\n');
  s = s.replace(/<\/(p|div|span|ul|ol)>/g, '\n\n');
  s = s.replace(/<[^>]+>/g, '');
  s = decodeEntities(s);
  s = s
    .split('\n')
    .map((l) => l.trim())
    .join('\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
  return s.replace(/@@BLOCK(\d+)@@/g, (_, i: string) => blocks[Number(i)]);
}

function markdownTable(headers: string[], rows: (string | undefined)[][]): string {
  const cell = (v: string | undefined) => (v ?? '').replace(/\|/g, '\\|').replace(/\n/g, ' ');
  return [
    `| ${headers.join(' | ')} |`,
    `| ${headers.map(() => '---').join(' | ')} |`,
    ...rows.map((r) => `| ${r.map(cell).join(' | ')} |`),
  ].join('\n');
}


// ---------------------------------------------------------------------------
// Documentación (app)
// ---------------------------------------------------------------------------

interface RouteInfo {
  path: string;
  title: string;
  type: string;
  file?: string;
}

function readRoutes(): RouteInfo[] {
  const file = path.join(APP_DIR, 'app.routes.ts');
  const sf = parseTs(file);
  const routesInit = findInitializer(sf, 'routes');
  if (!routesInit || !ts.isArrayLiteralExpression(routesInit)) throw new Error('No se pudo leer app.routes.ts');
  const routes: RouteInfo[] = [];
  for (const el of routesInit.elements) {
    if (!ts.isObjectLiteralExpression(el)) continue;
    const value = evalNode(el) as Record<string, any>;
    if (typeof value.path !== 'string' || value.path === '**' || !value.path) continue;
    let importPath: string | undefined;
    walk(el, (n) => {
      if (ts.isCallExpression(n) && n.expression.kind === ts.SyntaxKind.ImportKeyword && ts.isStringLiteral(n.arguments[0]!)) {
        importPath = (n.arguments[0] as ts.StringLiteral).text;
      }
    });
    routes.push({
      path: value.path,
      title: asString(value.data?.title) ?? value.path,
      type: asString(value.data?.type) ?? 'page',
      file: importPath ? path.resolve(APP_DIR, importPath + '.ts') : undefined,
    });
  }
  return routes;
}

function readMenuCategories(): Map<string, string> {
  const file = path.join(APP_DIR, 'components/menu/bean/menu-items.ts');
  const categories = new Map<string, string>();
  if (!fs.existsSync(file)) return categories;
  const init = findInitializer(parseTs(file), 'MENU_ITEMS');
  if (!init) return categories;
  const visit = (nodes: any[], parent?: string) => {
    for (const node of nodes ?? []) {
      const route = asString(node?.data?.route);
      if (route && parent) categories.set(route.replace(/^\//, ''), parent);
      if (Array.isArray(node?.children)) visit(node.children, asString(node.name));
    }
  };
  visit(evalNode(init));
  return categories;
}


function readSharedClasses(): Record<string, string> {
  const file = path.join(APP_DIR, 'showcase/base-showcase/bean/documentation.ts');
  const init = findInitializer(parseTs(file), 'CLASSES');
  const classes: Record<string, string> = {};
  if (!init) return classes;
  for (const [name, value] of Object.entries(evalNode(init) as Record<string, any>)) {
    if (typeof value?.htmlCode === 'string') classes[name] = dedent(value.htmlCode);
  }
  return classes;
}

function toRows(items: any[] | undefined): DocRow[] {
  return (items ?? []).map((wrapper) => {
    const item = wrapper?.item ?? wrapper ?? {};
    const row: DocRow = { name: asString(item.name) ?? '' };
    if (item.component !== undefined) row.component = asString(item.component);
    if (item.description !== undefined) row.description = t(asString(item.description));
    if (item.type !== undefined) row.type = asString(item.type);
    if (item.required !== undefined) row.required = Boolean(item.required);
    if (item.default !== undefined) row.default = asString(item.default);
    if (item.values !== undefined) row.values = asString(item.values);
    return row;
  });
}

/**
 * Filas de inputs, inputs/outputs (models) u outputs de un showcase con `documentation.api`: las
 * generadas del código con las sobrescrituras del showcase (misma lógica que BaseShowcaseComponent.loadApi).
 */
function apiRows(
  appApi: Record<string, AppApiElement>,
  api: Record<string, any>,
  defaultSelector: string,
  section: 'inputs' | 'inputsOutputs' | 'outputs',
): DocRow[] {
  const raw = api['selector'];
  const selectors: string[] = (Array.isArray(raw) ? raw : [raw ?? defaultSelector]).map((s: unknown) => asString(s)!);
  const withComponent = selectors.length > 1;
  const rows: (Record<string, any> & { name: string })[] = [];
  for (const selector of selectors) {
    const element = appApi[selector];
    if (!element) {
      warn(`${selector} no está en la API generada (documentation.api del showcase)`);
      continue;
    }
    const items: AppApiItem[] =
      section === 'outputs' ? element.outputs : element.inputs.filter((i) => Boolean(i.model) === (section === 'inputsOutputs'));
    rows.push(...items.map((item) => ({ ...item, component: withComponent ? selector : undefined })));
  }
  for (const override of (api[section] ?? []) as Record<string, unknown>[]) {
    const values = Object.fromEntries(Object.entries(override).map(([k, v]) => [k, typeof v === 'boolean' ? v : asString(v)]));
    const name = values['name'] as string | undefined;
    if (!name) continue;
    const row = rows.find((r) => r.name === name && (values['component'] === undefined || r['component'] === values['component']));
    if (row) Object.assign(row, values);
    else rows.push({ ...values, name });
  }
  return rows
    .filter((r) => !r['hidden'])
    .map((r) => {
      const row: DocRow = { name: r.name };
      if (r['component'] !== undefined) row.component = r['component'];
      row.description = t(r['description']);
      if (r['type'] !== undefined) row.type = r['type'];
      if (section !== 'outputs') row.required = Boolean(r['required']);
      if (r['default'] !== undefined) row.default = r['default'];
      if (r['values'] !== undefined) row.values = r['values'];
      return row;
    });
}

function buildElements(
  routes: RouteInfo[],
  declarations: ApiDeclaration[],
  sharedClasses: Record<string, string>,
  appApi: Record<string, AppApiElement>,
): DocElement[] {
  const categories = readMenuCategories();
  const elements: DocElement[] = [];
  const classDecls = declarations.filter((d) => ['component', 'directive', 'pipe', 'service'].includes(d.kind));

  for (const route of routes) {
    if (route.type === 'page' || !route.file) continue;
    if (!fs.existsSync(route.file)) {
      warn(`No existe ${rel(route.file)} (ruta ${route.path})`);
      continue;
    }
    const sf = parseTs(route.file);
    const docInit = findInitializer(sf, 'documentation');
    const doc = (docInit ? evalNode(docInit) : {}) as Record<string, any>;

    const htmlFile = route.file.replace(/\.ts$/, '.html');
    const html = fs.existsSync(htmlFile) ? readText(htmlFile) : '';
    const attrsText = html.match(/<base-showcase([\s\S]*?)>/)?.[1] ?? '';
    const attrs = Object.fromEntries([...attrsText.matchAll(/([\[\]\w-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));
    const componentAttr = attrs['component'] ?? route.path;
    const type = attrs['type'] ?? route.type;

    const descHtml = html.match(/<div description>([\s\S]*?)<\/div>/)?.[1] ?? '';
    const descI18n = translateInterpolations(descHtml);
    const description: I18nText = { en: htmlToMarkdown(descI18n.en), es: htmlToMarkdown(descI18n.es) };

    // Declaración principal de la librería
    const sameType = classDecls.filter((d) => d.kind === type);
    const main =
      sameType.find((d) => kebab(d.name) === componentAttr) ??
      sameType.find((d) => stripSuffix(kebab(d.name)) === stripSuffix(componentAttr)) ??
      classDecls.find((d) => stripSuffix(kebab(d.name)) === stripSuffix(componentAttr));
    if (!main) warn(`Sin declaración de la librería para ${route.path} (${componentAttr})`);

    const keyPrefix = exampleKeyPrefix(componentAttr);
    const examples: DocExample[] = (doc.examples ?? []).map((ex: any, i: number) => {
      const classes: string[] = [];
      for (const c of ex.classes ?? []) {
        if (c?.__class) classes.push(c.__class);
        else if (typeof c?.htmlCode === 'string') {
          const name = c.htmlCode.match(/(?:interface|type|class|enum)\s+(\w+)/)?.[1] ?? `${route.path}-${i + 1}`;
          sharedClasses[name] ??= dedent(c.htmlCode);
          classes.push(name);
        }
      }
      const example: DocExample = { title: t(asString(ex.name) ?? `${keyPrefix}.example.${i + 1}`), classes };
      // `source`: el código se lee de los ficheros del ejemplo (como hace la app con ShowcaseSourceService);
      // htmlCode/tsCode/cssCode explícitos tienen prioridad.
      const source = asString(ex.source);
      const fromFile = (ext: string) => {
        if (!source) return undefined;
        const file = path.join(APP_DIR, 'showcase', `${source}.${ext}`);
        return fs.existsSync(file) ? readText(file) : undefined;
      };
      if (source && !fs.existsSync(path.join(APP_DIR, 'showcase', `${source}.ts`))) warn(`No existe el ejemplo ${source} (${route.path})`);
      const htmlCode = typeof ex.htmlCode === 'string' ? ex.htmlCode : fromFile('html');
      const tsCode = typeof ex.tsCode === 'string' ? ex.tsCode : fromFile('ts');
      const cssCode = typeof ex.cssCode === 'string' ? ex.cssCode : fromFile('scss');
      if (htmlCode !== undefined) example.htmlCode = dedent(htmlCode);
      if (tsCode !== undefined) example.tsCode = dedent(tsCode);
      if (cssCode !== undefined) example.cssCode = dedent(cssCode);
      return example;
    });

    const mainEntry = main?.entryPoint;
    const element: DocElement = {
      id: route.path,
      title: route.title,
      type,
      url: `${SITE_URL}/${route.path}`,
      description,
      className: main?.name,
      selector: main?.selector,
      pipeName: main?.pipeName,
      importPath: mainEntry,
      relatedDeclarations: mainEntry ? declarations.filter((d) => d.entryPoint === mainEntry).map((d) => d.name) : [],
      inputs: doc.api ? apiRows(appApi, doc.api, componentAttr, 'inputs') : toRows(doc.inputs),
      inputsOutputs: doc.api ? apiRows(appApi, doc.api, componentAttr, 'inputsOutputs') : toRows(doc.inputsOutputs),
      outputs: doc.api ? apiRows(appApi, doc.api, componentAttr, 'outputs') : toRows(doc.outputs),
      params: toRows(doc.params),
      translations: toRows(doc.translations),
      templates: (doc.templates ?? []).map((w: any) => ({
        name: asString(w.item?.name) ?? '',
        component: asString(w.item?.component),
        description: t(asString(w.item?.description)),
      })),
      slots: (doc.slots ?? []).map((w: any) => ({ selector: asString(w.item?.selector) ?? '', description: t(asString(w.item?.description)) })),
      styles: (doc.styles ?? []).map((w: any) => ({ class: asString(w.item?.class) ?? '', description: t(asString(w.item?.description)) })),
      examples,
    };
    const category = categories.get(route.path);
    if (category) element.category = t(category);
    if (doc.service) {
      element.service = {
        name: asString(doc.service.name) ?? '',
        methods: (doc.service.methods ?? []).map((w: any) => ({ name: asString(w.item?.name) ?? '', description: t(asString(w.item?.description)) })),
      };
    }
    elements.push(element);
  }

  // Un entry point puede contener varios elementos documentados (p. ej. ddr-ng/paginator: componente + pipe).
  // Las clases principales de otros elementos no se consideran relacionadas.
  const mains = new Set(elements.map((e) => e.className).filter(Boolean));
  for (const e of elements) {
    e.relatedDeclarations = e.relatedDeclarations.filter((n) => n === e.className || !mains.has(n));
  }
  return elements;
}

function buildGuides(routes: RouteInfo[]): Guide[] {
  const guides: Guide[] = [];
  for (const route of routes) {
    if (route.type !== 'page' || !route.file || route.path === 'changelog') continue;
    const htmlFile = route.file.replace(/\.ts$/, '.html');
    if (!fs.existsSync(htmlFile)) continue;
    const sf = parseTs(route.file);

    // Tablas <ddr-table [items]="X"> definidas como propiedades del componente
    const tableFor = (lang: 'en' | 'es') => {
      const tables: Record<string, string> = {};
      walk(sf, (n) => {
        if (!ts.isPropertyDeclaration(n) || !n.initializer || !ts.isArrayLiteralExpression(n.initializer)) return;
        const name = n.name.getText();
        if (!name.startsWith('items')) return;
        const rows = toRows(evalNode(n.initializer));
        tables[name] = markdownTable(
          ['Name', 'Description', 'Type', 'Required', 'Default', 'Values'],
          rows.map((r) => [r.name, r.description?.[lang], r.type, r.required ? 'yes' : 'no', r.default, r.values]),
        );
      });
      return tables;
    };

    const html = translateInterpolations(readText(htmlFile));
    guides.push({
      id: route.path,
      title: route.title,
      url: `${SITE_URL}/${route.path}`,
      content: { en: htmlToMarkdown(html.en, tableFor('en')), es: htmlToMarkdown(html.es, tableFor('es')) },
    });
  }
  return guides;
}

function buildChangelog(): ChangelogEntry[] {
  interface Node {
    name: string;
    children?: Node[];
  }
  const tree = readJson<Node[]>(path.join(PUBLIC_DATA_DIR, 'changelog.json'));
  const render = (nodes: Node[], lang: 'en' | 'es', depth = 0): string =>
    nodes
      .map((n) => {
        const indent = '  '.repeat(depth);
        if (n.children?.length) return `${indent}- **${t(n.name)[lang]}**\n${render(n.children, lang, depth + 1)}`;
        return `${indent}- ${t(n.name)[lang]}`;
      })
      .join('\n');
  return tree.map((v) => ({ version: v.name, changes: { en: render(v.children ?? [], 'en'), es: render(v.children ?? [], 'es') } }));
}

function buildThemes(): Theme[] {
  const dir = path.join(LIB_DIR, 'resources/themes');
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith('.scss'))
    .sort()
    .map((f) => {
      const variables: ThemeVariable[] = [];
      let section: string | undefined;
      for (const line of readText(path.join(dir, f)).split(/\r?\n/)) {
        const comment = line.match(/^\/\*\s*(.+?)\s*\*\/\s*$/);
        if (comment) section = comment[1];
        const variable = line.match(/^\$([\w-]+)\s*:\s*(.+?)\s*(!default)?\s*;/);
        if (variable) variables.push({ name: `$${variable[1]}`, value: variable[2]!, section });
      }
      return { name: f.replace(/\.scss$/, ''), stylesPath: `node_modules/ddr-ng/resources/themes/${f}`, variables };
    });
}

// ---------------------------------------------------------------------------
// Main
// ---------------------------------------------------------------------------

/** Escribe public/data/api.json (inputs y outputs por selector) para la app de documentación. */
function writeAppApi(appApi: Record<string, AppApiElement>, undocumented: string[]) {
  fs.writeFileSync(APP_API_FILE, JSON.stringify(appApi, null, 2) + '\n');
  console.log(`api -> ${rel(APP_API_FILE)} (${Object.keys(appApi).length} componentes y directivas)`);
  if (undocumented.length) {
    console.log(`  ${undocumented.length} inputs/outputs sin clave de traducción <prefijo>.input|output.<nombre> (se muestran sin descripción)`);
  }
}

function main() {
  const { entryPoints, declarations } = buildApi();
  const undocumented: string[] = [];
  const appApi = buildAppApi(declarations, undocumented);
  writeAppApi(appApi, undocumented);

  // --api-only: sólo public/data/api.json (lo usa `npm start` de la app, ver package.json raíz)
  if (process.argv.includes('--api-only')) {
    for (const w of warnings) console.warn(`  [aviso] ${w}`);
    return;
  }

  const libPkg = readJson<Record<string, any>>(path.join(LIB_DIR, 'package.json'));
  const routes = readRoutes();
  const sharedClasses = readSharedClasses();
  const elements = buildElements(routes, declarations, sharedClasses, appApi);
  const guides = buildGuides(routes);
  const versions = readJson<{ value: string }[]>(path.join(PUBLIC_DATA_DIR, 'versions.json')).map((v) => v.value);

  const kb: KnowledgeBase = {
    library: {
      name: libPkg['name'],
      version: libPkg['version'],
      description: libPkg['description'],
      homepage: SITE_URL,
      repository: libPkg['repository']?.url ?? '',
      angularVersion: libPkg['peerDependencies']?.['@angular/core'] ?? '',
      peerDependencies: libPkg['peerDependencies'] ?? {},
      dependencies: libPkg['dependencies'] ?? {},
    },
    generatedAt: new Date().toISOString(),
    elements,
    guides,
    entryPoints,
    declarations,
    sharedClasses,
    themes: buildThemes(),
    versions,
    changelog: buildChangelog(),
  };

  const mcpPkg = readJson<{ version: string }>(path.join(MCP_DIR, 'package.json'));
  if (mcpPkg.version !== kb.library.version) {
    warn(`La versión de ddr-ng-mcp (${mcpPkg.version}) no coincide con la de ddr-ng (${kb.library.version})`);
  }

  fs.mkdirSync(path.dirname(OUT_FILE), { recursive: true });
  fs.writeFileSync(OUT_FILE, JSON.stringify(kb, null, 2) + '\n');

  console.log(`ddr-ng ${kb.library.version} -> ${rel(OUT_FILE)}`);
  console.log(
    `  ${elements.length} elementos, ${guides.length} guías, ${entryPoints.length} entry points, ` +
      `${declarations.length} declaraciones, ${kb.themes.length} temas, ${kb.changelog.length} versiones en el changelog`,
  );
  for (const w of warnings) console.warn(`  [aviso] ${w}`);
}

main();
