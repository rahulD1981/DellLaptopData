 import { test, expect } from '@playwright/test';
import { parseEnv } from 'util';
 
 
 test('TAble', async ({ page }) => {

  page.goto('https://webdriveruniversity.com/Data-Table/index.html');
  
    const totalrows = await page.locator("#t01 tbody tr").count();
    await page.waitForTimeout(3000);
    console.log("Total number of rows are : " + totalrows);


 });

  test('under test', async ({ page }) => {

    await page.goto("https://testautomationpractice.blogspot.com/");
    await page.waitForTimeout(5000);
    const cell = await page.locator("table[name='BookTable'] tbody tr:nth-child(1) td:nth-child(1)").textContent();
    await page.waitForTimeout(3000);
     console.log(cell);


 });
    
