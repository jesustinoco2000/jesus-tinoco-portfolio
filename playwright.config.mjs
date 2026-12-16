/** Browser checks run against the same static output shipped to GitHub Pages. */
import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  fullyParallel: false,
  workers: 1,
  timeout: 30_000,
  retries: 0,
  reporter: [['list'], ['html', { open: 'never' }]],
  outputDir: 'test-results',
  use: {
    baseURL: 'http://127.0.0.1:8080',
    browserName: 'chromium',
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
  },
  webServer: {
    command: 'python -m http.server 8080 --bind 127.0.0.1 --directory site/dist',
    url: 'http://127.0.0.1:8080/es/',
    reuseExistingServer: !process.env.CI,
  },
});
