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
 * Uso: node dist/generator/generate.js  (opcional: DDR_NG_ROOT=<raíz del workspace>)
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import ts from 'typescript';
import type {
  ApiDeclaration,
  ApiMember,
  ChangelogEntry,
  DocElement,
  DocExample,
  DocRow,
  EntryPoint,
  Guide,
  I18nText,
  KnowledgeBase,
  Theme,
  ThemeVariable,
} from '../model.js';

const MCP_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const ROOT = path.resolve(process.env['DDR_NG_ROOT'] ?? path.join(MCP_DIR, '../..'));
const LIB_DIR = path.join(ROOT, 'projects/ddr-ng-lib');
const APP_DIR = path.join(ROOT, 'src/app');
const PUBLIC_DATA_DIR = path.join(ROOT, 'public/data');
const OUT_FILE = path.join(MCP_DIR, 'data/ddr-ng.json');
const SITE_URL = 'https://www.ddr-ng.com';
const LIB_NAME = 'ddr-ng';

const warnings: string[] = [];
const warn = (msg: string) => warnings.push(msg);

// ---------------------------------------------------------------------------
// Utilidades
// ---------------------------------------------------------------------------

const readText = (file: string) => fs.readFileSync(file, 'utf8').replace(/^﻿/, '');
const readJson = <T>(file: string): T => JSON.parse(readText(file)) as T;
const toPosix = (p: string) => p.split(path.sep).join('/');
const rel = (file: string) => toPosix(path.relative(ROOT, file));

function parseTs(file: string): ts.SourceFile {
  return ts.createSourceFile(file, readText(file), ts.ScriptTarget.Latest, true, ts.ScriptKind.TS);
}

function walk(node: ts.Node, visit: (n: ts.Node) => void) {
  visit(node);
  node.forEachChild((child) => walk(child, visit));
}

const kebab = (s: string) =>
  s
    .replace(/([a-z0-9])([A-Z])/g, '$1-$2')
    .replace(/([A-Z])([A-Z][a-z])/g, '$1-$2')
    .toLowerCase();
const stripSuffix = (s: string) => s.replace(/-(component|directive|pipe|service)$/, '');

function decodeEntities(s: string): string {
  return s
    .replace(/&#(\d+);/g, (_, code) => String.fromCharCode(Number(code)))
    .replace(/&#x([0-9a-f]+);/gi, (_, code) => String.fromCharCode(parseInt(code, 16)))
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&');
}

/** Quita la indentación común de un bloque de código. */
function dedent(code: string): string {
  const lines = code.replace(/\r\n/g, '\n').replace(/^\n+|\s+$/g, '').split('\n');
  const indents = lines.filter((l) => l.trim()).map((l) => l.match(/^\s*/)![0].length);
  const min = indents.length ? Math.min(...indents) : 0;
  return lines.map((l) => l.slice(min)).join('\n');
}

// ---------------------------------------------------------------------------
// Traducciones
// ---------------------------------------------------------------------------

function flatten(obj: Record<string, unknown>, prefix = '', out: Record<string, string> = {}) {
  for (const [k, v] of Object.entries(obj)) {
    const key = prefix ? `${prefix}.${k}` : k;
    if (v && typeof v === 'object') flatten(v as Record<string, unknown>, key, out);
    else out[key] = String(v);
  }
  return out;
}

const i18n = {
  en: flatten(readJson(path.join(PUBLIC_DATA_DIR, 'i18n/en.json'))),
  es: flatten(readJson(path.join(PUBLIC_DATA_DIR, 'i18n/es.json'))),
};

function t(key: string | undefined): I18nText {
  if (!key) return { en: '', es: '' };
  return { en: i18n.en[key] ?? key, es: i18n.es[key] ?? key };
}

// ---------------------------------------------------------------------------
// Evaluación de literales TypeScript (objetos `documentation`, rutas, menú...)
// ---------------------------------------------------------------------------

interface Ref {
  __ref: string;
}
interface ClassRef {
  __class: string;
}
interface Expr {
  __expr: string;
}

function propName(name: ts.PropertyName): string {
  if (ts.isIdentifier(name) || ts.isStringLiteral(name) || ts.isNumericLiteral(name) || ts.isPrivateIdentifier(name)) {
    return name.text;
  }
  return name.getText();
}

function evalNode(node: ts.Node): any {
  if (ts.isParenthesizedExpression(node) || ts.isAsExpression(node) || ts.isSatisfiesExpression(node) || ts.isNonNullExpression(node)) {
    return evalNode(node.expression);
  }
  if (ts.isStringLiteral(node) || ts.isNoSubstitutionTemplateLiteral(node)) return node.text;
  if (ts.isTemplateExpression(node)) {
    return node.head.text + node.templateSpans.map((s) => '${' + s.expression.getText() + '}' + s.literal.text).join('');
  }
  if (ts.isNumericLiteral(node)) return Number(node.text);
  if (ts.isPrefixUnaryExpression(node) && node.operator === ts.SyntaxKind.MinusToken && ts.isNumericLiteral(node.operand)) {
    return -Number(node.operand.text);
  }
  if (node.kind === ts.SyntaxKind.TrueKeyword) return true;
  if (node.kind === ts.SyntaxKind.FalseKeyword) return false;
  if (node.kind === ts.SyntaxKind.NullKeyword) return null;
  if (ts.isIdentifier(node)) return node.text === 'undefined' ? undefined : ({ __ref: node.text } satisfies Ref);
  if (ts.isObjectLiteralExpression(node)) {
    const out: Record<string, any> = {};
    for (const p of node.properties) {
      if (ts.isPropertyAssignment(p)) out[propName(p.name)] = evalNode(p.initializer);
      else if (ts.isShorthandPropertyAssignment(p)) out[p.name.text] = { __ref: p.name.text } satisfies Ref;
      else if (ts.isSpreadAssignment(p)) {
        const v = evalNode(p.expression);
        if (v && typeof v === 'object' && !('__ref' in v)) Object.assign(out, v);
      }
    }
    return out;
  }
  if (ts.isArrayLiteralExpression(node)) {
    return node.elements.flatMap((e) => {
      if (ts.isSpreadElement(e)) {
        const v = evalNode(e.expression);
        return Array.isArray(v) ? v : [];
      }
      return [evalNode(e)];
    });
  }
  if (ts.isElementAccessExpression(node) && ts.isIdentifier(node.expression) && node.expression.text === 'CLASSES') {
    return { __class: String(evalNode(node.argumentExpression)) } satisfies ClassRef;
  }
  return { __expr: node.getText() } satisfies Expr;
}

function findInitializer(sf: ts.SourceFile, name: string): ts.Expression | undefined {
  let found: ts.Expression | undefined;
  walk(sf, (n) => {
    if (found) return;
    if ((ts.isVariableDeclaration(n) || ts.isPropertyDeclaration(n)) && n.initializer && n.name.getText() === name) {
      found = n.initializer;
    }
  });
  return found;
}

const asString = (v: unknown): string | undefined =>
  v === undefined || v === null ? undefined : typeof v === 'object' ? ((v as Expr).__expr ?? (v as Ref).__ref) : String(v);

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
// API de la librería (código fuente)
// ---------------------------------------------------------------------------

const SIGNAL_FNS: Record<string, ApiMember['kind']> = {
  input: 'input',
  'input.required': 'input',
  model: 'model',
  'model.required': 'model',
  output: 'output',
  outputFromObservable: 'output',
  contentChild: 'contentChild',
  'contentChild.required': 'contentChild',
  contentChildren: 'contentChildren',
  viewChild: 'viewChild',
  'viewChild.required': 'viewChild',
  viewChildren: 'viewChildren',
};

const isExported = (n: ts.Node) =>
  ts.canHaveModifiers(n) && (ts.getModifiers(n) ?? []).some((m) => m.kind === ts.SyntaxKind.ExportKeyword);
const isNonPublic = (n: ts.Node) =>
  (ts.canHaveModifiers(n) ? (ts.getModifiers(n) ?? []) : []).some(
    (m) => m.kind === ts.SyntaxKind.PrivateKeyword || m.kind === ts.SyntaxKind.ProtectedKeyword,
  ) ||
  ((n as ts.ClassElement).name !== undefined && ts.isPrivateIdentifier((n as ts.ClassElement).name!));

function jsDocOf(n: ts.Node): string | undefined {
  const docs = (n as { jsDoc?: ts.JSDoc[] }).jsDoc;
  if (!docs?.length) return undefined;
  const text = docs
    .map((d) => {
      const comment = ts.getTextOfJSDocComment(d.comment) ?? '';
      const tags = (d.tags ?? []).map((tag) => `@${tag.tagName.text} ${ts.getTextOfJSDocComment(tag.comment) ?? ''}`.trim());
      return [comment, ...tags].filter(Boolean).join('\n');
    })
    .join('\n')
    .trim();
  return text || undefined;
}

/** Firma de una función/método sin el cuerpo. */
function signatureOf(n: ts.FunctionLikeDeclarationBase): string {
  const full = n.getText();
  const body = n.body;
  const text = body ? full.slice(0, body.getStart() - n.getStart()) : full;
  return text
    .replace(/^\s*(export\s+)?(public\s+)?/, '')
    .replace(/\s+/g, ' ')
    .replace(/\s*;?\s*$/, '')
    .trim();
}

function extractMembers(cls: ts.ClassDeclaration, kind: ApiDeclaration['kind']): ApiMember[] {
  const members: ApiMember[] = [];
  for (const m of cls.members) {
    if (isNonPublic(m)) continue;
    if (ts.isPropertyDeclaration(m)) {
      const name = m.name.getText();
      const init = m.initializer;
      if (init && ts.isCallExpression(init)) {
        const callee = init.expression.getText();
        const memberKind = SIGNAL_FNS[callee];
        if (memberKind) {
          const required = callee.endsWith('.required');
          const typeArg = init.typeArguments?.[0]?.getText();
          const declared = m.type?.getText();
          const args = init.arguments;
          const options = args.find((a) => ts.isObjectLiteralExpression(a)) as ts.ObjectLiteralExpression | undefined;
          const alias = options ? asString(evalNode(options).alias) : undefined;
          const member: ApiMember = { kind: memberKind, name, type: typeArg ?? declared };
          if (alias) member.alias = alias;
          if (memberKind === 'input' || memberKind === 'model') {
            member.required = required;
            const def = required ? undefined : args[0];
            if (def && !ts.isObjectLiteralExpression(def)) member.default = def.getText().replace(/\s+/g, ' ');
            else if (!required) member.default = 'undefined';
          }
          if (memberKind === 'contentChild' || memberKind === 'contentChildren' || memberKind === 'viewChild' || memberKind === 'viewChildren') {
            member.default = args[0]?.getText();
          }
          const doc = jsDocOf(m);
          if (doc) member.jsDoc = doc;
          members.push(member);
          continue;
        }
      }
      if (kind === 'service' || kind === 'class') {
        if (name === 'constants') continue;
        const member: ApiMember = { kind: 'property', name, type: m.type?.getText() };
        if (init) member.default = init.getText().replace(/\s+/g, ' ').slice(0, 200);
        const doc = jsDocOf(m);
        if (doc) member.jsDoc = doc;
        members.push(member);
      }
    } else if (ts.isMethodDeclaration(m) || ts.isGetAccessorDeclaration(m) || ts.isSetAccessorDeclaration(m)) {
      const name = m.name.getText();
      // En componentes y directivas los métodos públicos suelen ser manejadores internos del template.
      if (kind === 'component' || kind === 'directive') continue;
      if (/^ng[A-Z]/.test(name)) continue;
      const member: ApiMember = { kind: 'method', name, signature: signatureOf(m) };
      const doc = jsDocOf(m);
      if (doc) member.jsDoc = doc;
      members.push(member);
    }
  }
  return members;
}

function extractDeclarations(file: string, entryPoint: string): ApiDeclaration[] {
  const sf = parseTs(file);
  const out: ApiDeclaration[] = [];
  const base = { entryPoint, file: rel(file) };

  for (const st of sf.statements) {
    if (!isExported(st)) continue;

    if (ts.isClassDeclaration(st) && st.name) {
      let kind: ApiDeclaration['kind'] = 'class';
      let meta: Record<string, any> = {};
      for (const d of ts.getDecorators(st) ?? []) {
        if (!ts.isCallExpression(d.expression)) continue;
        const decorator = d.expression.expression.getText();
        const arg = d.expression.arguments[0];
        meta = arg ? (evalNode(arg) as Record<string, any>) : {};
        if (decorator === 'Component') kind = 'component';
        else if (decorator === 'Directive') kind = 'directive';
        else if (decorator === 'Pipe') kind = 'pipe';
        else if (decorator === 'Injectable' || decorator === 'Service') kind = 'service';
      }
      const decl: ApiDeclaration = { ...base, name: st.name.text, kind };
      if (meta.selector) decl.selector = asString(meta.selector);
      if (kind === 'pipe' && meta.name) decl.pipeName = asString(meta.name);
      if (meta.exportAs) decl.exportAs = asString(meta.exportAs);
      const heritage = st.heritageClauses?.map((h) => h.getText()).join(' ');
      decl.source = `export class ${st.name.text}${st.typeParameters ? '<' + st.typeParameters.map((p) => p.getText()).join(', ') + '>' : ''}${heritage ? ' ' + heritage : ''}`;
      decl.members = extractMembers(st, kind);
      const doc = jsDocOf(st);
      if (doc) decl.jsDoc = doc;
      out.push(decl);
    } else if (ts.isInterfaceDeclaration(st) || ts.isTypeAliasDeclaration(st) || ts.isEnumDeclaration(st)) {
      const kind = ts.isInterfaceDeclaration(st) ? 'interface' : ts.isTypeAliasDeclaration(st) ? 'type' : 'enum';
      out.push({ ...base, name: st.name.text, kind, source: st.getText(), jsDoc: jsDocOf(st) });
    } else if (ts.isFunctionDeclaration(st) && st.name) {
      out.push({ ...base, name: st.name.text, kind: 'function', source: 'export function ' + signatureOf(st).replace(/^function\s+/, ''), jsDoc: jsDocOf(st) });
    } else if (ts.isVariableStatement(st)) {
      for (const d of st.declarationList.declarations) {
        const text = d.getText();
        out.push({
          ...base,
          name: d.name.getText(),
          kind: 'const',
          source: 'export const ' + (text.length > 6000 ? text.slice(0, 6000) + '\n// ...' : text),
          jsDoc: jsDocOf(st),
        });
      }
    }
  }
  return out;
}

/** Ficheros exportados (recursivamente) desde un public-api.ts. */
function exportedFiles(file: string, seen = new Set<string>()): string[] {
  if (seen.has(file) || !fs.existsSync(file)) return [];
  seen.add(file);
  const sf = parseTs(file);
  const files: string[] = [];
  for (const st of sf.statements) {
    if (ts.isExportDeclaration(st) && st.moduleSpecifier && ts.isStringLiteral(st.moduleSpecifier)) {
      const spec = st.moduleSpecifier.text;
      if (!spec.startsWith('.')) continue;
      const target = path.resolve(path.dirname(file), spec);
      const candidates = [target + '.ts', path.join(target, 'index.ts'), target];
      const found = candidates.find((c) => fs.existsSync(c) && fs.statSync(c).isFile());
      if (!found) {
        warn(`No se encuentra el export '${spec}' de ${rel(file)}`);
        continue;
      }
      files.push(found, ...exportedFiles(found, seen));
    }
  }
  return files;
}

function findNgPackages(dir: string, out: string[] = []): string[] {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === 'node_modules' || entry.name.startsWith('.')) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) findNgPackages(full, out);
    else if (entry.name === 'ng-package.json') out.push(dir);
  }
  return out;
}

function buildApi(): { entryPoints: EntryPoint[]; declarations: ApiDeclaration[] } {
  const entryPoints: EntryPoint[] = [];
  const declarations: ApiDeclaration[] = [];

  for (const folder of findNgPackages(LIB_DIR).sort()) {
    const relFolder = toPosix(path.relative(LIB_DIR, folder));
    if (!relFolder) continue; // el entry point principal se calcula aparte
    const entryPath = `${LIB_NAME}/${relFolder}`;
    const ngPackage = readJson<{ lib?: { entryFile?: string } }>(path.join(folder, 'ng-package.json'));
    const entryFile = path.join(folder, ngPackage.lib?.entryFile ?? 'public-api.ts');
    const decls = exportedFiles(entryFile).flatMap((f) => extractDeclarations(f, entryPath));
    declarations.push(...decls);
    entryPoints.push({ path: entryPath, folder: relFolder, exports: decls.map((d) => d.name) });
  }

  // Entry point principal `ddr-ng`: re-exporta parte de lo anterior.
  const rootFiles = new Set(exportedFiles(path.join(LIB_DIR, 'public-api.ts')).map((f) => rel(f)));
  entryPoints.unshift({
    path: LIB_NAME,
    folder: '.',
    exports: declarations.filter((d) => rootFiles.has(d.file)).map((d) => d.name),
  });
  return { entryPoints, declarations };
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

/** Réplica de `componentExample` de base-showcase.component.ts (prefijo de las claves `<x>.example.<n>`). */
function exampleKeyPrefix(component: string): string {
  const key = component
    .slice(4)
    .replaceAll('-component', '')
    .replaceAll('-pipe', '')
    .replaceAll('-directive', '')
    .replaceAll('-service', '')
    .replaceAll('-', '.');
  switch (key) {
    case 'progress.bar':
      return 'progressbar';
    case 'badge.pill':
      return 'badge';
    case 'login':
      return 'login.component';
    case 'click.outside':
      return 'clickoutside';
    case 'paginator':
      return component.includes('pipe') ? 'paginator.pipe' : key;
    default:
      return key;
  }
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

function buildElements(routes: RouteInfo[], declarations: ApiDeclaration[], sharedClasses: Record<string, string>): DocElement[] {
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
      if (typeof ex.htmlCode === 'string') example.htmlCode = dedent(ex.htmlCode);
      if (typeof ex.tsCode === 'string') example.tsCode = dedent(ex.tsCode);
      if (typeof ex.cssCode === 'string') example.cssCode = dedent(ex.cssCode);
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
      inputs: toRows(doc.inputs),
      inputsOutputs: toRows(doc.inputsOutputs),
      outputs: toRows(doc.outputs),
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

function main() {
  const libPkg = readJson<Record<string, any>>(path.join(LIB_DIR, 'package.json'));
  const { entryPoints, declarations } = buildApi();
  const routes = readRoutes();
  const sharedClasses = readSharedClasses();
  const elements = buildElements(routes, declarations, sharedClasses);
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
