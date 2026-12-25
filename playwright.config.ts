import { defineConfig } from '@playwright/test'

/* Runs against the production build: `npm run build` first. Uses the Chrome already on the machine. */
export default defineConfig({
  testDir: 'tests/e2e', fullyParallel: true, workers: 2, timeout: 60_000, reporter: 'list', // the home page plays video: with more browsers at once a laptop runs out of breath
  use: { baseURL: process.env.BASE_URL ?? 'http://localhost:3200', channel: 'chrome', viewport: { width: 1440, height: 900 }, locale: 'es-ES', timezoneId: 'Europe/Madrid' },
  webServer: process.env.BASE_URL ? undefined : { command: 'npx next start -p 3200', url: 'http://localhost:3200/robots.txt', reuseExistingServer: true },
})
