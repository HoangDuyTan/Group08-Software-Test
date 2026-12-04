import path from 'node:path';
import { defineConfig } from '@playwright/test';
import base from './playwright.config';

const runId = process.env.GROUP08_RUN_ID;
if (!runId || !/^\d{8}T\d{9}Z-\d+$/.test(runId)) {
  throw new Error('Use npm run test:asm10 to allocate an isolated run directory.');
}
const runDir = path.resolve(__dirname, 'test-results', 'asm10', runId);

export default defineConfig({
  ...base,
  outputDir: path.join(runDir, 'artifacts'),
  reporter: [
    ['list'],
    ['html', { outputFolder: path.join(runDir, 'html-report'), open: 'never' }],
    ['json', { outputFile: path.join(runDir, 'group08-results.json') }],
    ['junit', { outputFile: path.join(runDir, 'group08-junit.xml') }],
  ],
  use: {
    ...base.use,
    trace: 'retain-on-failure',
    video: 'retain-on-failure',
    screenshot: 'only-on-failure',
  },
});
