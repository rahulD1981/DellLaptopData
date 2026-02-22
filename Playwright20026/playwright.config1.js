// @ts-check
import { defineConfig, devices } from '@playwright/test';
import { on } from 'node:cluster';
import { config } from 'node:process';

export default defineConfig({
  testDir: './tests',
  timeout : 25000,
  retries : 2,
  
  expect : {
    timeout : 12000
  },
  
  /* Reporter to use. See https://playwright.dev/docs/test-reporters */
  reporter: 'html',
  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
  use: {
   browserName : 'chromium',
   screenshot : 'on'
  },

 
  projects: [
    {
        name: 'chromium',
          use: {
          headless : false,
          viewport : {width: 720, height: 720},
          video : 'retain-on-failure',
          retries: 2,

    },
  }
     
  ],

 
});

