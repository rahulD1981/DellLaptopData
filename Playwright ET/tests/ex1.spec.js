import { test, expect } from '@playwright/test';

test('Validate title', async ({ page }) => {
    await page.goto('https://rahulshettyacademy.com/AutomationPractice/');
    await page.waitForTimeout(3000); // Hardcoded wait for 3 seconds
    await page.waitForLoadState('domcontentloaded'); // Ensure page is loadeds
    console.log("Title of the page is: " + await page.title());
    await expect(page).toHaveTitle("Practice Page") // Valiate title
    await page.locator('#name').fill('Test'); // add name in text box
     await page.waitForTimeout(5000); // Hardcoded wait for 3 seconds
    const enteredName = page.locator('#name').textContent();
    console.log("Entered name is: " + enteredName);
     await expect(page.locator('#name')).toHaveValue("Test"); // Validate entered name
 // Validate entered name
    await page.locator('#name').clear(); // Clear the text box
    await page.locator('#name').fill(""); // Clear the text box
    await page.evaluate(() => window.scrollBy(0, 1000));
     await page.waitForTimeout(3000); 

    await page.locator('#hide-textbox').click();
     await page.waitForTimeout(2000); 
   await page.locator('#show-textbox').click();
   await page.locator('#show-textbox').waitFor();	// wait for the element to be 
   await page.locator('#radio-btn-example>>input').isVisible()
    await expect(page.locator('#name')).toBeVisible(); // Validate text box is visible
    
await page.locator("input[value='radio1']").click(); // click the radio button with value 'radio1' 


})

test('xpath with selecting multiple childs', async ({ page }) => {
   //Difffeerent ways to identify child elements
   await page.goto('https://rahulshettyacademy.com/AutomationPractice/');
   await page.waitForLoadState('domcontentloaded'); // Ensure page is loadeds
   await page.locator('#radio-btn-example>>input[value="radio2"]').click();
   await page.locator('#radio-btn-example>>input').nth(0).click();
   await page.locator('#radio-btn-example>>input').last().click();

})

test('drop downs', async ({ page }) => {
//drop downs
   await page.goto('https://rahulshettyacademy.com/AutomationPractice/');
await page.locator('#dropdown-class-example').selectOption('option2'); // select by value
   
     // 6. Assert selected value
    await expect(page.locator('#dropdown-class-example')).toHaveValue('option2');

     // 5. Get selected value
    const selectedValue = await page.locator('#dropdown-class-example').inputValue();
    console.log('Selected value:', selectedValue);



     // 3. Select by index (0-based)
    await page.locator('#dropdown-class-example').selectOption({ index: 1 });

         // 6. Assert selected value
    await expect(page.locator('#dropdown-class-example')).toHaveValue('option2');


     // 4. Select multiple options (if multi-select)
    // await page.locator('#dropdown-class-example').selectOption(['option1', 'option3']);
})

    test('Check Boxes', async ({ page }) => {
   await page.goto('https://rahulshettyacademy.com/AutomationPractice/');
   await page.locator('#checkBoxOption1').check(); // check all checkboxes
   await page.locator('#checkBoxOption2').uncheck(); // uncheck all checkboxes
    await expect(page.locator('#checkBoxOption1')).toBeChecked();

    // 6. Assert checkbox is not checked
    await expect(page.locator('#checkBoxOption2')).not.toBeChecked();

})

    test('Dialogues', async ({ page }) => {
      //non web based popup are are called dialogues
      //we cannot spy on them

   await page.goto('https://rahulshettyacademy.com/AutomationPractice/');
      await page.locator('[class="btn-style"][value="Confirm"]').click();

      page.on('dialog', dialog => {
        console.log(dialog.message());
       // dialog.accept(); // Accept the dialog (click "OK")
         dialog.dismiss(); // Dismiss the dialog (click "Cancel")})
    })

})

test('check boxes', async ({ page }) => {
 await page.goto('https://rahulshettyacademy.com/AutomationPractice/');
 await page.locator("#checkBoxOption1").check(); 	// check all checkboxes
 await expect(page.locator("#checkBoxOption1")).toBeChecked(); //
 await page.locator("#checkBoxOption2").uncheck(); // uncheck all checkboxes  
 await expect(page.locator("#checkBoxOption2")).not.toBeChecked(); //validate unchecked
await expect(page.locator("#checkBoxOption2")).toBeFalsy(); // validate unchecked

})

test('screen shot', async ({ page }) => {
 await page.goto('https://rahulshettyacademy.com/AutomationPractice/');

await page.screenshot({path:'checkbox.png', fullPage:true}); //screenshot

 // 2. Screenshot of the visible viewport only
    await page.screenshot({ path: 'viewport.png' });

    // 3. Screenshot of a specific element
    await page.locator('#name').screenshot({ path: 'element.png' });

})
test('css attribute', async ({ page }) => {
 await page.goto('https://rahulshettyacademy.com/AutomationPractice/');
 await page.locator("div[id='select-class-example'] fieldset legend").toHaveAttribute('css', 1) 
 await page.locator("#autocomplete").pressSequentially("Ind")

})

test.only('Playwright Locators', async ({ page }) => {
   //Label - if anytext is written inside label tag
 await page.goto('https://rahulshettyacademy.com/AutomationPractice/');
await page.getByLabel(' Radio1').click();
//await expect(page.getByLabel('Radio1')).last().toBeChecked();


})
