// Servidor estático mínimo (sin dependencias) para la build de la app de documentación.
// Lo usa Playwright (playwright.config.ts) para los tests de accesibilidad.
// Uso: node scripts/serve-docs.mjs [puerto]
import { createServer } from 'node:http';
import { existsSync, readFileSync, statSync } from 'node:fs';
import { extname, join, normalize, resolve } from 'node:path';

const root = resolve('dist/ddr-ng-documentation/browser');
const port = Number(process.argv[2] ?? process.env.PORT ?? 4399);

if (!existsSync(join(root, 'index.html'))) {
  console.error(`No existe ${root}/index.html. Ejecuta antes "npm run build-documentation".`);
  process.exit(1);
}

const types = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.ico': 'image/x-icon',
  '.webp': 'image/webp',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
  '.txt': 'text/plain; charset=utf-8',
  '.ts': 'text/plain; charset=utf-8',
  '.scss': 'text/plain; charset=utf-8',
};

const index = readFileSync(join(root, 'index.html'));

createServer((req, res) => {
  const path = decodeURIComponent(new URL(req.url ?? '/', 'http://localhost').pathname);
  const file = normalize(join(root, path));

  // Fuera de la carpeta de la build: prohibido
  if (!file.startsWith(root)) {
    res.writeHead(403).end();
    return;
  }

  if (existsSync(file) && statSync(file).isFile()) {
    res.writeHead(200, { 'Content-Type': types[extname(file)] ?? 'application/octet-stream' });
    res.end(readFileSync(file));
    return;
  }

  // Un fichero que no existe (con extensión) es un 404; cualquier otra ruta es de la app (SPA)
  if (extname(path)) {
    res.writeHead(404).end();
    return;
  }

  res.writeHead(200, { 'Content-Type': types['.html'] });
  res.end(index);
}).listen(port, () => console.log(`Documentación en http://localhost:${port}`));
