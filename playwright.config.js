// Playwright configuration.
// Docs: https://playwright.dev/docs/test-configuration
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  // Where the test files live.
  testDir: './tests',

  // Run tests inside a file one after another. The API tests share one
  // in-memory server, so running them in order keeps the data predictable.
  fullyParallel: false,
  workers: 1,

  // Print results in the terminal and also create an HTML report
  // (open it with: npx playwright show-report).
  reporter: [['list'], ['html', { open: 'never' }]],

  use: {
    // page.goto('/form') and request.get('/api/users') are resolved against this URL.
    baseURL: 'http://localhost:3000',
    // Keep a trace only when a test fails, to help debugging.
    trace: 'retain-on-failure',
  },

  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
  ],

  // Start the practice app before the tests and stop it afterwards.
  webServer: {
    command: 'node practice-app/server.js',
    url: 'http://localhost:3000',
    reuseExistingServer: !process.env.CI,
  },
});
