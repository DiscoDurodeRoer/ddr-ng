import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import type { ApiDeclaration, DocElement, Guide, KnowledgeBase, Lang } from '../model.js';

const DATA_FILE =
  process.env['DDR_NG_MCP_DATA'] ?? path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../data/ddr-ng.json');

export function loadKnowledgeBase(): KnowledgeBase {
  if (!fs.existsSync(DATA_FILE)) {
    throw new Error(`No se encuentra ${DATA_FILE}. Ejecuta "npm run build-mcp" en la raíz del workspace para generarlo.`);
  }
  return JSON.parse(fs.readFileSync(DATA_FILE, 'utf8')) as KnowledgeBase;
}

export const DEFAULT_LANG: Lang = process.env['DDR_NG_MCP_LANG'] === 'es' ? 'es' : 'en';

const normalize = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/^ddr[-\s]?/, '')
    .replace(/(component|directive|pipe|service)$/, '')
    .replace(/[^a-z0-9]/g, '');

export class Knowledge {
  constructor(readonly kb: KnowledgeBase) {}

  /** Busca un elemento por id (`ddr-button`), título, clase (`DdrButtonComponent`), selector o nombre de pipe. */
  findElement(name: string): DocElement | undefined {
    const raw = name.trim().toLowerCase();
    const exact = this.kb.elements.find(
      (e) =>
        e.id === raw ||
        e.title.toLowerCase() === raw ||
        e.className?.toLowerCase() === raw ||
        e.selector?.toLowerCase() === raw ||
        e.pipeName?.toLowerCase() === raw,
    );
    if (exact) return exact;
    const n = normalize(name);
    const typeHint = /pipe$/i.test(name.trim()) ? 'pipe' : /service$/i.test(name.trim()) ? 'service' : undefined;
    const candidates = this.kb.elements.filter(
      (e) =>
        normalize(e.id) === n ||
        normalize(e.title) === n ||
        (e.className && normalize(e.className) === n) ||
        (e.pipeName && normalize(e.pipeName) === n) ||
        (e.selector && normalize(e.selector) === n),
    );
    return candidates.find((e) => e.type === typeHint) ?? candidates[0];
  }

  /** Sugerencias para un nombre que no se encuentra. */
  suggestElements(name: string, limit = 5): DocElement[] {
    const n = normalize(name);
    return this.kb.elements
      .map((e) => ({ e, score: similarity(n, normalize(e.id)) }))
      .filter((x) => x.score > 0.3)
      .sort((a, b) => b.score - a.score)
      .slice(0, limit)
      .map((x) => x.e);
  }

  declaration(name: string): ApiDeclaration | undefined {
    return this.kb.declarations.find((d) => d.name === name) ?? this.kb.declarations.find((d) => d.name.toLowerCase() === name.toLowerCase());
  }

  declarationsOf(element: DocElement): ApiDeclaration[] {
    return element.relatedDeclarations.map((n) => this.declaration(n)).filter((d): d is ApiDeclaration => !!d);
  }

  findGuide(id: string): Guide | undefined {
    const n = normalize(id);
    return this.kb.guides.find((g) => g.id === id || normalize(g.id) === n || normalize(g.title) === n);
  }
}

/** Similitud por bigramas (Dice). */
function similarity(a: string, b: string): number {
  if (a === b) return 1;
  if (a.length < 2 || b.length < 2) return 0;
  const grams = (s: string) => {
    const m = new Map<string, number>();
    for (let i = 0; i < s.length - 1; i++) m.set(s.slice(i, i + 2), (m.get(s.slice(i, i + 2)) ?? 0) + 1);
    return m;
  };
  const ga = grams(a);
  const gb = grams(b);
  let overlap = 0;
  for (const [g, c] of ga) overlap += Math.min(c, gb.get(g) ?? 0);
  return (2 * overlap) / (a.length - 1 + b.length - 1);
}
