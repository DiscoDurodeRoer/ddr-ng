import { defineConfig, devices } from '@playwright/test';

// Puerto propio: así no se confunde con un `ng serve` abierto (4200, 4300…)
const port = 4399;

/**
 * Tests de accesibilidad (axe) y de teclado sobre la build de la app de documentación.
 * Requiere la build previa: `npm run test-a11y` la hace antes de ejecutarlos.
 */
export default defineConfig({
  testDir: './e2e',
  fullyParallel: true,
  forbidOnly: !!process.env['CI'],
  retries: process.env['CI'] ? 1 : 0,
  reporter: [['list'], ['html', { open: 'never', outputFolder: 'playwright-report' }]],
  outputDir: 'test-results',
  use: {
    baseURL: `http://localhost:${port}`,
    // Sin animaciones: el resultado no depende de en qué punto de una transición se analiza
    reducedMotion: 'reduce',
    trace: 'retain-on-failure',
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
  webServer: {
    command: `node scripts/serve-docs.mjs ${port}`,
    url: `http://localhost:${port}`,
    // Nunca reutilizar: un servidor ya abierto en el puerto podría servir otra versión de la app
    reuseExistingServer: false,
    timeout: 30_000,
  },
});
