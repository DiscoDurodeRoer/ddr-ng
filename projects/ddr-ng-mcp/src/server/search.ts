import type { Lang } from '../model.js';
import type { Knowledge } from './knowledge.js';

export interface SearchHit {
  kind: 'element' | 'declaration' | 'guide' | 'changelog' | 'theme-variable';
  id: string;
  title: string;
  score: number;
  snippet: string;
}

const fold = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '');

const tokenize = (q: string) =>
  fold(q)
    .split(/[^a-z0-9$-]+/)
    .filter((t) => t.length > 1);

/** Puntúa un documento: cada campo tiene un peso y suman los tokens encontrados. */
function score(tokens: string[], fields: [string | undefined, number][]): number {
  let total = 0;
  let matched = 0;
  for (const token of tokens) {
    let best = 0;
    for (const [text, weight] of fields) {
      if (!text) continue;
      const f = fold(text);
      if (f === token) best = Math.max(best, weight * 3);
      else if (new RegExp(`\\b${token.replace(/[$-]/g, '\\$&')}`).test(f)) best = Math.max(best, weight * 1.5);
      else if (f.includes(token)) best = Math.max(best, weight);
    }
    if (best > 0) matched++;
    total += best;
  }
  // Se favorecen los documentos que contienen todos los términos
  return matched === 0 ? 0 : total * (matched / tokens.length) ** 2;
}

function snippet(text: string, tokens: string[], size = 160): string {
  const f = fold(text);
  const pos = Math.max(0, Math.min(...tokens.map((t) => f.indexOf(t)).filter((i) => i >= 0)));
  const start = Math.max(0, pos - 40);
  return (start > 0 ? '…' : '') + text.slice(start, start + size).replace(/\s+/g, ' ').trim() + (start + size < text.length ? '…' : '');
}

export function search(k: Knowledge, query: string, lang: Lang, limit: number): SearchHit[] {
  const tokens = tokenize(query);
  if (!tokens.length) return [];
  const hits: SearchHit[] = [];

  for (const e of k.kb.elements) {
    const rows = [...e.inputs, ...e.inputsOutputs, ...e.outputs, ...e.params];
    const rowsText = rows.map((r) => `${r.name} ${r.description?.[lang] ?? ''}`).join(' ');
    const s = score(tokens, [
      [e.id, 10],
      [e.title, 10],
      [e.className, 8],
      [e.selector, 8],
      [e.pipeName, 8],
      [e.type, 3],
      [e.category?.[lang], 3],
      [e.description[lang], 4],
      [rows.map((r) => r.name).join(' '), 3],
      [rowsText, 1.5],
      [e.styles.map((r) => r.class).join(' '), 1],
      [e.examples.map((x) => x.title[lang]).join(' '), 1],
    ]);
    if (s > 0) {
      const desc = e.description[lang];
      const matchingRows = rows.filter((r) => tokens.some((t) => fold(`${r.name} ${r.description?.[lang] ?? ''}`).includes(t)));
      hits.push({
        kind: 'element',
        id: e.id,
        title: `${e.title} (${e.type})`,
        score: s,
        snippet: desc + (matchingRows.length ? ` — matching API: ${matchingRows.slice(0, 6).map((r) => r.name).join(', ')}` : ''),
      });
    }
  }

  for (const d of k.kb.declarations) {
    if (['component', 'directive', 'pipe', 'service'].includes(d.kind)) continue; // ya cubiertos por los elementos
    const s = score(tokens, [
      [d.name, 8],
      [d.kind, 2],
      [d.entryPoint, 2],
      [d.source, 1],
    ]);
    if (s > 0) hits.push({ kind: 'declaration', id: d.name, title: `${d.name} (${d.kind}, ${d.entryPoint})`, score: s * 0.8, snippet: snippet(d.source ?? '', tokens) });
  }

  for (const g of k.kb.guides) {
    const s = score(tokens, [
      [g.id, 8],
      [g.title, 8],
      [g.content[lang], 1.5],
    ]);
    if (s > 0) hits.push({ kind: 'guide', id: g.id, title: `Guide: ${g.title}`, score: s, snippet: snippet(g.content[lang], tokens) });
  }

  for (const c of k.kb.changelog) {
    const s = score(tokens, [
      [c.version, 6],
      [c.changes[lang], 1],
    ]);
    if (s > 0) hits.push({ kind: 'changelog', id: c.version, title: `Changelog ${c.version}`, score: s * 0.5, snippet: snippet(c.changes[lang], tokens) });
  }

  for (const t of k.kb.themes) {
    for (const v of t.variables) {
      const s = score(tokens, [
        [v.name, 4],
        [v.section, 2],
        [t.name, 1],
      ]);
      if (s > 0) hits.push({ kind: 'theme-variable', id: `${t.name}:${v.name}`, title: `${v.name} (${t.name})`, score: s * 0.4, snippet: `${v.name}: ${v.value}` });
    }
  }

  return hits.sort((a, b) => b.score - a.score).slice(0, limit);
}
