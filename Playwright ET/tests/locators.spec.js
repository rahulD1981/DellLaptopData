//import {test, expect} from '@playwright/test'
import { test, expect, Locator } from '@playwright/test';

test("ocators - altext",async({page})=>{
await page.goto('https://demo.nopcommerce.com/')

//page.getByAlttest - use to identify mostly image with alt attribute tag tag image
//use this when locator supports img or area
const logo = await page.getByAltText('nopCommerce demo store');
//type of all locatos is fixture
await expect(logo).toBeVisible();

})

test("Locators getby text",async({page})=>{
    //page.getByAlttest - . there are no attributes for this element/ 
// text present inside tag name. most of the times there is no attribute
//just heading or some text present on page, or visible page
//most non interactive elements or no action can be done on this, simple text
await page.goto('https://demo.nopcommerce.com/')
await expect(page.getByText('Welcome to our store')).toBeVisible() // text cam be partial or complete text or regular expression also

})


test("Get By Role Locator",async({page})=>{
   //getby RoleI -- Role is not an attribute. sometimes its attribute'
   // nteractive elements like, click,dbl click, drop down, buttons can be handle here
   //Role is defined by element, button , button is role, checkbox , check box is role
   //for every interactiv element there will be a role
   //implicti ddeefined role -- tag name and role is same
   //explicity define role -- tag name is diffrenet and role is different
   // this getby role is also used for headings
   
   //important 
   //href or       :   link
   //h              :   heading

await page.goto('https://demo.nopcommerce.com/')
await page.getByRole("link", {name: 'Register'}).click();
await expect(page.getByRole("heading",{name: 'Register'})).toBeVisible(); // getbyrole used for text present on page

})

test("Get By Label  Locator",async({page})=>{
   //getby label -- most used in form or on left side of element 

await page.goto('https://demo.nopcommerce.com/')
await page.getByRole("link", {name: 'Register'}).click();
await expect(page.getByRole("heading",{name: 'Register'})).toBeVisible(); // getbyrole used for text present on page
await page.waitForTimeout(3000)
await page.getByLabel('First name:').fill("John Dhoke")

})

test("Get By placeholder  Locator",async({page})=>{
   //getby placeholder -- is an attribute 
await page.goto('https://demo.nopcommerce.com/')
await page.getByRole("link", {name: 'Register'}).click();
await expect(page.getByRole("heading",{name: 'Register'})).toBeVisible(); // getbyrole used for text present on page
await page.waitForTimeout(3000)
await page.getByLabel('First name:').fill("John Dhoke")
await page.getByPlaceholder('search store').fill('apple m');

})

test("Get By Title  Locator",async({page})=>{
   //getby placeholder -- is an attribute 
await page.goto('https://demo.nopcommerce.com/')
await page.getByRole("link", {name: 'Register'}).click();
await expect(page.getByRole("heading",{name: 'Register'})).toBeVisible(); // getbyrole used for text present on page
await page.waitForTimeout(3000)
await page.getByLabel('First name:').fill("John Dhoke")
await page.getByPlaceholder('search store').fill('apple m');

})
