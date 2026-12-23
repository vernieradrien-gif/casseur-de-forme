import { defineConfig, devices } from '@playwright/test';

// Tests de bout en bout au format téléphone : `npm run e2e` (construit le jeu puis le sert localement).
export default defineConfig({
  testDir: 'e2e',
  timeout: 120_000,
  fullyParallel: false,
  workers: 1,
  reporter: [['list']],
  use: {
    ...devices['Pixel 7'],
    locale: 'fr-FR',
    baseURL: 'http://localhost:4173/',
    trace: 'retain-on-failure',
  },
  webServer: [
    {
      command: 'npm run build && npx vite preview --port 4173 --strictPort',
      url: 'http://localhost:4173/',
      reuseExistingServer: true,
      timeout: 120_000,
    },
    // Variante itch.io (e2e/itch.spec.ts).
    {
      command: 'npm run build:itch && npx vite preview --outDir dist-itch --port 4174 --strictPort',
      url: 'http://localhost:4174/',
      reuseExistingServer: true,
      timeout: 120_000,
    },
  ],
});
