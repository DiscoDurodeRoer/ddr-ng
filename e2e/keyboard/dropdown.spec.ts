import { expect, Locator, Page, test } from '@playwright/test';
import { openDocsPage } from '../support/docs';

/** El elemento `selector` del ejemplo n de la documentación (se localiza por el título de su acordeón) */
function elementOfExample(page: Page, n: number, selector: string): Locator {
  return page.locator('ddr-accordion', { hasText: new RegExp(`Example ${n}:`) }).locator(selector).first();
}

async function openExamples(page: Page, route: string): Promise<void> {
  await openDocsPage(page, route);
  // Los ejemplos están en su pestaña (se abre con el ratón: ddr-tabs aún no se puede usar con el teclado)
  await page.locator('.ddr-tabs__title', { hasText: 'Examples' }).first().click();
}

test.describe('Teclado: ddr-dropdown', () => {
  let dropdown: Locator;
  let trigger: Locator;

  test.beforeEach(async ({ page }) => {
    await openExamples(page, 'ddr-dropdown');
    dropdown = elementOfExample(page, 1, 'ddr-dropdown');
    await dropdown.scrollIntoViewIfNeeded();
    trigger = dropdown.locator('ddr-input-group input');
  });

  test('se abre con flecha abajo, se navega con flechas y se elige con Enter', async ({ page }) => {
    await trigger.focus();
    await expect(trigger).toHaveAttribute('role', 'combobox');
    await expect(trigger).toHaveAttribute('aria-expanded', 'false');

    await page.keyboard.press('ArrowDown');
    const listbox = dropdown.locator('[role="listbox"]');
    await expect(listbox, 'Debe abrirse el listbox').toBeVisible();
    await expect(trigger).toHaveAttribute('aria-expanded', 'true');

    // Con filtro, el foco pasa al buscador, que apunta a la opción activa
    const filter = dropdown.locator('.ddr-dropdown__panel-items--search--input');
    await expect(filter, 'El foco debe ir al buscador').toBeFocused();
    const options = listbox.locator('[role="option"]');
    await expect(filter).toHaveAttribute('aria-activedescendant', (await options.nth(0).getAttribute('id'))!);

    await page.keyboard.press('ArrowDown');
    const second = options.nth(1);
    await expect(filter).toHaveAttribute('aria-activedescendant', (await second.getAttribute('id'))!);
    const secondText = (await second.innerText()).trim();

    await page.keyboard.press('Enter');
    await expect(listbox, 'Debe cerrarse al elegir').toHaveCount(0);
    await expect(trigger, 'El foco vuelve al input').toBeFocused();
    await expect(trigger).toHaveValue(secondText);
  });

  test('Escape cierra sin elegir y devuelve el foco', async ({ page }) => {
    await trigger.focus();
    const before = await trigger.inputValue();
    await page.keyboard.press('Enter');
    await expect(dropdown.locator('[role="listbox"]')).toBeVisible();

    await page.keyboard.press('ArrowDown');
    await page.keyboard.press('Escape');
    await expect(dropdown.locator('[role="listbox"]')).toHaveCount(0);
    await expect(trigger).toBeFocused();
    await expect(trigger).toHaveValue(before);
  });
});

test.describe('Teclado: ddr-language-switch', () => {
  test('cambia el idioma con el teclado y muestra los nombres nativos', async ({ page }) => {
    await openExamples(page, 'ddr-language-switch');
    const languageSwitch = elementOfExample(page, 1, 'ddr-language-switch');
    await languageSwitch.scrollIntoViewIfNeeded();
    const trigger = languageSwitch.locator('ddr-input-group input');

    await trigger.focus();
    await page.keyboard.press('ArrowDown');
    const options = languageSwitch.locator('[role="option"]');
    await expect(options.locator('span[lang="en"]')).toHaveText('English');
    await expect(options.locator('span[lang="es"]')).toHaveText('Español');

    // Va a Español (End) y lo elige
    await page.keyboard.press('End');
    await page.keyboard.press('Enter');

    await expect(page.locator('html'), 'Debe cambiar el lang del documento').toHaveAttribute('lang', 'es');
    // La documentación ya está en español: el acordeón pasa a llamarse "Ejemplo 1:"
    const switchInSpanish = page.locator('ddr-accordion', { hasText: /Ejemplo 1:/ }).locator('ddr-language-switch').first();
    await expect(switchInSpanish.locator('ddr-input-group input')).toHaveValue('Español');
  });
});
