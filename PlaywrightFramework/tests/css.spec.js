import { test, expect } from '@playwright/test';


    test("css -- has text",async({page})=>{
await page.goto("https://webdriveruniversity.com/Scrolling/index.html");

 await page.waitForTimeout(2000); //static wait 
 await page.locator("h1:has-text('zzzzzzzzzzzzzzzzzzz')").isVisible();
 await page.screenshot({path: 's1.png',fullPage:true});


})
