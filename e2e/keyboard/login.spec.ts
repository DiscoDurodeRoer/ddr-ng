import { expect, Locator, Page, test } from '@playwright/test';
import { openDocsPage } from '../support/docs';

/** Pulsa Tab hasta que el foco llegue a target (o falla tras max pulsaciones) */
async function tabUntilFocused(page: Page, target: Locator, max = 15): Promise<void> {
  for (let i = 0; i < max; i++) {
    if (await target.evaluate((element) => element === document.activeElement)) return;
    await page.keyboard.press('Tab');
  }
  await expect(target, 'Debe poder llegarse con Tab').toBeFocused();
}

/** El ddr-login del ejemplo n de la documentación (se localiza por el título de su acordeón) */
function loginOfExample(page: Page, n: number): Locator {
  return page.locator('ddr-accordion', { hasText: new RegExp(`Example ${n}:`) }).locator('ddr-login').first();
}

test.describe('Teclado: ddr-login', () => {
  test.beforeEach(async ({ page }) => {
    await openDocsPage(page, 'ddr-login');
    // Los ejemplos están en su pestaña (se abre con el ratón: ddr-tabs aún no se puede usar con el teclado)
    await page.locator('.ddr-tabs__title', { hasText: 'Examples' }).first().click();
  });

  // Ejemplo 5: los dos enlaces, con el usuario como email (por defecto)
  test.describe('login', () => {
    let login: Locator;

    test.beforeEach(async ({ page }) => {
      login = loginOfExample(page, 5);
      await login.scrollIntoViewIfNeeded();
    });

    test('recorre el formulario con Tab en orden', async ({ page }) => {
      await login.locator('.ddr-login__user-input input').focus();

      await page.keyboard.press('Tab');
      await expect(login.locator('.ddr-login__input-password input'), 'Tras el usuario va la contraseña').toBeFocused();

      await tabUntilFocused(page, login.locator('.ddr-login__submit-button button'));
      await tabUntilFocused(page, login.locator('.ddr-login__forgot-password'));
      await page.keyboard.press('Tab');
      await expect(login.locator('.ddr-login__create-user'), 'Tras contraseña olvidada va crear usuario').toBeFocused();
    });

    test('el campo de usuario es un email por defecto', async () => {
      const user = login.locator('.ddr-login__user-input input');
      await expect(user).toHaveAttribute('type', 'email');
      await expect(user).toHaveAttribute('autocomplete', 'username');
    });

    test('el navegador marca un email no válido al enviar', async () => {
      const user = login.locator('.ddr-login__user-input input');
      await user.fill('fernando');
      await login.locator('.ddr-login__input-password input').fill('1234');
      await login.locator('.ddr-login__input-password input').press('Enter');

      expect(await user.evaluate((input: HTMLInputElement) => input.validity.typeMismatch), 'El email debe ser no válido').toBe(true);
      expect(await user.evaluate((input) => input.matches(':invalid')), 'El campo debe quedar :invalid').toBe(true);
    });
  });

  // Ejemplo 9: crear y recuperar cuenta con los formularios internos
  test.describe('crear y recuperar cuenta', () => {
    let login: Locator;

    test.beforeEach(async ({ page }) => {
      login = loginOfExample(page, 9);
      await login.scrollIntoViewIfNeeded();
    });

    test('abre recuperar cuenta con Enter y vuelve al login con Espacio', async ({ page }) => {
      await login.locator('.ddr-login__user-input input').focus();
      await tabUntilFocused(page, login.locator('.ddr-login__forgot-password'));
      await page.keyboard.press('Enter');

      const recover = login.locator('ddr-login-recover');
      await expect(recover, 'Enter debe abrir recuperar cuenta').toBeVisible();

      await recover.locator('.ddr-login-recover__user-input input').focus();
      await tabUntilFocused(page, recover.locator('.ddr-login-recover__back'));
      await page.keyboard.press('Space');

      await expect(recover, 'Espacio en volver debe cerrar recuperar cuenta').toHaveCount(0);
      await expect(login.locator('.ddr-login__user-input input'), 'Debe volver el formulario de login').toBeVisible();
    });

    test('abre crear cuenta con Enter y recorre sus campos con Tab', async ({ page }) => {
      await login.locator('.ddr-login__user-input input').focus();
      await tabUntilFocused(page, login.locator('.ddr-login__create-user'));
      await page.keyboard.press('Enter');

      const register = login.locator('ddr-login-register');
      await expect(register, 'Enter debe abrir crear cuenta').toBeVisible();

      await register.locator('.ddr-login-register__user-input input').focus();
      await tabUntilFocused(page, register.locator('.ddr-login-register__input-password input'));
      await tabUntilFocused(page, register.locator('.ddr-login-register__input-confirm-password input'));
      await tabUntilFocused(page, register.locator('.ddr-login-register__submit-button button'));
      await tabUntilFocused(page, register.locator('.ddr-login-register__back'));
    });
  });
});
