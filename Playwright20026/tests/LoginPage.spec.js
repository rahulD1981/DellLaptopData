const {test, expect} = require('@playwright/test');
const {LoginPage} = require('../pageobjects/LoginPage.js');

test('Login To Application', async({page}) => {
    const loginPage = new LoginPage(page);
    await loginPage.goTo();
    await loginPage.loginToApplication('Admin','admin123');
    


})