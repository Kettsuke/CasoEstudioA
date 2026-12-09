const { defineConfig, devices } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './Test',
  // Una prueba a la vez y con tiempo de sobra, porque van lentas a propósito
  workers: 1,
  timeout: 120000,
  reporter: 'html',
  use: {
    baseURL: 'http://localhost:3000',
    // Se abre el navegador para ver la prueba en vivo
    headless: false,
    launchOptions: {
      slowMo: 1000
    },
    viewport: { width: 1100, height: 850 },
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'], viewport: { width: 1100, height: 850 } } },
  ],
  // Levanta el servidor de Node antes de correr las pruebas
  webServer: {
    command: 'node Servidor/servidor.js',
    url: 'http://localhost:3000',
    reuseExistingServer: true,
  },
});
