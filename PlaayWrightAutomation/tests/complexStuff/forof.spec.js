import {test,expect} from '@playwright/test';

const searchitems = ['Home','Contact','About Us','Cart'];


searchitems.forEach((item)=>{
test(`For Each Loop ${item}`, async ({page})=>{
await page.goto('https://www.demoblaze.com/index.html');
await page.locator('#login2').click();
await page.locator('#loginusername').fill(item);
});

})

for(const item of searchitems) {

test(`For Off Loop ${item}`,async ({page}) =>{
await page.goto('https://www.demoblaze.com/index.html');
await page.locator('#login2').click();
await page.locator('#loginusername').fill(item);
})
}
//*********************************************************** */




