// @ts-check
import { test, expect } from '@playwright/test';
import { waitForDebugger } from 'inspector';
test('@web validate  title', async ({ page }) => {
 await page.goto('https://www.demoblaze.com/index.html')
 console.log(page.title());
 expect(page).toHaveTitle('STORE');
});



test("Enter data in text box",async({page})=>{
 await page.goto('https://www.demoblaze.com/index.html');
 await page.locator('#signin2').click();
 await page.waitForLoadState('load');
 await page.locator('#sign-username').fill('username');
 await page.locator('#sign-username').type('username');
})

test("Retreive Text ",async({page})=>{
 await page.goto('https://www.demoblaze.com/index.html');
 await page.locator('#signin2').click();
 await page.waitForLoadState('load');
 await page.locator('#sign-username').fill('username');
 await page.waitForTimeout(2000)
 const entText = await page.locator('#sign-username').textContent();
 console.log("Enterd text is -- " + entText)
 await expect(page.locator('#sign-username')).toHaveValue('username')
})

test("Clear  Text ",async({page})=>{
 await page.goto('https://www.demoblaze.com/index.html');
 await page.locator('#signin2').click();
 await page.waitForLoadState('load');
 await page.locator('#sign-username').fill('username');
 await page.waitForTimeout(2000);
  await page.locator('#sign-username').clear();
 
})

test("Different Wait statement",async({page})=>{
 await page.goto('https://www.demoblaze.com/index.html');
 await page.locator('#signin2').click();
 await page.waitForTimeout(2000); //static wait 
 await page.waitForLoadState('load'); // Waits until full page load
await page.waitForLoadState('domcontentloaded'); // Waits until DOMContentLoaded
//await page.waitForLoadState('networkidle'); // Waits until no network calls for 500ms
await page.waitForSelector('#sign-username'); //waits ntill element appears in the DOM
await page.waitForSelector('#sign-username',{state : 'visible'}) //wait for element to be visible
await page.waitForSelector('#sign-username',{state : 'attached'}) //wait for element to be attached
await page.waitForSelector('#sign-username',{state : 'hidden'}) // wait for element to get hidden
await expect(page.locator('#sign-username')).toBeVisible();
await page.locator('#sign-username').waitFor(); //waiting for element to appear

 await page.locator('#sign-username').fill('username');

})

test("Click on 2nd Element",async({page})=>{
 await page.goto('https://www.demoblaze.com/index.html');
 await page.waitForTimeout(2000); //static wait 
//await page.locator('.navbar-collapse a').nth(2).click(); //using playright nth elment to click
await page.locator('.navbar-nav.ml-auto li:nth-child(2)').click(); //using css only
await page.screenshot({path: 's1.png',fullPage:true});
})

test("Page Navigation",async({page})=>{
 await page.goto('https://www.demoblaze.com/index.html');
 await page.waitForTimeout(2000); //static wait 
await page.goBack();
await page.goForward();
})

test("Drop Downs",async({page})=>{
 await page.goto('https://webdriveruniversity.com/Dropdown-Checkboxes-RadioButtons/index.html');
 await page.waitForTimeout(2000); //static wait 
 await page.locator('#dropdowm-menu-1').selectOption('SQL')

})
test("Radio Buttons",async({page})=>{
 await page.goto('https://webdriveruniversity.com/Dropdown-Checkboxes-RadioButtons/index.html');
 await page.waitForTimeout(2000); //static wait 
 await page.locator("input[value='yellow']").click();
 await page.locator("input[value='yellow']").isChecked();
 await expect(await page.locator("input[value='yellow']")).toBeChecked();
 await page.screenshot({path: 's1.png',fullPage:true});

})

test("Pending Java Dialogue",async({page})=>{
 await page.goto('https://webdriveruniversity.com/Popup-Alerts/index.html');
 await page.waitForTimeout(2000); //static wait 
 await page.locator("#button4").click();
  await page.waitForTimeout(2000); //static wait 
 await page.screenshot({path: 's1.png',fullPage:true});
 page.on('dialog', (dialog) => {
        console.log("Dialoge type is ", dialog.type())
        expect(dialog.type()).toContain('alert')
        console.log("text on the dialogue is ", dialog.message());
        expect(dialog.message()).toContain("I am an alert box!")
        dialog.accept();
    });
})

    test("Check Box",async({page})=>{
 await page.goto('https://webdriveruniversity.com/Dropdown-Checkboxes-RadioButtons/index.html');
 await page.waitForTimeout(2000); //static wait 
 await page.locator("input[value='option-2']").check();
  await page.locator("input[value='option-2']").isChecked()
   await page.locator("input[value='option-2']").uncheck()
  //  await page.locator("input[value='option-2']").tob
   await expect(page.locator("input[value='option-2']").isChecked()).toBeFalsy();
 await page.screenshot({path: 's1.png',fullPage:true});

})

    test("validate attribute with value",async({page})=>{
 await page.goto('https://webdriveruniversity.com/Dropdown-Checkboxes-RadioButtons/index.html');
 await page.waitForTimeout(2000); //static wait 
 await expect(page.locator("input[value='option-2']")).toHaveAttribute('xpath',"1");
// await page.locator("div[id='select-class-example'] fieldset legend").toHaveAttribute('css', 1) 

})

    test("Press sequentially",async({page})=>{
await page.goto('https://www.redbus.in/', { waitUntil: 'domcontentloaded' });

 await page.waitForTimeout(2000); //static wait 
 await page.locator("div[class='inputAndSwapWrapper___e7dc96'] div[class='label___57eda7 ']").pressSequentially('pune')
 await page.screenshot({path: 's1.png',fullPage:true});

 // await page.locator("div[id='select-class-example'] fieldset legend").toHaveAttribute('css', 1) 

})



