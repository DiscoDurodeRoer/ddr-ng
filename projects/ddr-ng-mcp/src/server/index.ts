#!/usr/bin/env node
/**
 * Servidor MCP (stdio) con toda la documentación de la librería ddr-ng.
 *
 * Variables de entorno:
 *  - DDR_NG_MCP_LANG: idioma por defecto de las respuestas (`en` | `es`). Por defecto `en`.
 *  - DDR_NG_MCP_DATA: ruta alternativa al fichero data/ddr-ng.json.
 */
import { McpServer, ResourceTemplate } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { z } from 'zod';
import type { Lang } from '../model.js';
import { DEFAULT_LANG, Knowledge, loadKnowledgeBase } from './knowledge.js';
import { renderDeclaration, renderElement, renderElementSummary, renderExample, renderOverview, renderTheme } from './render.js';
import { search } from './search.js';

const k = new Knowledge(loadKnowledgeBase());
const { library } = k.kb;

const server = new McpServer(
  { name: 'ddr-ng', title: `ddr-ng ${library.version} documentation`, version: library.version },
  {
    instructions:
      `Documentation server for the Angular component library ddr-ng ${library.version} (${library.homepage}). ` +
      'Use it whenever the user writes Angular code with ddr-ng (selectors ddr-*, pipes ddr*, imports from "ddr-ng/..."). ' +
      'Start with ddr_overview or ddr_search, then ddr_get_element for the exact API (inputs, outputs, models, templates, slots, CSS classes, types) ' +
      'and ddr_get_examples for working code. Never invent inputs or outputs: rely on what these tools return.',
  },
);

const langSchema = z.enum(['en', 'es']).optional().describe(`Language of the descriptions (default: ${DEFAULT_LANG})`);
const text = (t: string) => ({ content: [{ type: 'text' as const, text: t }] });
const error = (t: string) => ({ content: [{ type: 'text' as const, text: t }], isError: true });
const langOf = (l?: Lang) => l ?? DEFAULT_LANG;
const readOnly = { readOnlyHint: true, openWorldHint: false } as const;

function notFound(name: string): string {
  const suggestions = k.suggestElements(name);
  return (
    `No ddr-ng element matches "${name}".` +
    (suggestions.length ? ` Did you mean: ${suggestions.map((e) => `\`${e.id}\``).join(', ')}?` : '') +
    ' Use ddr_list_elements to see every element.'
  );
}

// ---------------------------------------------------------------------------
// Tools
// ---------------------------------------------------------------------------

server.registerTool(
  'ddr_overview',
  {
    title: 'ddr-ng overview',
    description:
      'Overview of the ddr-ng library: version, installation, usage rules, guides, every component/directive/pipe/service with its entry point, and all entry points with their exports.',
    inputSchema: { lang: langSchema },
    annotations: readOnly,
  },
  async ({ lang }) => text(renderOverview(k, langOf(lang))),
);

server.registerTool(
  'ddr_list_elements',
  {
    title: 'List ddr-ng elements',
    description: 'Lists the documented components, directives, pipes and services of ddr-ng, optionally filtered by type or category.',
    inputSchema: {
      type: z.enum(['component', 'directive', 'pipe', 'service']).optional().describe('Filter by element type'),
      category: z.string().optional().describe('Filter by menu category, e.g. "Form", "Data", "Buttons", "Composite"'),
      lang: langSchema,
    },
    annotations: readOnly,
  },
  async ({ type, category, lang }) => {
    const l = langOf(lang);
    const els = k.kb.elements.filter(
      (e) =>
        (!type || e.type === type) &&
        (!category || [e.category?.en, e.category?.es].some((c) => c?.toLowerCase() === category.toLowerCase())),
    );
    if (!els.length) return error('No elements match the filters.');
    return text(`${els.length} elements:\n\n` + els.map((e) => renderElementSummary(e, l) + (e.category ? ` [${e.category[l]}]` : '')).join('\n'));
  },
);

server.registerTool(
  'ddr_get_element',
  {
    title: 'Get ddr-ng element documentation',
    description:
      'Full documentation of a ddr-ng component, directive, pipe or service: description, import statement, selector, inputs, models (two-way binding), outputs, ' +
      'pipe parameters, service methods, ng-template references, content slots, translation keys, CSS classes, related types and examples. ' +
      'Accepts the id (ddr-button), the class name (DdrButtonComponent), the selector, the pipe name (ddrTranslate) or the title (Button).',
    inputSchema: {
      name: z.string().describe('Element name, e.g. "ddr-dropdown", "DdrTableComponent", "ddrTranslate", "toast service"'),
      includeExamples: z.boolean().optional().describe('Include the full code of every example (default false: only the titles)'),
      lang: langSchema,
    },
    annotations: readOnly,
  },
  async ({ name, includeExamples, lang }) => {
    const e = k.findElement(name);
    if (!e) return error(notFound(name));
    return text(renderElement(e, k, langOf(lang), includeExamples ?? false));
  },
);

server.registerTool(
  'ddr_get_examples',
  {
    title: 'Get ddr-ng examples',
    description:
      'Working examples (HTML template + TypeScript component, plus SCSS and auxiliary interfaces when needed) of a ddr-ng element, taken from the official documentation. ' +
      'Filter by example number or by a text that appears in the title (e.g. "reactive", "signal forms", "template", "disabled").',
    inputSchema: {
      name: z.string().describe('Element name, e.g. "ddr-input"'),
      example: z.number().int().positive().optional().describe('Example number (1-based)'),
      filter: z.string().optional().describe('Only examples whose title contains this text'),
      lang: langSchema,
    },
    annotations: readOnly,
  },
  async ({ name, example, filter, lang }) => {
    const l = langOf(lang);
    const e = k.findElement(name);
    if (!e) return error(notFound(name));
    let items = e.examples.map((ex, i) => ({ ex, i }));
    if (example) items = items.filter(({ i }) => i + 1 === example);
    if (filter) {
      const f = filter.toLowerCase();
      items = items.filter(({ ex }) => [ex.title.en, ex.title.es].some((t) => t.toLowerCase().includes(f)));
    }
    if (!items.length) {
      return error(`No examples match. Available examples of ${e.id}:\n` + e.examples.map((ex, i) => `${i + 1}. ${ex.title[l]}`).join('\n'));
    }
    return text(`# ${e.title} examples\n\n` + items.map(({ ex, i }) => renderExample(ex, i, k.kb, l)).join('\n\n'));
  },
);

server.registerTool(
  'ddr_search',
  {
    title: 'Search ddr-ng documentation',
    description:
      'Full-text search across ddr-ng elements (names, descriptions, inputs, outputs), types/interfaces, guides, changelog and theme variables. ' +
      'Use it when you do not know which element covers a need, e.g. "select multiple options", "file upload", "pagination", "$primary".',
    inputSchema: {
      query: z.string().min(1).describe('Search terms (English or Spanish)'),
      limit: z.number().int().min(1).max(50).optional().describe('Maximum results (default 10)'),
      lang: langSchema,
    },
    annotations: readOnly,
  },
  async ({ query, limit, lang }) => {
    const hits = search(k, query, langOf(lang), limit ?? 10);
    if (!hits.length) return error(`No results for "${query}".`);
    const next: Record<string, string> = {
      element: 'ddr_get_element',
      declaration: 'ddr_get_api',
      guide: 'ddr_get_guide',
      changelog: 'ddr_get_changelog',
      'theme-variable': 'ddr_get_theme',
    };
    return text(hits.map((h) => `- [${h.kind}] **${h.title}** → \`${next[h.kind]}("${h.id.split(':')[0]}")\`\n  ${h.snippet}`).join('\n'));
  },
);

server.registerTool(
  'ddr_get_api',
  {
    title: 'Get ddr-ng API declaration',
    description:
      'Exact TypeScript declaration from the ddr-ng source code: interfaces, types, enums, functions (provideDdr...), constants and classes with their members. ' +
      'Pass a declaration name (DdrSelectItem, DdrTheme, DdrConfig, DdrToastService) or an entry point path (ddr-ng/types) to get all its exports.',
    inputSchema: {
      name: z.string().describe('Declaration name or entry point path'),
    },
    annotations: readOnly,
  },
  async ({ name }) => {
    const ep = k.kb.entryPoints.find((e) => e.path === name || e.path === `ddr-ng/${name}` || e.folder === name);
    if (ep) {
      const decls = k.kb.declarations.filter((d) => (ep.path === library.name ? ep.exports.includes(d.name) : d.entryPoint === ep.path));
      return text(`# ${ep.path}\n\n` + decls.map(renderDeclaration).join('\n\n'));
    }
    const d = k.declaration(name);
    if (d) return text(renderDeclaration(d));
    const partial = k.kb.declarations.filter((x) => x.name.toLowerCase().includes(name.toLowerCase()));
    if (partial.length) return text(partial.map(renderDeclaration).join('\n\n'));
    return error(`No declaration or entry point named "${name}". Entry points: ${k.kb.entryPoints.map((e) => e.path).join(', ')}`);
  },
);

server.registerTool(
  'ddr_get_guide',
  {
    title: 'Get ddr-ng guide',
    description: `Guides of the ddr-ng documentation: ${k.kb.guides.map((g) => `"${g.id}" (${g.title})`).join(', ')}. Installation, angular.json styles, provideDdr configuration, themes and translations.`,
    inputSchema: {
      topic: z.enum(k.kb.guides.map((g) => g.id) as [string, ...string[]]).describe('Guide id'),
      lang: langSchema,
    },
    annotations: readOnly,
  },
  async ({ topic, lang }) => {
    const g = k.findGuide(topic);
    if (!g) return error(`Unknown guide "${topic}".`);
    return text(`# ${g.title}\n\nSource: ${g.url}\n\n${g.content[langOf(lang)]}`);
  },
);

server.registerTool(
  'ddr_get_theme',
  {
    title: 'Get ddr-ng theme variables',
    description: `SCSS variables (colors of panels, inputs, buttons, tooltips...) of the ddr-ng themes: ${k.kb.themes.map((t) => t.name).join(', ')}. Without a name returns every theme.`,
    inputSchema: {
      name: z.enum(k.kb.themes.map((t) => t.name) as [string, ...string[]]).optional().describe('Theme name'),
    },
    annotations: readOnly,
  },
  async ({ name }) => {
    const themes = name ? k.kb.themes.filter((t) => t.name === name) : k.kb.themes;
    return text(themes.map(renderTheme).join('\n\n'));
  },
);

server.registerTool(
  'ddr_get_changelog',
  {
    title: 'Get ddr-ng changelog',
    description: 'Changes of each ddr-ng version. Without a version returns the latest versions.',
    inputSchema: {
      version: z.string().optional().describe('Version (e.g. "22.0.3") or prefix (e.g. "22")'),
      limit: z.number().int().min(1).max(50).optional().describe('Number of versions when no exact version is given (default 3)'),
      lang: langSchema,
    },
    annotations: readOnly,
  },
  async ({ version, limit, lang }) => {
    const l = langOf(lang);
    const exact = version ? k.kb.changelog.filter((c) => c.version === version) : [];
    const entries = exact.length
      ? exact
      : k.kb.changelog.filter((c) => !version || c.version.startsWith(version)).slice(0, limit ?? 3);
    if (!entries.length) return error(`No changelog for "${version}". Versions: ${k.kb.changelog.map((c) => c.version).join(', ')}`);
    return text(entries.map((c) => `## ${c.version}\n\n${c.changes[l]}`).join('\n\n'));
  },
);

// ---------------------------------------------------------------------------
// Resources
// ---------------------------------------------------------------------------

const md = (uri: URL, body: string) => ({ contents: [{ uri: uri.href, mimeType: 'text/markdown', text: body }] });

server.registerResource(
  'overview',
  'ddr-ng://overview',
  { title: `ddr-ng ${library.version} overview`, description: 'Library overview, usage rules and index of elements', mimeType: 'text/markdown' },
  async (uri) => md(uri, renderOverview(k, DEFAULT_LANG)),
);

server.registerResource(
  'element',
  new ResourceTemplate('ddr-ng://elements/{id}', {
    list: async () => ({
      resources: k.kb.elements.map((e) => ({
        uri: `ddr-ng://elements/${e.id}`,
        name: e.id,
        title: `${e.title} (${e.type})`,
        description: e.description[DEFAULT_LANG],
        mimeType: 'text/markdown',
      })),
    }),
    complete: { id: (value) => k.kb.elements.map((e) => e.id).filter((id) => id.startsWith(value)) },
  }),
  { title: 'ddr-ng element', description: 'Documentation of a component, directive, pipe or service', mimeType: 'text/markdown' },
  async (uri, { id }) => {
    const e = k.findElement(String(id));
    if (!e) throw new Error(notFound(String(id)));
    return md(uri, renderElement(e, k, DEFAULT_LANG, true));
  },
);

server.registerResource(
  'guide',
  new ResourceTemplate('ddr-ng://guides/{id}', {
    list: async () => ({
      resources: k.kb.guides.map((g) => ({ uri: `ddr-ng://guides/${g.id}`, name: g.id, title: g.title, mimeType: 'text/markdown' })),
    }),
  }),
  { title: 'ddr-ng guide', description: 'Get started, themes and translations guides', mimeType: 'text/markdown' },
  async (uri, { id }) => {
    const g = k.findGuide(String(id));
    if (!g) throw new Error(`Unknown guide "${id}"`);
    return md(uri, `# ${g.title}\n\n${g.content[DEFAULT_LANG]}`);
  },
);

server.registerResource(
  'changelog',
  'ddr-ng://changelog',
  { title: 'ddr-ng changelog', description: 'Changes of every version', mimeType: 'text/markdown' },
  async (uri) => md(uri, k.kb.changelog.map((c) => `## ${c.version}\n\n${c.changes[DEFAULT_LANG]}`).join('\n\n')),
);

// ---------------------------------------------------------------------------
// Prompts
// ---------------------------------------------------------------------------

server.registerPrompt(
  'ddr_build_ui',
  {
    title: 'Build UI with ddr-ng',
    description: 'Implements an Angular screen or component using ddr-ng elements, checking their real API first',
    argsSchema: { task: z.string().describe('What to build, e.g. "a login form with remember me"') },
  },
  ({ task }) => ({
    messages: [
      {
        role: 'user',
        content: {
          type: 'text',
          text:
            `Build the following with Angular ${library.angularVersion} and ddr-ng ${library.version}: ${task}\n\n` +
            'Steps:\n' +
            '1. Use ddr_search / ddr_overview to choose the ddr-ng elements that fit.\n' +
            '2. For each element call ddr_get_element and, if useful, ddr_get_examples, and use ONLY the inputs/outputs they document.\n' +
            '3. Write standalone components using signals, inject(), and imports from the ddr-ng secondary entry points.\n' +
            '4. If the app is not configured yet, follow ddr_get_guide("get-started") (angular.json styles and provideDdr).',
        },
      },
    ],
  }),
);

await server.connect(new StdioServerTransport());
console.error(`ddr-ng MCP ${library.version} ready (${k.kb.elements.length} elements, lang ${DEFAULT_LANG})`);
