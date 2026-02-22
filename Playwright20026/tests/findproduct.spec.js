import { test, expect } from '@playwright/test';


test('Find Products', async ({ page }) => {
  await page.goto('https://rahulshettyacademy.com/client/#/dashboard/dash',{waitUntil: 'domcontentloaded'});
  await page.locator('#userEmail').fill("jobsforrahuld@gmail.com")
  await page.locator('#userPassword').fill("rahul123*")
  await page.locator('#login').click()  
 //await page.waitForTimeout(20000)
   page.locator(".card-body b").first().waitFor();
  const products = page.locator(".card-body") 
  const titles = page.locator(".card-body b").allTextContents();
  console.log(titles)
const count = await products.count()
const productName = "ADIDAS ORIGINAL"
for(let i=0; i< count;i++){
    //logic -- we are seraching for all child elements present inside product locator
if(await products.nth(i).locator("b").textContent() === productName)
{
        //loginc -- again we are searching for product which is inside products locators
        //this time we searched for add to card    
    await products.nth(i).locator("text=Add To Cart").click();
    //page.screenshot("tt.png", fullpage : true)
    break;
}
}



})
