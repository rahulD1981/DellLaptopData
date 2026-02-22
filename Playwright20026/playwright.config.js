// @ts-check
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  timeout : 25000,
  expect : {
    timeout : 12000
  },
  
  /* Reporter to use. See https://playwright.dev/docs/test-reporters */
  reporter: 'html',
  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
  use: {
    headless : true,
   browserName : 'chromium',
   screenshot : 'only-on-failure'
  },

 
  projects: [
    {
      name: 'chromium',
      use: {
      headless : true,
      //    viewport : {width: 720, height: 720} 

      },
      
    },

    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },

    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    },

 
  ],

 
});

