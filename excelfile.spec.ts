
import { test, expect } from '@playwright/test';
import { readExcel } from '../utils/excelReader';
const testData: any[] = readExcel(
    'test data/Book1.xlsx',
    'Sheet1'
);

testData.forEach((data, index) => {
    test(`Login Test - Test Data ${index}`, async ({ page }) => {
        await page.goto('https://www.saucedemo.com/');
        await page.locator('//input[@placeholder="Username"]').fill(data.Username);
        await page.locator('//input[@placeholder="Password"]').fill(data.Password);
        await page.waitForTimeout(2000);
        await page.locator('//input[@id="login-button"]').click();
        await page.waitForTimeout(2000);

    });

});
