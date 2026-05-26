const fs = require('fs');
const { defineConfig, devices } = require('@playwright/test');

const macChromePath =
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';

const macLaunchOptions =
  process.platform === 'darwin' && fs.existsSync(macChromePath)
    ? {
        executablePath: macChromePath,
      }
    : {};

module.exports = defineConfig({
  testDir: './tests',
  timeout: 30 * 1000,
  expect: {
    timeout: 10 * 1000,
  },
  use: {
    headless: true,
    trace: 'on-first-retry',
    launchOptions: macLaunchOptions,
  },
  projects: [
    {
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome'],
      },
    },
  ],
});
