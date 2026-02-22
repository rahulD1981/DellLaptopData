import {test,expect} from '@playwright/test';

test('TAble', async ({ page }) => {
 await page.goto('https://webdriveruniversity.com/Data-Table/index.html',{waitUntil: 'domcontentloaded',});
 await page.waitForLoadState('domcontentloaded');
const totalRows = await page.locator('#t01 tbody tr').count();
console.log("Total number of rows are " + totalRows);

const totalColumns = await page.locator('#t01 tbody tr td').count();
console.log("Total number of columns are " + totalColumns);

//Get all data from first column
const firstColumnData = await page.locator('#t01 tbody tr td:nth-child(1)').all();
console.log("Data from first column is " + firstColumnData);

//validating text inside column
for(let i=0;i <firstColumnData.length;i++){
    const text = await firstColumnData[i].textContent();
    console.log("Data in column is " + text);
    if(text === "Jemma"){
        console.log('passed');
        break;
    }
}


})


test('TAble find second data', async ({ page }) => {
 await page.goto('https://webdriveruniversity.com/Data-Table/index.html',{waitUntil: 'domcontentloaded',});
 await page.waitForLoadState('domcontentloaded');
const totalRows = await page.locator('#t01 tbody tr').count();
console.log("Total number of rows are " + totalRows);

const totalColumns = await page.locator('#t01 tbody tr td').count();
console.log("Total number of columns are " + totalColumns);

//Get all data from first column
const firstColumnData = await page.locator('#t01 tbody tr td:nth-child(1)').all();
console.log("Data from first column is " + firstColumnData);

//validating text inside column
const entireRows = await page.locator('#t01 tbody tr');
for(let i=0;i <firstColumnData.length;i++){
    const text = await firstColumnData[i].textContent();
   // console.log("Data in column is " + text);
    if(text === "Jemma"){
        console.log('passed');
        const temp = await entireRows.nth(i).locator('td:nth-child(3)').textContent();
        console.log("The Age of Jemma is " + temp);
        break;
    }
}


})

test('TAble Rahul Sheety', async ({ page }) => {
 await page.goto('https://webdriveruniversity.com/Data-Table/index.html',{waitUntil: 'domcontentloaded',});
 await page.waitForLoadState('domcontentloaded');


//validating text inside column
const entireRows = await page.locator('#t01 tbody tr');
const entireColumn = await page.locator('#t01 tbody tr td:nth-child(1)');
console.log("Total number of rows are " + await entireRows.count());

for(let i=0;i < await entireRows.count();i++){
    
    const text = await entireColumn.nth(i).textContent();
    console.log("Data in column is " + text);
   
    if(text === "Jemma"){
        console.log('passed');
        const temp = await entireRows.nth(i).locator('td:nth-child(3)').textContent();
        console.log("The Age of Jemma is " + temp);
        break;
    }
        
}


})
