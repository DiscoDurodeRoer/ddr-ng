/**
 * Extractor único de la API de la librería (projects/ddr-ng-lib) a partir de su código fuente.
 *
 * Lo usan:
 *  - el MCP (`declarations` y `entryPoints` de data/ddr-ng.json);
 *  - la app de documentación (public/data/api.json: inputs y outputs por selector, ver `buildAppApi`).
 */
import fs from 'node:fs';
import path from 'node:path';
import ts from 'typescript';
import type { ApiDeclaration, ApiMember, EntryPoint } from '../model.js';
import { LIB_DIR, asString, evalNode, exampleKeyPrefix, i18n, parseTs, readJson, rel, warn } from './common.js';

const LIB_NAME = 'ddr-ng';

/**
 * Programa y type checker de la librería: permiten resolver valores por defecto que son
 * constantes (`this.constants.SIZE.SMALL` -> `'small'`) y los valores posibles de los tipos.
 * Se crean en `buildApi`; sin ellos el extractor se limita a leer el texto del código.
 */
let program: ts.Program | undefined;
let checker: ts.TypeChecker | undefined;

function createProgram(files: string[]) {
  // Mismo mapeo que projects/ddr-ng-lib/tsconfig.spec.json: ddr-ng/* -> código fuente de la librería
  program = ts.createProgram(files, {
    target: ts.ScriptTarget.ES2022,
    module: ts.ModuleKind.ES2022,
    moduleResolution: ts.ModuleResolutionKind.Bundler,
    strict: true,
    skipLibCheck: true,
    experimentalDecorators: true,
    noEmit: true,
    baseUrl: LIB_DIR,
    paths: {
      'ddr-ng': ['./public-api.ts'],
      'ddr-ng/*': ['./*/public-api.ts'],
    },
  });
  checker = program.getTypeChecker();
}

// ---------------------------------------------------------------------------
// Valores por defecto y valores posibles (type checker)
// ---------------------------------------------------------------------------

function formatLiteral(type: ts.Type): string {
  return type.isStringLiteral() ? `'${type.value}'` : checker!.typeToString(type);
}

/** Valor por defecto legible: si la expresión tiene tipo literal (p. ej. una constante `as const`), su valor. */
function formatDefault(expr: ts.Expression): string {
  const text = expr.getText().replace(/\s+/g, ' ');
  if (!checker) return text;
  const type = checker.getTypeAtLocation(expr);
  if (type.isStringLiteral() || type.isNumberLiteral()) return formatLiteral(type);
  if (type.flags & ts.TypeFlags.BooleanLiteral) return checker.typeToString(type);
  return text;
}

/** Si el tipo es un alias escrito como unión de literales (`type X = 'a' | 'b'`), sus valores en ese orden. */
function declaredLiteralValues(typeNode: ts.TypeNode): string | undefined {
  const ref = ts.isUnionTypeNode(typeNode)
    ? typeNode.types.find((t) => ts.isTypeReferenceNode(t))
    : ts.isTypeReferenceNode(typeNode) ? typeNode : undefined;
  if (!ref || !ts.isTypeReferenceNode(ref)) return undefined;
  let symbol = checker!.getSymbolAtLocation(ref.typeName);
  if (symbol && symbol.flags & ts.SymbolFlags.Alias) symbol = checker!.getAliasedSymbol(symbol);
  const decl = symbol?.declarations?.find((d) => ts.isTypeAliasDeclaration(d));
  if (!decl || !ts.isUnionTypeNode(decl.type)) return undefined;
  const literals = decl.type.types.filter(
    (t): t is ts.LiteralTypeNode => ts.isLiteralTypeNode(t) && t.literal.kind !== ts.SyntaxKind.NullKeyword,
  );
  if (literals.length !== decl.type.types.length || literals.length < 2) return undefined;
  return literals.map((t) => (ts.isStringLiteral(t.literal) ? `'${t.literal.text}'` : t.getText())).join(' | ');
}

/** Valores posibles si el tipo es una unión de literales (`'a' | 'b'`). */
function literalValues(typeNode: ts.TypeNode): string | undefined {
  if (!checker) return undefined;
  const declared = declaredLiteralValues(typeNode);
  if (declared) return declared;
  const type = checker.getTypeFromTypeNode(typeNode);
  const parts = (type.isUnion() ? type.types : [type]).filter(
    (t) => !(t.flags & ts.TypeFlags.Undefined) && !(t.flags & ts.TypeFlags.Null),
  );
  if (parts.length < 2 || !parts.every((t) => t.isStringLiteral() || t.isNumberLiteral())) return undefined;
  return parts.map(formatLiteral).join(' | ');
}

export const SIGNAL_FNS: Record<string, ApiMember['kind']> = {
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

export const isExported = (n: ts.Node) =>
  ts.canHaveModifiers(n) && (ts.getModifiers(n) ?? []).some((m) => m.kind === ts.SyntaxKind.ExportKeyword);
export const isNonPublic = (n: ts.Node) =>
  (ts.canHaveModifiers(n) ? (ts.getModifiers(n) ?? []) : []).some(
    (m) => m.kind === ts.SyntaxKind.PrivateKeyword || m.kind === ts.SyntaxKind.ProtectedKeyword,
  ) ||
  ((n as ts.ClassElement).name !== undefined && ts.isPrivateIdentifier((n as ts.ClassElement).name!));

export function jsDocOf(n: ts.Node): string | undefined {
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
export function signatureOf(n: ts.FunctionLikeDeclarationBase): string {
  const full = n.getText();
  const body = n.body;
  const text = body ? full.slice(0, body.getStart() - n.getStart()) : full;
  return text
    .replace(/^\s*(export\s+)?(public\s+)?/, '')
    .replace(/\s+/g, ' ')
    .replace(/\s*;?\s*$/, '')
    .trim();
}

export function extractMembers(cls: ts.ClassDeclaration, kind: ApiDeclaration['kind']): ApiMember[] {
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
          const inferred = checker && !typeArg && !declared ? checker.typeToString(checker.getTypeAtLocation(m)) : undefined;
          const member: ApiMember = { kind: memberKind, name, type: typeArg ?? declared ?? inferred };
          if (alias) member.alias = alias;
          if (memberKind === 'input' || memberKind === 'model') {
            member.required = required;
            const def = required ? undefined : args[0];
            if (def && !ts.isObjectLiteralExpression(def)) member.default = formatDefault(def);
            else if (!required) member.default = 'undefined';
            const typeNode = init.typeArguments?.[0];
            const values = typeNode ? literalValues(typeNode) : undefined;
            if (values) member.values = values;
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

export function extractDeclarations(file: string, entryPoint: string): ApiDeclaration[] {
  const sf = program?.getSourceFile(file) ?? parseTs(file);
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
export function exportedFiles(file: string, seen = new Set<string>()): string[] {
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

/**
 * Entry points secundarios declarados en `exports` del package.json de la librería
 * (builder `@angular/build:library`): subcarpeta -> fichero de entrada.
 */
export function readEntryPoints(): { folder: string; entryFile: string }[] {
  const pkg = readJson<{ exports?: Record<string, string | { default?: string }> }>(
    path.join(LIB_DIR, 'package.json'),
  );
  if (!pkg.exports) throw new Error('El package.json de la librería no tiene "exports"');
  const out: { folder: string; entryFile: string }[] = [];
  for (const [subpath, target] of Object.entries(pkg.exports)) {
    if (subpath === '.' || subpath === './package.json') continue;
    const entry = typeof target === 'string' ? target : target.default;
    if (!entry?.endsWith('.ts')) {
      warn(`Export '${subpath}' sin fichero .ts de entrada en el package.json de la librería`);
      continue;
    }
    out.push({ folder: subpath.replace(/^\.\//, ''), entryFile: path.join(LIB_DIR, entry) });
  }
  return out.sort((a, b) => a.folder.localeCompare(b.folder));
}

export function buildApi(): { entryPoints: EntryPoint[]; declarations: ApiDeclaration[] } {
  const entryPoints: EntryPoint[] = [];
  const declarations: ApiDeclaration[] = [];

  const entries = readEntryPoints().map((entry) => ({ ...entry, files: exportedFiles(entry.entryFile) }));
  createProgram([...new Set(entries.flatMap((e) => e.files))]);

  // el entry point principal se calcula aparte
  for (const { folder: relFolder, files } of entries) {
    const entryPath = `${LIB_NAME}/${relFolder}`;
    const decls = files.flatMap((f) => extractDeclarations(f, entryPath));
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
// Proyección para la app de documentación (public/data/api.json)
// ---------------------------------------------------------------------------

export interface AppApiItem {
  name: string;
  /** Clave de traducción de la descripción (si existe en public/data/i18n). */
  description?: string;
  type: string;
  required?: boolean;
  default?: string;
  values?: string;
  model?: boolean;
}

export interface AppApiElement {
  name: string;
  kind: 'component' | 'directive';
  inputs: AppApiItem[];
  outputs: AppApiItem[];
}

/** Busca la clave de traducción existente: exacta, en minúsculas o con camelCase separado por puntos. */
function descriptionKey(prefix: string, section: 'input' | 'output', name: string): string | undefined {
  return [
    `${prefix}.${section}.${name}`,
    `${prefix}.${section}.${name.toLowerCase()}`,
    `${prefix}.${section}.${name.replace(/([a-z0-9])([A-Z])/g, '$1.$2').toLowerCase()}`,
  ].find((key) => key in i18n.es);
}

/** Tipo a mostrar: el argumento genérico sin el envoltorio `XxxSignal<...>` ni `| undefined`. */
function displayType(type: string | undefined): string {
  if (!type) return '';
  const inner = type.match(/^\w*Signal<([\s\S]*)>$/)?.[1] ?? type;
  return inner.replace(/\s*\|\s*undefined\b|\bundefined\s*\|\s*/g, '').replace(/\s+/g, ' ').trim();
}

/**
 * Inputs y outputs de los componentes y directivas, por selector (sin corchetes; uno por
 * selector si hay varios separados por comas). `undocumented` recibe los que no tienen clave de descripción.
 */
export function buildAppApi(declarations: ApiDeclaration[], undocumented: string[] = []): Record<string, AppApiElement> {
  const api: Record<string, AppApiElement> = {};
  for (const decl of declarations) {
    if ((decl.kind !== 'component' && decl.kind !== 'directive') || !decl.selector) continue;
    for (const selector of decl.selector.split(',').map((s) => s.trim().replace(/^\[|\]$/g, ''))) {
      const prefix = exampleKeyPrefix(selector);
      const inputs: AppApiItem[] = [];
      const outputs: AppApiItem[] = [];
      for (const m of decl.members ?? []) {
        const name = m.alias ?? m.name;
        if (m.kind === 'input' || m.kind === 'model') {
          const item: AppApiItem = {
            name,
            description: descriptionKey(prefix, 'input', name),
            required: m.required ?? false,
            type: displayType(m.type),
          };
          if (m.kind === 'model') item.model = true;
          if (!m.required) item.default = m.default ?? 'undefined';
          if (m.values) item.values = m.values;
          inputs.push(item);
        } else if (m.kind === 'output') {
          outputs.push({ name, description: descriptionKey(prefix, 'output', name), type: displayType(m.type) || 'void' });
        }
      }
      for (const item of [...inputs, ...outputs]) {
        if (!item.description) undocumented.push(`${selector}: ${item.name}`);
      }
      api[selector] = { name: decl.name, kind: decl.kind, inputs, outputs };
    }
  }
  return Object.fromEntries(Object.entries(api).sort(([a], [b]) => a.localeCompare(b)));
}
