import type { ApiDeclaration, ApiMember, DocElement, DocExample, DocRow, KnowledgeBase, Lang, Theme } from '../model.js';
import type { Knowledge } from './knowledge.js';

const cell = (v: unknown) =>
  v === undefined || v === null || v === '' ? '' : String(v).replace(/\|/g, '\\|').replace(/\r?\n/g, ' ');

export function table(headers: string[], rows: unknown[][]): string {
  if (!rows.length) return '';
  // Se quitan las columnas que están vacías en todas las filas
  const keep = headers.map((_, i) => rows.some((r) => cell(r[i]) !== ''));
  const h = headers.filter((_, i) => keep[i]);
  return [
    `| ${h.join(' | ')} |`,
    `| ${h.map(() => '---').join(' | ')} |`,
    ...rows.map((r) => `| ${r.filter((_, i) => keep[i]).map(cell).join(' | ')} |`),
  ].join('\n');
}

const code = (lang: string, src: string) => '```' + lang + '\n' + src.trim() + '\n```';
const yesNo = (b: boolean | undefined) => (b === undefined ? '' : b ? 'yes' : 'no');

function rowsTable(rows: DocRow[], lang: Lang, withValues = true): string {
  const hasComponent = rows.some((r) => r.component);
  const headers = [...(hasComponent ? ['Component'] : []), 'Name', 'Type', 'Required', 'Default', ...(withValues ? ['Values'] : []), 'Description'];
  return table(
    headers,
    rows.map((r) => [
      ...(hasComponent ? [r.component] : []),
      '`' + r.name + '`',
      r.type ? '`' + r.type + '`' : '',
      yesNo(r.required),
      r.default ? '`' + r.default + '`' : '',
      ...(withValues ? [r.values ? '`' + r.values + '`' : ''] : []),
      r.description?.[lang],
    ]),
  );
}

export function importStatement(names: string[], from: string): string {
  return names.length > 2
    ? `import {\n${names.map((n) => `  ${n}`).join(',\n')}\n} from '${from}';`
    : `import { ${names.join(', ')} } from '${from}';`;
}

/** Tipos de la librería mencionados en un texto (p. ej. `DdrSize`, `DdrSelectItem<T>[]`). */
function referencedTypes(texts: (string | undefined)[], k: Knowledge, exclude: Set<string>): ApiDeclaration[] {
  const names = new Set<string>();
  for (const t of texts) for (const m of (t ?? '').matchAll(/\bDdr[A-Za-z0-9]+\b/g)) names.add(m[0]);
  return [...names]
    .filter((n) => !exclude.has(n))
    .map((n) => k.declaration(n))
    .filter((d): d is ApiDeclaration => !!d && ['interface', 'type', 'enum'].includes(d.kind));
}

function memberRow(m: ApiMember): string[] {
  return ['`' + (m.alias ?? m.name) + '`', m.kind, m.type ? '`' + m.type + '`' : '', m.required ? 'yes' : '', m.default ? '`' + m.default + '`' : ''];
}

export function renderElementSummary(e: DocElement, lang: Lang): string {
  const what = e.selector ? `\`${e.selector}\`` : e.pipeName ? `\`| ${e.pipeName}\`` : e.className ? `\`${e.className}\`` : '';
  return `- **${e.title}** (${e.type}) — id: \`${e.id}\`${what ? `, ${what}` : ''}${e.importPath ? `, from \`${e.importPath}\`` : ''}: ${firstLine(e.description[lang])}`;
}

const firstLine = (s: string) => s.split('\n').find((l) => l.trim())?.trim() ?? '';

export function renderElement(e: DocElement, k: Knowledge, lang: Lang, includeExamples: boolean): string {
  const out: string[] = [];
  const decls = k.declarationsOf(e);
  const main = e.className ? k.declaration(e.className) : undefined;

  out.push(`# ${e.title} — ${e.type}`);
  out.push(e.description[lang]);

  const info: string[] = [];
  if (e.selector) info.push(`- Selector: \`${e.selector}\``);
  if (e.pipeName) info.push(`- Pipe name: \`${e.pipeName}\` (usage: \`value | ${e.pipeName}\`)`);
  if (e.className) info.push(`- Class: \`${e.className}\``);
  if (main?.exportAs) info.push(`- exportAs: \`${main.exportAs}\``);
  if (e.category) info.push(`- Category: ${e.category[lang]}`);
  info.push(`- Documentation: ${e.url}`);
  if (main) info.push(`- Source: \`${main.file}\``);
  out.push(info.join('\n'));

  if (e.importPath && e.className) {
    const extra = decls.filter((d) => d.name !== e.className && ['component', 'directive', 'pipe', 'service'].includes(d.kind)).map((d) => d.name);
    out.push('## Import\n\n' + code('ts', importStatement([e.className, ...extra], e.importPath)) +
      (e.type === 'component' || e.type === 'directive' || e.type === 'pipe'
        ? `\n\nAll ddr-ng ${e.type}s are standalone: add them to the \`imports\` array of your component.`
        : e.type === 'service'
          ? '\n\nInject it with `inject(' + e.className + ')`. If the service is not provided in root, add it to the `providers` array of the component (see examples).'
          : ''));
  }

  const sections: [string, string][] = [
    ['Inputs', rowsTable(e.inputs, lang)],
    ['Inputs / Outputs (two-way binding with `model()`, use `[(name)]`)', rowsTable(e.inputsOutputs, lang, false)],
    ['Outputs', table(['Component', 'Name', 'Emits', 'Description'], e.outputs.map((r) => [r.component, '`' + r.name + '`', r.type ? '`' + r.type + '`' : '', r.description?.[lang]]))],
    ['Parameters', rowsTable(e.params, lang)],
    ['Templates (`ng-template` references)', table(['Component', 'Name', 'Description'], e.templates.map((r) => [r.component, '`#' + r.name + '`', r.description[lang]]))],
    ['Slots (content projection)', table(['Selector', 'Description'], e.slots.map((r) => ['`' + r.selector + '`', r.description[lang]]))],
    ['Translation keys (override them in your i18n files)', table(['Key', 'Description'], e.translations.map((r) => ['`' + r.name + '`', r.description?.[lang]]))],
    ['CSS classes', table(['Class', 'Description'], e.styles.map((r) => ['`' + r.class + '`', r.description[lang]]))],
  ];
  for (const [title, body] of sections) if (body) out.push(`## ${title}\n\n${body}`);

  // Métodos de servicios y pipes (documentación + firma real)
  const methodDecls = decls.filter((d) => d.kind === 'service' || d.kind === 'pipe');
  if (e.service || methodDecls.some((d) => d.members?.length)) {
    const parts: string[] = [];
    const described = new Map((e.service?.methods ?? []).map((m) => [m.name, m.description[lang]]));
    for (const d of methodDecls) {
      const members = d.members ?? [];
      if (!members.length) continue;
      parts.push(`### ${d.name}\n\n` + table(
        ['Member', 'Description'],
        members.map((m) => ['`' + (m.signature ?? `${m.name}${m.type ? ': ' + m.type : ''}`) + '`', described.get(m.name) ?? m.jsDoc ?? '']),
      ));
    }
    const undocumentedService = (e.service?.methods ?? []).filter((m) => !methodDecls.some((d) => d.members?.some((x) => x.name === m.name)));
    if (undocumentedService.length) {
      parts.push(table(['Method', 'Description'], undocumentedService.map((m) => ['`' + m.name + '`', m.description[lang]])));
    }
    if (parts.length) out.push(`## ${e.type === 'pipe' ? 'transform' : 'Service API'}\n\n${parts.join('\n\n')}`);
  }

  // API real del código que no aparece en la documentación
  const documented = new Set([...e.inputs, ...e.inputsOutputs, ...e.outputs].map((r) => r.name));
  const extra: string[][] = [];
  for (const d of decls.filter((x) => x.kind === 'component' || x.kind === 'directive')) {
    for (const m of d.members ?? []) {
      if (!['input', 'model', 'output'].includes(m.kind)) continue;
      if (documented.has(m.alias ?? m.name)) continue;
      extra.push([d.selector ?? d.name, ...memberRow(m)]);
    }
  }
  if (extra.length) {
    out.push('## Additional API found in the source code (not in the docs)\n\n' + table(['Component', 'Name', 'Kind', 'Type', 'Required', 'Default'], extra));
  }

  // Diferencias entre la documentación y el código (el código manda)
  const diffs = docVsSource(e, decls);
  if (diffs.length) {
    out.push(
      '## Differences between docs and source code\n\nThe source code is the source of truth:\n\n' +
        table(['Name', 'Field', 'Docs', 'Source'], diffs.map((d) => ['`' + d.name + '`', d.field, '`' + d.docs + '`', '`' + d.source + '`'])),
    );
  }

  // Tipos relacionados
  const exclude = new Set(decls.filter((d) => ['component', 'directive', 'pipe', 'service'].includes(d.kind)).map((d) => d.name));
  const own = decls.filter((d) => ['interface', 'type', 'enum'].includes(d.kind));
  const texts = [
    ...[...e.inputs, ...e.inputsOutputs, ...e.outputs, ...e.params].flatMap((r) => [r.type, r.values]),
    ...decls.flatMap((d) => (d.members ?? []).flatMap((m) => [m.type, m.signature])),
  ];
  const types = [...own, ...referencedTypes(texts, k, new Set(own.map((d) => d.name).concat([...exclude])))];
  if (types.length) {
    out.push('## Related types\n\n' + types.map((d) => `\`${d.name}\` from \`${d.entryPoint}\`\n\n` + code('ts', d.source ?? '')).join('\n\n'));
  }

  // Ejemplos
  if (e.examples.length) {
    if (includeExamples) {
      out.push('## Examples\n\n' + e.examples.map((ex, i) => renderExample(ex, i, k.kb, lang)).join('\n\n'));
    } else {
      out.push(
        `## Examples (${e.examples.length})\n\n` +
          e.examples.map((ex, i) => `${i + 1}. ${ex.title[lang]}`).join('\n') +
          `\n\nUse the tool \`ddr_get_examples\` with name \`${e.id}\` to get the full code (HTML + TypeScript).`,
      );
    }
  }
  return out.filter(Boolean).join('\n\n');
}

const LITERAL = /^(true|false|undefined|null|-?\d+(\.\d+)?|'[^']*'|"[^"]*"|\[\])$/;
const normalizeLiteral = (v: string) => v.trim().replace(/^"(.*)"$/, "'$1'");

/** Compara valores por defecto y obligatoriedad documentados con los del código (solo cuando el código usa un literal). */
export function docVsSource(e: DocElement, decls: ApiDeclaration[]): { name: string; field: string; docs: string; source: string }[] {
  const diffs: { name: string; field: string; docs: string; source: string }[] = [];
  const components = decls.filter((d) => d.kind === 'component' || d.kind === 'directive');
  for (const row of [...e.inputs, ...e.inputsOutputs]) {
    const owner = row.component ? components.find((c) => c.selector?.includes(row.component!) || c.name === row.component) : undefined;
    const candidates = (owner ? [owner] : components).flatMap((c) => c.members ?? []).filter((m) => (m.alias ?? m.name) === row.name && (m.kind === 'input' || m.kind === 'model'));
    if (candidates.length !== 1) continue;
    const m = candidates[0]!;
    if (row.required !== undefined && m.required !== undefined && row.required !== m.required) {
      diffs.push({ name: row.name, field: 'required', docs: String(row.required), source: String(m.required) });
    }
    if (!m.required && row.default !== undefined && m.default && LITERAL.test(m.default.trim()) && LITERAL.test(row.default.trim())) {
      if (normalizeLiteral(row.default) !== normalizeLiteral(m.default)) {
        diffs.push({ name: row.name, field: 'default', docs: row.default, source: m.default });
      }
    }
  }
  return diffs;
}

export function renderExample(ex: DocExample, index: number, kb: KnowledgeBase, lang: Lang): string {
  const parts = [`### ${index + 1}. ${ex.title[lang]}`];
  if (ex.htmlCode) parts.push(code('html', ex.htmlCode));
  if (ex.tsCode) parts.push(code('ts', ex.tsCode));
  if (ex.cssCode) parts.push(code('scss', ex.cssCode));
  for (const c of ex.classes) if (kb.sharedClasses[c]) parts.push(`\`${c}\`:\n\n` + code('ts', kb.sharedClasses[c]));
  return parts.join('\n\n');
}

export function renderDeclaration(d: ApiDeclaration): string {
  const out = [`## ${d.name} (${d.kind})`, `- Import: \`import { ${d.name} } from '${d.entryPoint}';\``, `- Source: \`${d.file}\``];
  if (d.selector) out.push(`- Selector: \`${d.selector}\``);
  if (d.pipeName) out.push(`- Pipe name: \`${d.pipeName}\``);
  if (d.jsDoc) out.push('\n' + d.jsDoc);
  if (d.source) out.push('\n' + code('ts', d.source));
  if (d.members?.length) {
    out.push(
      '\n' +
        table(
          ['Name', 'Kind', 'Type / signature', 'Required', 'Default'],
          d.members.map((m) => [
            '`' + (m.alias ?? m.name) + '`',
            m.kind,
            m.signature ? '`' + m.signature + '`' : m.type ? '`' + m.type + '`' : '',
            m.required ? 'yes' : '',
            m.default ? '`' + m.default + '`' : '',
          ]),
        ),
    );
  }
  return out.join('\n');
}

export function renderTheme(theme: Theme): string {
  const sections = new Map<string, Theme['variables']>();
  for (const v of theme.variables) {
    const s = v.section ?? 'Variables';
    sections.set(s, [...(sections.get(s) ?? []), v]);
  }
  return [
    `## ${theme.name}`,
    `Add to \`angular.json\` → \`styles\`: \`"${theme.stylesPath}"\`. Activate it with \`provideDdr({ theme: { name: '${theme.name}' } })\` or \`DdrThemeService.setTheme('${theme.name}')\`.`,
    ...[...sections].map(([s, vars]) => `### ${s}\n\n` + table(['Variable', 'Value'], vars.map((v) => ['`' + v.name + '`', '`' + v.value + '`']))),
  ].join('\n\n');
}

export function renderOverview(k: Knowledge, lang: Lang): string {
  const { library: lib } = k.kb;
  const byType = new Map<string, DocElement[]>();
  for (const e of k.kb.elements) byType.set(e.type, [...(byType.get(e.type) ?? []), e]);
  const plural = (t: string) => (t.endsWith('s') ? t : t + 's');

  return [
    `# ${lib.name} ${lib.version}`,
    `${lib.description}. Angular ${lib.angularVersion} component library (the major version of ddr-ng always matches the major version of Angular).`,
    `- Website / docs: ${lib.homepage}`,
    `- Repository: ${lib.repository}`,
    `- Install: \`npm install ${lib.name}@${lib.version}\``,
    `- Peer dependencies: ${Object.entries(lib.peerDependencies).map(([n, v]) => `\`${n}@${v}\``).join(', ')}`,
    `- Bundled dependencies: ${Object.entries(lib.dependencies).map(([n, v]) => `\`${n}@${v}\``).join(', ')}`,
    `- Themes: ${k.kb.themes.map((t) => '`' + t.name + '`').join(', ')}`,
    '',
    '## Usage rules',
    '- Every component, directive and pipe is **standalone**: import the class and add it to the `imports` array of your component.',
    '- Import from the **secondary entry points** (e.g. `ddr-ng/components/button`, `ddr-ng/directives/tooltip`, `ddr-ng/translate`), not from deep paths. Each element below indicates its entry point.',
    '- The API is signal-based: inputs are `input()`, two-way bindings are `model()` (use `[(value)]`), events are `output()`.',
    '- Configure the library globally with `provideDdr({ theme, translate })` from `ddr-ng/providers/config` in `app.config.ts`, and add the theme SCSS, Bootstrap and Bootstrap Icons to `angular.json` styles (see the `get-started` guide).',
    '- Icons are Bootstrap Icons classes (e.g. `icon="bi bi-person"`).',
    '',
    '## Guides',
    ...k.kb.guides.map((g) => `- \`${g.id}\`: ${g.title} (${g.url})`),
    '',
    ...[...byType].flatMap(([type, els]) => [`## ${plural(type[0]!.toUpperCase() + type.slice(1))}`, ...els.map((e) => renderElementSummary(e, lang)), '']),
    '## Entry points',
    ...k.kb.entryPoints.filter((ep) => ep.path !== lib.name).map((ep) => `- \`${ep.path}\`: ${ep.exports.join(', ')}`),
  ].join('\n');
}
