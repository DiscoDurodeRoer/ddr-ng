// Arranca el servidor por stdio (como lo hace Claude) y comprueba cada tool, resource y prompt.
import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { StdioClientTransport } from '@modelcontextprotocol/sdk/client/stdio.js';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';

const serverPath = fileURLToPath(new URL('../../../dist/ddr-ng-mcp/server/index.js', import.meta.url));
const client = new Client({ name: 'ddr-ng-mcp-smoke-test', version: '1.0.0' });
await client.connect(new StdioClientTransport({ command: process.execPath, args: [serverPath], stderr: 'ignore' }));

const verbose = process.argv.includes('--verbose');
let failures = 0;

async function check(tool, args, ...expected) {
  const res = await client.callTool({ name: tool, arguments: args });
  const text = res.content.map((c) => c.text).join('\n');
  try {
    assert.ok(!res.isError, `${tool} devolvió error: ${text.slice(0, 300)}`);
    for (const e of expected) assert.ok(text.includes(e), `${tool}(${JSON.stringify(args)}) no contiene "${e}"`);
    console.log(`ok   ${tool} ${JSON.stringify(args)} (${text.length} chars)`);
  } catch (err) {
    failures++;
    console.error(`FAIL ${err.message}`);
  }
  if (verbose) console.log(text + '\n' + '-'.repeat(80));
  return text;
}

const { tools } = await client.listTools();
console.log(`tools: ${tools.map((t) => t.name).join(', ')}`);

await check('ddr_overview', {}, 'ddr-ng/components/button', 'provideDdr');
await check('ddr_list_elements', { type: 'pipe' }, 'ddrTranslate');
await check('ddr_get_element', { name: 'ddr-button' }, '## Inputs', '`mode`', "import { DdrButtonComponent } from 'ddr-ng/components/button';", 'DdrModeButton');
await check('ddr_get_element', { name: 'DdrDropdownComponent', lang: 'es' }, '## Inputs / Outputs', 'DdrSelectItem');
await check('ddr_get_element', { name: 'ddrTranslate' }, 'ddr-ng/translate');
await check('ddr_get_element', { name: 'toast service' }, 'addSuccessMessage');
await check('ddr_get_element', { name: 'paginator pipe' }, 'DdrPaginatorPipe');
await check('ddr_get_examples', { name: 'ddr-input', example: 1 }, '```html', '```ts');
await check('ddr_get_examples', { name: 'ddr-table', example: 1 }, 'DdrTableCol');
await check('ddr_search', { query: 'select multiple options' }, 'ddr-dropdown-multiple');
await check('ddr_search', { query: 'subir ficheros', lang: 'es' }, 'ddr-input-file');
await check('ddr_get_api', { name: 'DdrSelectItem' }, 'export interface DdrSelectItem');
await check('ddr_get_api', { name: 'ddr-ng/types' }, 'DdrTheme');
await check('ddr_get_guide', { topic: 'get-started' }, 'npm install ddr-ng', 'provideDdr');
await check('ddr_get_guide', { topic: 'translate', lang: 'es' }, 'DdrTranslate');
await check('ddr_get_theme', { name: 'ddr-dark' }, '$primary');
await check('ddr_get_changelog', { version: '22.0.3' }, '22.0.3');

const unknown = await client.callTool({ name: 'ddr_get_element', arguments: { name: 'ddr-buton' } });
assert.ok(unknown.isError && unknown.content[0].text.includes('ddr-button'), 'Debería sugerir ddr-button');
console.log('ok   sugerencias para nombres mal escritos');

const { resources } = await client.listResources();
const { resourceTemplates } = await client.listResourceTemplates();
const element = await client.readResource({ uri: 'ddr-ng://elements/ddr-toggle' });
assert.ok(element.contents[0].text.includes('## Examples'));
const { prompts } = await client.listPrompts();
console.log(`ok   ${resources.length} resources, ${resourceTemplates.length} templates, ${prompts.length} prompts`);

await client.close();
if (failures) {
  console.error(`\n${failures} comprobaciones fallidas`);
  process.exit(1);
}
console.log('\nTodo correcto');
