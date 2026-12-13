import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { Page } from '@playwright/test';

/**
 * Rutas de los showcases de la librería (componentes, directivas, pipes, servicios…), leídas de app.routes.ts.
 * Se excluyen las páginas generales de la documentación (data.type 'page': get-started, changelog…) y el comodín '**'.
 */
export function showcaseRoutes(): string[] {
  const source = readFileSync(resolve('src/app/app.routes.ts'), 'utf8');
  // Cada trozo empieza en un "path:" y llega hasta el siguiente, así que contiene el data.type de esa ruta
  return source
    .split(/(?=path:\s*')/)
    .map((chunk) => ({ path: chunk.match(/^path:\s*'([^']*)'/)?.[1], type: chunk.match(/type:\s*'([^']*)'/)?.[1] }))
    .filter(({ path, type }) => path && path !== '**' && type && type !== 'page')
    .map(({ path }) => path!);
}

/** Temas de la librería, leídos de THEME en constants-ddr.ts */
export function themes(): string[] {
  const source = readFileSync(resolve('projects/ddr-ng-lib/constants/src/constants-ddr.ts'), 'utf8');
  const block = source.match(/export const THEME = \{([^}]*)\}/)?.[1] ?? '';
  return [...block.matchAll(/'(ddr-[a-z-]+)'/g)].map((match) => match[1]);
}

/** Abre una página de la documentación y espera a que se hayan cargado sus datos y ejemplos */
export async function openDocsPage(page: Page, route: string): Promise<void> {
  await page.goto(`/${route}`);
  await page.waitForLoadState('networkidle');
  await page.evaluate(() => document.fonts.ready);
}

/** Aplica un tema cambiando su clase en <body>, igual que DdrThemeService (los 4 temas están en la build) */
export async function applyTheme(page: Page, theme: string, allThemes: string[]): Promise<void> {
  await page.evaluate(
    ({ theme, allThemes }) => {
      document.body.classList.remove(...allThemes);
      document.body.classList.add(theme);
    },
    { theme, allThemes },
  );
  // Un frame para que se apliquen los estilos antes de analizar
  await page.evaluate(() => new Promise((resolve) => requestAnimationFrame(() => resolve(null))));
}
