#!/usr/bin/env node
/**
 * Prepara el paquete publicable del MCP en dist/ddr-ng-mcp (en el dist de la raíz del workspace,
 * junto a dist/ddr-ng), donde tsc deja el código compilado y el generador escribe data/ddr-ng.json.
 *
 *  - `node scripts/dist.mjs clean`:   borra dist/ddr-ng-mcp (tsc no elimina las salidas de fuentes borradas).
 *  - `node scripts/dist.mjs package`: escribe package.json (sin scripts ni devDependencies) y README.md.
 *
 * Al ejecutarse desde dist, el servidor y el generador resuelven sus dependencias
 * (@modelcontextprotocol/sdk, zod, typescript) en el node_modules de la raíz: por eso están
 * también en las devDependencies del package.json raíz, con las mismas versiones que aquí.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const MCP_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT_DIR = path.resolve(MCP_DIR, '../../dist/ddr-ng-mcp');

const command = process.argv[2];

if (command === 'clean') {
  fs.rmSync(OUT_DIR, { recursive: true, force: true });
} else if (command === 'package') {
  fs.mkdirSync(OUT_DIR, { recursive: true });
  const pkg = JSON.parse(fs.readFileSync(path.join(MCP_DIR, 'package.json'), 'utf8'));
  delete pkg.scripts;
  delete pkg.devDependencies;
  fs.writeFileSync(path.join(OUT_DIR, 'package.json'), JSON.stringify(pkg, null, 2) + '\n');
  fs.copyFileSync(path.join(MCP_DIR, 'README.md'), path.join(OUT_DIR, 'README.md'));
} else {
  console.error('Uso: node scripts/dist.mjs <clean|package>');
  process.exit(1);
}
