import { defineConfig, devices } from '@playwright/test';

/** Smoke tests. Uses the locally installed Chrome (channel: 'chrome'); set BASE_URL to test a deploy. */
export default defineConfig({
  testDir: './tests',
  timeout: 45_000,
  use: { baseURL: process.env.BASE_URL ?? 'http://localhost:3100', channel: 'chrome' },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'], viewport: { width: 1440, height: 900 }, channel: 'chrome' } },
    { name: 'mobile', use: { ...devices['Pixel 7'], viewport: { width: 390, height: 844 }, channel: 'chrome' } },
  ],
  webServer: process.env.BASE_URL
    ? undefined
    : { command: 'pnpm dev --port 3100', port: 3100, reuseExistingServer: true },
});
