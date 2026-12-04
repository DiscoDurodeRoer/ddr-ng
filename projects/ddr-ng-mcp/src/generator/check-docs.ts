/**
 * Lista las diferencias entre la documentación (showcases) y el código de la librería:
 * inputs/outputs sin documentar, documentados pero inexistentes, y valores por defecto u obligatoriedad distintos.
 *
 * Uso: npm run check-docs   (requiere haber ejecutado antes npm run build)
 */
import { Knowledge, loadKnowledgeBase } from '../server/knowledge.js';
import { docVsSource } from '../server/render.js';

const k = new Knowledge(loadKnowledgeBase());
let total = 0;

for (const e of k.kb.elements) {
  const decls = k.declarationsOf(e).filter((d) => d.kind === 'component' || d.kind === 'directive');
  if (!decls.length) continue;
  const lines: string[] = [];
  const documented = new Set([...e.inputs, ...e.inputsOutputs, ...e.outputs].map((r) => r.name));
  const inSource = new Set(decls.flatMap((d) => (d.members ?? []).filter((m) => ['input', 'model', 'output'].includes(m.kind)).map((m) => m.alias ?? m.name)));

  for (const d of decls) {
    for (const m of d.members ?? []) {
      if (['input', 'model', 'output'].includes(m.kind) && !documented.has(m.alias ?? m.name)) {
        lines.push(`  sin documentar: ${m.kind} ${m.alias ?? m.name} (${d.name})`);
      }
    }
  }
  for (const name of documented) if (!inSource.has(name)) lines.push(`  documentado pero no existe en el código: ${name}`);
  for (const d of docVsSource(e, k.declarationsOf(e))) lines.push(`  ${d.name}: ${d.field} en docs = ${d.docs}, en código = ${d.source}`);

  if (lines.length) {
    total += lines.length;
    console.log(`${e.id} (${e.url})`);
    console.log(lines.join('\n'));
  }
}
console.log(total ? `\n${total} diferencias` : 'La documentación coincide con el código');
