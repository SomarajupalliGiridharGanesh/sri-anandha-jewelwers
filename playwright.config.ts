import { defineConfig } from '@playwright/test';

const existingUrl = process.env.PLAYWRIGHT_BASE_URL;
export default defineConfig({
  testDir: './tests',
  timeout: process.env.CI ? 90000 : 45000,
  use: {
    baseURL: existingUrl ?? 'http://localhost:5173',
    channel: 'chrome',
    launchOptions: { args: ['--enable-unsafe-swiftshader'] },
    viewport: { width: 1440, height: 900 },
    trace: 'retain-on-failure'
  },
  webServer: existingUrl ? undefined : {
    command: 'npm run dev -- --port 5173 --strictPort',
    url: 'http://localhost:5173',
    reuseExistingServer: true,
    timeout: 60000
  }
});
