import { test, expect } from '@playwright/test';
import { waitForDebugger } from 'inspector';
const dataSet = JSON.parse(JSON.stringify(require("../utils/td1.json")))
const lstNames = ['fname','lname','email','comments']
const arrNames = [
  ['fname1', 'lname1', 'email1', 'comments1'],
  ['fname2', 'lname2', 'email2', 'comments2'],
  ['fname3', 'lname3', 'email3', 'comments3']
];


for(const [fname,lName,emaildID,comments] of arrNames ) {

test(`Multi Arrays-- ${fname} and ${lName} and ${emaildID} and ${comments}`, async ({ page }) => {
 await page.goto('https://webdriveruniversity.com/Contact-Us/contactus.html')
await page.locator('input[name="first_name"]').fill(fname);
await page.locator('input[name="last_name"]').fill(lName);
await page.locator('input[name="email"]').fill(emaildID);  
await page.locator('textarea[name="message"]').fill(comments);
page.screenshot({ path: 's2.png', fullPage: true }) 
    });
}



lstNames.forEach((names) => {
test(`For Each lop -- Data Driven Test ${names}`, async ({ page }) => {
 await page.goto('https://webdriveruniversity.com/Contact-Us/contactus.html')
 await page.locator('input[name="first_name"]').fill(names);
 page.screenshot({ path: 's2.png', fullPage: true })
    });
})


for(const names of lstNames){
test(`For OF Loop -- Data Driven Test ${names}`, async ({ page }) => {
 await page.goto('https://webdriveruniversity.com/Contact-Us/contactus.html')
 await page.locator('input[name="first_name"]').fill(names);
 page.screenshot({ path: 's2.png', fullPage: true })
});
}


test('Add Data ', async ({ page }) => {
 await page.goto('https://webdriveruniversity.com/Contact-Us/contactus.html')
 await page.locator('input[name="first_name"]').fill(dataSet[0].fName);
 await page.locator('input[name="last_name"]').fill(dataSet[0].lName);
 await page.locator('input[name="email"]').fill(dataSet[0].email);  
 await page.locator('textarea[name="message"]').fill(dataSet[0].comments);
 page.screenshot({ path: 's2.png', fullPage: true })
});

test('Add Data 11 ', async ({ page }) => {
 await page.goto('https://webdriveruniversity.com/Contact-Us/contactus.html')
 await page.locator('input[name="first_name"]').fill(dataSet[1].fName);
 await page.locator('input[name="last_name"]').fill(dataSet[1].lName);
 await page.locator('input[name="email"]').fill(dataSet[1].email);  
 await page.locator('textarea[name="message"]').fill(dataSet[1].comments);
 page.screenshot({ path: 's2.png', fullPage: true })
});

