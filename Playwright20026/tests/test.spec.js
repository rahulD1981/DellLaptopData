import {test,expect} from '@playwright/test';

test('Validate Title', async ({ page }) => {
    await page.goto('https://testautomationpractice.blogspot.com/', { waitUntil: 'load' });
    const title = await page.title();
    expect(title).toContain('Automation Testing Practice');
    //
    console.log(await page.title());
    //
    await expect(page).toHaveTitle('Automation Testing Practice');
});

test('get by placeholder', async({page})=>{
    await page.goto('https://testautomationpractice.blogspot.com/', { waitUntil: 'load' });
       console.log(await page.title());
    await page.getByPlaceholder('Enter Name').fill('abc13');
    await page.getByRole("button",{name:'Submit'}).nth(0).click();
    await page.getByRole("button",{name:'Point Me'}).click();
    await page.getByRole("radio",{name:"Female"}).check();
    await page.getByRole("checkbox",{name: 'Sunday'}).check();
    await page.getByText('Dynamic Button').click();
   
})

test('get by Filter', async({page})=>{
    await page.goto("https://rahulshettyacademy.com/angularpractice/shop", { waitUntil: 'load' });
    await page.waitForTimeout(8000);
    // target the specific product card that has the product title, then click its Add button
    //await page.locator('.col-lg-9', { has: page.locator('h4:has-text("Nokia Edge")') }).getByRole('button', { name: 'Add' }).nth(0).click();
    //await page.getByRole('link',{name:'Checkout'}).click();
   // await page.locator('.col-lg-9').filter({hasText: 'nokia edge'}).getByRole('button', { name: 'Add' }).nth(0).click();
await page.locator('app-card-list').filter({hasText: 'nokia edge'}).getByRole('button').click();

})

test('hover', async({page})=>{
await page.goto("https://www.amazon.in/", { waitUntil: 'load' });
    await page.waitForTimeout(5000)
    await page.locator("span:has-text('Account & Lists')").hover();
    await page.locator("span:has-text('Your Orders')").click();
    

    //------------------
    //npx playwright test tests/test.spec.js --config=playwright.config1.js --project=chromium
  

})


