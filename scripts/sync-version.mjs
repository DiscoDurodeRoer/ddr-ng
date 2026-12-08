#!/usr/bin/env node
/**
 * Sincroniza la versión del package.json raíz con el resto del repositorio.
 *
 * Se ejecuta solo tras `npm version <x.y.z>` (hook "version" del package.json raíz),
 * o a mano con `npm run sync-version`. Con `--check` no escribe nada: solo lista
 * los ficheros desactualizados y sale con código 1 si hay alguno.
 *
 * Actualiza:
 *  - projects/ddr-ng-lib/package.json y projects/ddr-ng-mcp/package.json (version)
 *  - README.md y projects/ddr-ng-lib/README.md (badge y `npm install ddr-ng@x.y.z`)
 *  - src/app/version.ts (constante que usa la app de documentación)
 *  - public/data/versions.json (añade la versión al principio si no está)
 *  - public/data/changelog.json (añade un nodo vacío para la versión si no está)
 */
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const CHECK = process.argv.includes('--check');

const read = (file) => readFileSync(join(ROOT, file), 'utf8');
const version = JSON.parse(read('package.json')).version;

if (!/^\d+\.\d+\.\d+(-[\w.]+)?$/.test(version)) {
  console.error(`Versión no válida en package.json: ${version}`);
  process.exit(1);
}

const changed = [];

/** Aplica `transform` al contenido del fichero y lo guarda si cambia. */
function update(file, transform) {
  const before = existsSync(join(ROOT, file)) ? read(file) : '';
  const after = transform(before);
  // Con core.autocrlf el checkout puede tener CRLF: se compara sin tener en cuenta los saltos de línea.
  const eol = (text) => text.replace(/\r\n/g, '\n');
  if (eol(after) === eol(before)) return;
  changed.push(file);
  if (!CHECK) writeFileSync(join(ROOT, file), after);
}

/** Cambia `version` en un package.json conservando el formato (2 espacios + salto final). */
const setPackageVersion = (text) => {
  const pkg = JSON.parse(text);
  if (pkg.version === version) return text;
  pkg.version = version;
  return JSON.stringify(pkg, null, 2) + '\n';
};

/** Badge de npm y comandos de instalación de los README. */
const setReadmeVersion = (text) =>
  text
    .replace(/badge\/npm-v[\w.-]+-blue/g, `badge/npm-v${version}-blue`)
    .replace(/package\/ddr-ng\/v\/[\w.-]+/g, `package/ddr-ng/v/${version}`)
    .replace(/ddr-ng@\d+\.\d+\.\d+(-[\w.]+)?/g, `ddr-ng@${version}`);

/** Los JSON de public/data usan 4 espacios y no llevan salto de línea final. */
const toDataJson = (value) => JSON.stringify(value, null, 4);

update('projects/ddr-ng-lib/package.json', setPackageVersion);
update('projects/ddr-ng-mcp/package.json', setPackageVersion);
update('README.md', setReadmeVersion);
update('projects/ddr-ng-lib/README.md', setReadmeVersion);

update(
  'src/app/version.ts',
  () => `// Generado por scripts/sync-version.mjs a partir del package.json raíz. No editar a mano.\nexport const VERSION = '${version}';\n`,
);

update('public/data/versions.json', (text) => {
  const versions = JSON.parse(text);
  if (versions.some((v) => v.value === version)) return text;
  return toDataJson([{ label: `v${version}`, value: version }, ...versions]);
});

update('public/data/changelog.json', (text) => {
  const changelog = JSON.parse(text);
  if (changelog.some((node) => node.name === version)) return text;
  return toDataJson([{ name: version, children: [] }, ...changelog]);
});

if (CHECK) {
  if (changed.length) {
    console.error(`No coinciden con la versión ${version}:\n${changed.map((f) => `  - ${f}`).join('\n')}`);
    console.error('Ejecuta `npm run sync-version` para actualizarlos.');
    process.exit(1);
  }
  console.log(`Versión ${version} sincronizada en todo el repositorio.`);
} else {
  console.log(
    changed.length
      ? `Versión ${version} aplicada en:\n${changed.map((f) => `  - ${f}`).join('\n')}`
      : `Versión ${version}: nada que actualizar.`,
  );
}
