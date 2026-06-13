// @ts-check
// import { chromium, defineConfig, devices } from '@playwright/test';

const { devices } = require("@playwright/test");
const { on } = require("node:cluster");

/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */
// import dotenv from 'dotenv';
// import path from 'path';
// dotenv.config({ path: path.resolve(__dirname, '.env') });

/**
 * @see https://playwright.dev/docs/test-configuration
 */
const config = ({
  testDir: './tests',
  timeout: 40*1000,
  expect: {
    timeout: 40*1000,
  },

  reporter : 'html',
  /* Run tests in files in parallel */
  // fullyParallel: true,
  // /* Fail the build on CI if you accidentally left test.only in the source code. */
  // forbidOnly: !!process.env.CI,
  // /* Retry on CI only */
  // retries: process.env.CI ? 2 : 0,
  // /* Opt out of parallel tests on CI. */
  // workers: process.env.CI ? 1 : undefined,
  // /* Reporter to use. See https://playwright.dev/docs/test-reporters */
  // reporter: 'html',
  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions.
  */

  projects: [
    {
      name: 'chrome',

      use: {
   browserName : 'chromium',
   headless : false,
   screenshot : 'on',
   trace : 'retain-on-failure',
   viewPort : null,
   ignoreHTTPSErrors: true,
   video : 'off'

  //  ...devices['Iphone 15 Pro Max ']


  }
    },

//     {
// name: 'safari',

//       use: {
//    browserName : 'webkit',
//    headless : false,
//    screenshot : 'on',
//    trace : 'retain-on-failure',
//    ...devices['iPhone 15 Pro Max']

//   }
//     }
  ]
  ,

  /* Configure projects for major browsers */


  /* Run your local dev server before starting the tests */
  // webServer: {
  //   command: 'npm run start',
  //   url: 'http://localhost:3000',
  //   reuseExistingServer: !process.env.CI,
  // },
});

module.exports = config

