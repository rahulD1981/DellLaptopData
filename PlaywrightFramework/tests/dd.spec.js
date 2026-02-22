import { test, expect } from '@playwright/test';
import { waitForDebugger } from 'inspector';

  test('select dd --  count-printing vales from drop down', async ({ page }) => {
 await page.goto('https://webdriveruniversity.com/Dropdown-Checkboxes-RadioButtons/index.html');
  const dropDown = page.locator('#dropdowm-menu-1');
  await dropDown.waitFor();
  const optionCount = await dropDown.locator('option').count();
  console.log("Option count is -- " + optionCount);
  //printing text of each option
  for (let i = 0; i < optionCount; i++) {
   const optionText = await dropDown.locator('option').nth(i).textContent();
   console.log("Option text is -- " + optionText);
    }
    //clicking on specific value from drop down
   for (let i = 0; i < optionCount; i++) {
    const optionText = await dropDown.locator('option').nth(i).textContent();
  
    if (optionText.trim() == 'Python') {
    await dropDown.selectOption('python');
      page.screenshot({ path: 's1.png', fullPage: true });
    break;
   }
  }

  //in 1go retreving entire dd values text and validatin
  const ddText = await dropDown.locator('option').allTextContents();
  console.log("Dropdown text is -- " + ddText);
  expect(ddText).toContain('Python');
  });

test('Dynamic Values Selection DD', async ({ page }) => {
 await page.goto('https://mui.com/material-ui/react-autocomplete/')
 const dropDown = page.locator('#country-select-demo');
 await dropDown.waitFor();
 const optionCount = await dropDown.locator('option').count();
 console.log("Option count is -- " + optionCount);
 dropDown.type('ind');
 for (let i = 0; i < optionCount; i++) {
  const optionText = await dropDown.locator('option').nth(i).textContent();
  console.log("Option text is -- " + optionText);

    if (optionText.trim() == 'India') {
    await dropDown.locator('option').nth(i).click();
    page.screenshot({ path: 's1.png', fullPage: true });
    break;
   }
}
  });

  test('without for loop Dynamic Values Selection DD', async ({ page }) => {
 await page.goto('https://mui.com/material-ui/react-autocomplete/')
 const dropDown = page.locator('#country-select-demo');
 await dropDown.waitFor();
 dropDown.pressSequentially('ind');
 await page.waitForTimeout(2000);
 dropDown.press('ArrowDown');
 await page.waitForTimeout(2000);
 dropDown.press('Enter');
 //await page.waitForTimeout(4000);
 // pa`ge.s`cerenshot({ path: 's1.png', fullPage: true });

  });