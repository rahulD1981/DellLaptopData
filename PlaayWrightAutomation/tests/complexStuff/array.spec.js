import{test,expect} from '@playwright/test';
const loginTestData = [
  {username: 'user1', password: 'pass1'},
  {username: 'user2', password: 'pass2'},
  {username: 'user3', password: 'pass3'},
];
for(const [email, password] of loginTestData) {

    test(`Multi Arrays ${email} and ${password}`,async ({page}) =>{
        await page.goto('https://www.demoblaze.com/index.html');
await page.locator('#login2').click();
await page.locator('#loginusername').fill(email);
await page.waitForTimeout(2000);
await page.locator('#loginpassword').fill(password);
await page.waitForTimeout(2000);

    })
}