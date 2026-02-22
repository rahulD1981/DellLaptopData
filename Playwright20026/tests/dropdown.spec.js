import { test, expect } from '@playwright/test';

test('dropwon 1', async ({ page }) => {
    await page.goto('https://webdriveruniversity.com/Autocomplete-TextField/autocomplete-textfield.html', { waitUntil: 'load' });
     await page.waitForTimeout(5000)
    await page.locator('#myInput').pressSequentially('b')
    await page.waitForTimeout(2000)
    const dropDown = page.locator('#myInputautocomplete-list')
    const dropdowncount = await dropDown.locator('div').count();

    console.log("Total values in drop down are " +dropdowncount);

    for(let i=0;i<dropdowncount;i++){
        const text = await dropDown.locator('div').nth(i).textContent();
        console.log(text);
        if(text === "Bacon"){
            await dropDown.locator('div').nth(i).click();
            break;
        } 
    }
}); 

test('Filter', async ({ page }) => {
    await page.goto('https://www.amazon.in/', { waitUntil: 'load' });
     await page.waitForTimeout(5000)
     await page.locator('.hm-icon-label').click();
     await page.waitForTimeout(2000);
      await page.locator("a[class='hmenu-item'][data-menu-id='2']").first().click();
     await page.waitForTimeout(2000);
         
}); 

