import { test, expect } from '@playwright/test';

test("Delete user", async ({ page}) => {
     console.log('Test started');
let a = 1
    while(a < 5) {
        await page.goto('https://google.com');
        console.log(a);
        a++;
    }
 console.log('Test finished');
  })
