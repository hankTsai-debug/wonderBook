import { defineConfig } from '@playwright/test'

// The dev server's port: one setting for the server and the tests (e2e/smoke.spec.ts reads baseURL).
const port = 5317

export default defineConfig({
  testDir: 'e2e',
  fullyParallel: true,
  workers: 4,
  timeout: 5 * 60_000,
  reporter: 'list',
  use: {
    baseURL: `http://localhost:${port}`,
    channel: 'chrome', // the locally installed Chrome; no browser download
    viewport: { width: 390, height: 844 }, // phone-sized
  },
  webServer: {
    command: `npx vite --port ${port} --strictPort`,
    url: `http://localhost:${port}`,
    reuseExistingServer: false,
  },
})
