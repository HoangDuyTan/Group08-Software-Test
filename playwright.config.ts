import { defineConfig, devices } from '@playwright/test';
import path from 'node:path';

const reportDir = path.resolve(__dirname, 'test-results', 'latest');

export default defineConfig({
  testDir: './test-scripts',
  timeout: 180_000, // 3-minute upper bound per test (some checkout flows are long).
  expect: { timeout: 15_000 },
  fullyParallel: false,
  workers: 1,
  retries: 0,
  outputDir: './test-results/artifacts',
  reporter: [
    ['list'],
    ['html', { outputFolder: path.join(reportDir, 'html-report'), open: 'never' }],
    ['json', { outputFile: path.join(reportDir, 'group08-results.json') }],
    ['junit', { outputFile: path.join(reportDir, 'group08-junit.xml') }],
  ],
  use: {
    baseURL: 'https://didongviet.vn/',
    trace: 'on',
    screenshot: 'on',
    video: 'on',
    actionTimeout: 15_000,
    navigationTimeout: 45_000,
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'], viewport: { width: 1440, height: 900 } },
    },
  ],
});
