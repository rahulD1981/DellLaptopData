import { test, expect } from '@playwright/test';
import { waitForDebugger } from 'inspector';

test('@web validate  title', async ({ page }) => {
 await page.goto('https://www.demoblaze.com/index.html')
 console.log(page.title());
 expect(page).toHaveTitle('STORE');
});
