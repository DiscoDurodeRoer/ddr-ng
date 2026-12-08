/**
 * Utilidades compartidas por los generadores (rutas del workspace, lectura de ficheros,
 * traducciones y evaluación de literales TypeScript).
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import ts from 'typescript';
import type { I18nText } from '../model.js';

/** Paquete compilado del MCP (dist/ddr-ng-mcp): este fichero se ejecuta desde dist/ddr-ng-mcp/generator. */
export const OUT_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const ROOT = path.resolve(process.env['DDR_NG_ROOT'] ?? path.join(OUT_DIR, '../..'));
/** Fuentes del MCP (projects/ddr-ng-mcp). */
export const MCP_DIR = path.join(ROOT, 'projects/ddr-ng-mcp');
export const LIB_DIR = path.join(ROOT, 'projects/ddr-ng-lib');
export const APP_DIR = path.join(ROOT, 'src/app');
export const PUBLIC_DATA_DIR = path.join(ROOT, 'public/data');

export const warnings: string[] = [];
export const warn = (msg: string) => warnings.push(msg);

// ---------------------------------------------------------------------------
// Utilidades
// ---------------------------------------------------------------------------

export const readText = (file: string) => fs.readFileSync(file, 'utf8').replace(/^﻿/, '');
export const readJson = <T>(file: string): T => JSON.parse(readText(file)) as T;
export const toPosix = (p: string) => p.split(path.sep).join('/');
export const rel = (file: string) => toPosix(path.relative(ROOT, file));

export function parseTs(file: string): ts.SourceFile {
  return ts.createSourceFile(file, readText(file), ts.ScriptTarget.Latest, true, ts.ScriptKind.TS);
}

export function walk(node: ts.Node, visit: (n: ts.Node) => void) {
  visit(node);
  node.forEachChild((child) => walk(child, visit));
}

export const kebab = (s: string) =>
  s
    .replace(/([a-z0-9])([A-Z])/g, '$1-$2')
    .replace(/([A-Z])([A-Z][a-z])/g, '$1-$2')
    .toLowerCase();
export const stripSuffix = (s: string) => s.replace(/-(component|directive|pipe|service)$/, '');

export function decodeEntities(s: string): string {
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
export function dedent(code: string): string {
  const lines = code.replace(/\r\n/g, '\n').replace(/^\n+|\s+$/g, '').split('\n');
  const indents = lines.filter((l) => l.trim()).map((l) => l.match(/^\s*/)![0].length);
  const min = indents.length ? Math.min(...indents) : 0;
  return lines.map((l) => l.slice(min)).join('\n');
}

// ---------------------------------------------------------------------------
// Traducciones
// ---------------------------------------------------------------------------

export function flatten(obj: Record<string, unknown>, prefix = '', out: Record<string, string> = {}) {
  for (const [k, v] of Object.entries(obj)) {
    const key = prefix ? `${prefix}.${k}` : k;
    if (v && typeof v === 'object') flatten(v as Record<string, unknown>, key, out);
    else out[key] = String(v);
  }
  return out;
}

export const i18n = {
  en: flatten(readJson(path.join(PUBLIC_DATA_DIR, 'i18n/en.json'))),
  es: flatten(readJson(path.join(PUBLIC_DATA_DIR, 'i18n/es.json'))),
};

export function t(key: string | undefined): I18nText {
  if (!key) return { en: '', es: '' };
  return { en: i18n.en[key] ?? key, es: i18n.es[key] ?? key };
}

// ---------------------------------------------------------------------------
// Evaluación de literales TypeScript (objetos `documentation`, rutas, menú...)
// ---------------------------------------------------------------------------

export interface Ref {
  __ref: string;
}
export interface ClassRef {
  __class: string;
}
export interface Expr {
  __expr: string;
}

export function propName(name: ts.PropertyName): string {
  if (ts.isIdentifier(name) || ts.isStringLiteral(name) || ts.isNumericLiteral(name) || ts.isPrivateIdentifier(name)) {
    return name.text;
  }
  return name.getText();
}

export function evalNode(node: ts.Node): any {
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

export function findInitializer(sf: ts.SourceFile, name: string): ts.Expression | undefined {
  let found: ts.Expression | undefined;
  walk(sf, (n) => {
    if (found) return;
    if ((ts.isVariableDeclaration(n) || ts.isPropertyDeclaration(n)) && n.initializer && n.name.getText() === name) {
      found = n.initializer;
    }
  });
  return found;
}

export const asString = (v: unknown): string | undefined =>
  v === undefined || v === null ? undefined : typeof v === 'object' ? ((v as Expr).__expr ?? (v as Ref).__ref) : String(v);


/** Réplica de `componentExample` de base-showcase.component.ts (prefijo de las claves `<x>.example.<n>`). */
export function exampleKeyPrefix(component: string): string {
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
