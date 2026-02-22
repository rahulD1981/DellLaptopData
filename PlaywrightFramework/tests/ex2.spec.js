 import { test, expect } from '@playwright/test';
 import { waitForDebugger } from 'inspector';
 
 test('Forcefull click', async ({ page }) => {
  const loginbtn = page.locator("//a[@class='nav-link'][@id='login2']");
    await page.goto("https://www.demoblaze.com/index.html");
    await loginbtn.click({force : true});

 });

 test('overrde defaut timeout', async ({ page }) => {
    test.setTimeout(6000);
    const loginbtn = page.locator("//a[@class='nav-link'][@id='login2']");
    await page.goto("https://www.demoblaze.com/index.html");
    await loginbtn.click({force : true});
})


test("Overide expect timeout ",async({page})=>{
 await page.goto('https://www.demoblaze.com/index.html');
 await page.locator('#signin2').click();
 await page.waitForLoadState('load');
 await page.locator('#sign-username').fill('username');
 await page.waitForTimeout(2000)
 const entText = await page.locator('#sign-username').textContent();
 console.log("Enterd text is -- " + entText)
 await expect(page.locator('#sign-username')).toHaveValue('username',{timeout : 5000})
})

 
 
test("soft andHardt assertion ",async({page})=>{
 await page.goto('https://www.demoblaze.com/index.html');
 await page.locator('#signin2').click();
 await page.waitForLoadState('load');
 await page.locator('#sign-username').fill('username');
 await page.waitForTimeout(2000)
 const entText = await page.locator('#sign-username').textContent();
 console.log("Enterd text is -- " + entText)
 await expect.soft(page.locator('#sign-username')).toHaveValue('username',{timeout : 5000})
 await expect(page.locator('#sign-username')).toHaveValue('username',{timeout : 5000})


})

 
test.describe('Login Feature', () => {
  test('should display login page', async ({ page }) => {
    await page.goto('https://example.com/login');
    await expect(page).toHaveTitle(/Login/);
  });

  test('should show error for invalid credentials', async ({ page }) => {
    await page.goto('https://example.com/login');
    await page.fill('#username', 'wronguser');
    await page.fill('#password', 'wrongpass');
    await page.click('button[type="submit"]');
    await expect(page.locator('.error-message')).toBeVisible();
  });
});

test('GetAllText', async ({ page }) => {
    await page.goto('https://rahulshettyacademy.com/seleniumPractise/#/');
    const allProducts = page.locator('.products div h4');
    console.log("Count of products -- " + await allProducts.count());

    console.log('all projdct text ==' + await allProducts.allTextContents());

    for (let i = 0; i < await allProducts.count(); i++) {
        console.log("Text of each product -- " + await allProducts.nth(i).textContent());
    }
    const buttons = page.locator('.products div button');
    for(let i=0;i<await allProducts.count();i++){
      if(await allProducts.nth(i).textContent()=='Cucumber - 1 Kg'){
        await buttons.nth(i).click();
        page.screenshot({ path: 's3.png', fullPage: true });
        break;
      }
    }
  });

  test('Find Text and then click on button', async ({ page }) => {
    await page.goto('https://rahulshettyacademy.com/seleniumPractise/#/');
    
    const allProducts = page.locator('.products div h4');
    const buttons = page.locator('.products div button');
    for(let i=0;i<await allProducts.count();i++){
      if(await allProducts.nth(i).textContent()=='Cucumber - 1 Kg'){
        await buttons.nth(i).click();
        page.screenshot({ path: 's3.png', fullPage: true });
        break;
      }
    }
  });





 
 