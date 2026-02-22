import { test, expect } from '@playwright/test';
import { waitForDebugger } from 'inspector';

test('Mouse HOver', async ({ page }) => {
 await page.goto('https://webdriveruniversity.com/Scrolling/index.html')
    await page.waitForTimeout(2000); //static wait
    //await page.locator('.col-lg-12').nth(2).hover();
    await page.getByText('Scroll to me first!').hover();
    await page.waitForTimeout(2000); //static wait
    await page.screenshot({ path: 's1.png', fullPage: true })

});