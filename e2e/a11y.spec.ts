import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import type { Result } from 'axe-core';
import { applyTheme, openDocsPage, showcaseRoutes, themes } from './support/docs';

/**
 * Accesibilidad (WCAG 2.2 AA con axe) de cada showcase de la documentación en cada tema.
 * Solo los showcases de la librería: las páginas generales (get-started, changelog…) no se analizan.
 *
 * Los fallos ya conocidos están en e2e/a11y-baseline/<ruta>.json como { tema: { regla: nº de elementos } }.
 * El test falla si aparece una regla nueva o si aumenta el número de elementos de una regla conocida.
 * Para regenerar la línea base después de arreglar (o aceptar) fallos: npm run test-a11y-update
 */

const WCAG_TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'];
const BASELINE_DIR = resolve('e2e/a11y-baseline');
const THEMES = themes();

type Baseline = Record<string, Record<string, number>>;

function readBaseline(route: string): Baseline {
  const file = join(BASELINE_DIR, `${route}.json`);
  return existsSync(file) ? JSON.parse(readFileSync(file, 'utf8')) : {};
}

function writeBaseline(route: string, baseline: Baseline): void {
  const file = join(BASELINE_DIR, `${route}.json`);
  const hasViolations = Object.values(baseline).some((rules) => Object.keys(rules).length > 0);
  mkdirSync(BASELINE_DIR, { recursive: true });
  if (hasViolations) {
    writeFileSync(file, JSON.stringify(baseline, null, 2) + '\n');
  } else if (existsSync(file)) {
    writeFileSync(file, '{}\n');
  }
}

function describeViolation(theme: string, violation: Result, known: number | undefined): string {
  // Por cada elemento: su selector y el primer motivo concreto (p. ej. el contraste medido)
  const nodes = violation.nodes
    .slice(0, 5)
    .map((node) => {
      const reason = node.failureSummary?.split('\n').map((line) => line.trim()).find((line) => line && !line.startsWith('Fix ')) ?? '';
      return `      - ${node.target.join(' ')}\n        ${reason}`;
    })
    .join('\n');
  const more = violation.nodes.length > 5 ? `\n      … y ${violation.nodes.length - 5} más` : '';
  const count = known === undefined ? `${violation.nodes.length} elementos (nueva)` : `${violation.nodes.length} elementos (antes ${known})`;
  return `  [${theme}] ${violation.id} (${violation.impact}): ${violation.help}\n    ${count} · ${violation.helpUrl}\n${nodes}${more}`;
}

test.describe('Accesibilidad (axe, WCAG 2.2 AA)', () => {
  for (const route of showcaseRoutes()) {
    test(route, async ({ page }, testInfo) => {
      // Varias pestañas por cuatro temas: bastante más que los 30 s por defecto
      test.setTimeout(180_000);
      await openDocsPage(page, route);

      // ddr-tabs solo pinta la pestaña abierta: se analiza cada pestaña de la página (API, ejemplos, estilos…)
      const tabs = page.locator('base-showcase ddr-tabs').first().locator(':scope > .ddr-tabs > .ddr-tabs__titles > .ddr-tabs__title');
      const tabCount = await tabs.count();

      // tema -> regla -> elementos distintos (los que se repiten en todas las pestañas, como la cabecera, cuentan una vez)
      const found = new Map<string, Map<string, { violation: Result; targets: Set<string> }>>();
      for (let tab = 0; tab < Math.max(tabCount, 1); tab++) {
        if (tabCount) {
          await tabs.nth(tab).click();
          await page.waitForLoadState('networkidle');
        }
        for (const theme of THEMES) {
          await applyTheme(page, theme, THEMES);
          // El contenido de los iframes es de terceros (p. ej. YouTube) y cambia entre cargas: no se analiza por dentro,
          // pero el <iframe> en sí sí (title, etc.). options() va antes que withTags(): si no, sustituye sus reglas
          // y se ejecutan todas las de axe, también las de buenas prácticas que no son WCAG
          const { violations } = await new AxeBuilder({ page }).options({ iframes: false }).withTags(WCAG_TAGS).analyze();
          const rules = found.get(theme) ?? new Map();
          found.set(theme, rules);
          for (const violation of violations) {
            const entry = rules.get(violation.id) ?? { violation: { ...violation, nodes: [] }, targets: new Set<string>() };
            rules.set(violation.id, entry);
            for (const node of violation.nodes) {
              // Las clases se ordenan: el mismo elemento puede tenerlas en otro orden según la pestaña y contaría dos veces
              const target = node.target.join(' ').replace(/(?:\.[\w-]+)+/g, (classes: string) =>
                classes.split('.').filter(Boolean).sort().map((name: string) => '.' + name).join(''));
              if (!entry.targets.has(target)) {
                entry.targets.add(target);
                entry.violation.nodes.push(node);
              }
            }
          }
        }
      }

      const baseline = readBaseline(route);
      const current: Baseline = {};
      const regressions: string[] = [];
      const fixed: string[] = [];

      for (const theme of THEMES) {
        const rules = found.get(theme) ?? new Map();
        current[theme] = Object.fromEntries([...rules].map(([rule, entry]) => [rule, entry.targets.size]));
        const known = baseline[theme] ?? {};

        for (const [rule, { violation, targets }] of rules) {
          const before = known[rule];
          if (before === undefined || targets.size > before) {
            regressions.push(describeViolation(theme, violation, before));
          }
        }
        for (const [rule, count] of Object.entries(known)) {
          const now = current[theme][rule] ?? 0;
          if (now < count) fixed.push(`[${theme}] ${rule}: ${count} → ${now}`);
        }
      }

      // --update-snapshots (npm run test-a11y-update) regenera la línea base en vez de comparar
      if (['all', 'changed'].includes(testInfo.config.updateSnapshots)) {
        writeBaseline(route, current);
        return;
      }

      if (fixed.length) {
        testInfo.annotations.push({
          type: 'a11y-mejorado',
          description: `Hay menos fallos que en la línea base; actualízala con npm run test-a11y-update:\n${fixed.join('\n')}`,
        });
      }

      expect(regressions, `Fallos de accesibilidad nuevos en /${route}:\n${regressions.join('\n')}`).toEqual([]);
    });
  }
});
