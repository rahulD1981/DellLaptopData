// @ts-check
import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {
 await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login',{waitUntil: 'domcontentloaded',});
     //page.waitForTimeout(25000)
  await page.waitForLoadState('domcontentloaded');
 await page.getByPlaceholder("Username").fill('admin')
 await page.getByPlaceholder("password").fill('admin123')
 expect(page.getByPlaceholder("Username")).toHaveValue('admin')
    //expect(page.locator("input[placeholder='Username']")).toContainText('admin')
 const userName = await page.locator("input[placeholder='Username']").textContent()
  console.log("username is " +userName )
 await page.getByRole("button",{name: 'Login'}).click()
 await page.waitForSelector('.oxd-glass-button.orangehrm-upgrade-button')
 await page.locator('.oxd-glass-button.orangehrm-upgrade-button').waitFor()
 await page.locator('.oxd-glass-button.orangehrm-upgrade-button').isVisible()
  await expect(page.locator('.oxd-glass-button.orangehrm-upgrade-button')).toBeVisible()

 console.log("Page title is --" + page.title())
 expect(page).toHaveTitle("OrangeHRM")
  const tem =await page.locator('.oxd-userdropdown-name').textContent()
 console.log("username is " +tem )

});

test('get started link', async ({ page }) => {
  await page.goto('https://webdriveruniversity.com/Contact-Us/contactus.html',{waitUntil: 'domcontentloaded',});
     //page.waitForTimeout(25000)
   await page.waitForLoadState('domcontentloaded');
    await page.locator('.feedback-input').first().fill('doma')
  await page.locator('.feedback-input:nth-child(3)').fill('doma')

 
});
test('get started link', async ({ page }) => {
  await page.goto('https://webdriveruniversity.com/Contact-Us/contactus.html',{waitUntil: 'domcontentloaded',});
     //page.waitForTimeout(25000)
   await page.waitForLoadState('domcontentloaded');
    await page.locator('.feedback-input').first().fill('doma')
  await page.locator('.feedback-input:nth-child(3)').fill('doma')

 
});
test('get started link', async ({ page }) => {
  await page.goto('https://webdriveruniversity.com/Contact-Us/contactus.html',{waitUntil: 'domcontentloaded',});
     //page.waitForTimeout(25000)
   await page.waitForLoadState('domcontentloaded');
    await page.locator('.feedback-input').first().fill('doma')
  await page.locator('.feedback-input:nth-child(3)').fill('doma')

 
});
test('get started link', async ({ page }) => {
  await page.goto('https://webdriveruniversity.com/Contact-Us/contactus.html',{waitUntil: 'domcontentloaded',});
     //page.waitForTimeout(25000)
   await page.waitForLoadState('domcontentloaded');
    await page.locator('.feedback-input').first().fill('doma')
  await page.locator('.feedback-input:nth-child(3)').fill('doma')

 
});
test('dialogue', async ({ page }) => {
  await page.goto('https://rahulshettyacademy.com/AutomationPractice/',{waitUntil: 'domcontentloaded'});
 //await page.waitForTimeout(25000)
   await page.waitForLoadState('domcontentloaded');
   await page.locator('#dropdown-class-example').selectOption('Option2')
   await page.locator("input[value='radio1']").click()
  //----------------------------

  await page.locator("#confirmbtn").click()
  page.on('dialog',(dialog => {
    expect(dialog.message()).toContain("Hello , share this practice page and share your knowledge")
     //dialog.accept();
     dialog.dismiss(); 	
  }))
 

 
});


test('falsy', async ({ page }) => {
  await page.goto('https://rahulshettyacademy.com/AutomationPractice/',{waitUntil: 'domcontentloaded'});
 //await page.waitForTimeout(25000)
 await page.getByText('Practice Page').isVisible()
 await page.locator("#checkBoxOption2").check()
 await page.locator("#checkBoxOption2").isChecked()
 await expect(page.locator("#checkBoxOption2")).toBeChecked()

  await page.locator("#checkBoxOption2").uncheck()
  await page.waitForTimeout(2000)
  
  await expect(page.locator("#checkBoxOption2")).toHaveAttribute('name','checkBoxOption2')
  //await page.screenshot({path: 's1.png', fullPage : true})
  
})
