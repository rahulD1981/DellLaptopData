import { test, expect } from '@playwright/test';
import {LoginPage} from '../pages/LoginPage.js';

test('Login Test', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goToLoginPage();
    await loginPage.login('pavanol', 'test@123');
    await page.waitForTimeout(3000);
    // Add assertions here to verify successful login

});
