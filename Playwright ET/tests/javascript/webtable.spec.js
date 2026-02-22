import { test, expect } from '@playwright/test';

test("tables", async ({ page }) => {
    await page.goto('https://webdriveruniversity.com/Data-Table/index.html');
    const totalrows = await page.locator("#t01 tbody tr").count();
    const totalcolumns = await page.locator("#t01 tbody tr:nth-child(1) td").count();

    // Get all elements in the second column
    const secondColumnCells = await page.locator("#t01 tbody tr td:nth-child(2)").all();

    for (let index = 0; index < secondColumnCells.length; index++) {
        const text = await secondColumnCells[index].textContent();
        console.log(text);
        if (text?.includes("Doe")) {
            console.log("PassedThe row number is " + (index + 1)); // +1 for human-readable row number
        }
    }


});


test("tables 2", async ({ page }) => {
   await page.goto('https://testautomationpractice.blogspot.com/')

       const table = await page.locator("#productTable");
       
   
   //////1) count total rows & columns
       const coloums= await table.locator('thead tr th')
       const rows = await table.locator("tbody tr ")
       console.log('Number of columns:',await coloums.count()) //4
       console.log('Number of rows:',await rows.count()) //5
       
       expect(await coloums.count()).toBe(4);
       expect(await rows.count()).toBe(5);
       
   
   
   ////// 2) Select check box for Product 4
       //Returns row where Product4 is exist
         const machedRow=rows.filter({
           has: page.locator('td'),
           hasText: 'Smartwatch'
          }) 
          await machedRow.locator('input').check()
       
    


/*
for (let i = 0; i < await rows.count(); i++) {
     

    //below very imp: xpath which highlights entire column should be added
    const productnames = await rows.nth(i).locator("tr td:nth-child(2)").allTextContents();
    //const productnames = await rows.nth(i).locator("tr td:nth-child(2)").allTextContents();
    //#productTable>>tr>>:nth-child(2)
    /*
    if (productnames.includes("Laptop")) {
        console.log("Smartwatch is present in the table");
       // page.waitForTimeout(3000);
        await rows.nth(i).locator("input").check();
        break; // Exit the loop once the product is found and action is taken
        page.screenshot({ path: 'screenshot.png', fullPage: true });
    }
        


} 
*/
})