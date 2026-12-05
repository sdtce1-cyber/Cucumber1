import {test,expect} from '@playwright/test'
test('Dropdown handling', async ({page}) => {
    await page.goto('https://practice.expandtesting.com/');
    await page.getByText('Radio Buttons', { exact: true }).click();
    //await page.locator('//div[@class="close-button"]').click();
    await page.waitForTimeout(2000);
    await page.getByText('Red', { exact: true }).click();
    await page.waitForTimeout(2000);
    await page.getByText('Yellow', { exact: true }).click();
    await page.waitForTimeout(2000);
    await page.getByText('Black', { exact: true }).click();
    await page.waitForTimeout(2000);
    await page.getByText('Basketball', { exact: true }).click();
    await page.waitForTimeout(2000);
    await page.getByText('Football', { exact: true }).click();
    await page.waitForTimeout(2000);
    await page.getByText('Home', { exact: true }).click();
    await page.waitForTimeout(2000);
    await page.getByText('Check Boxes', { exact: true }).click();
    await page.waitForTimeout(2000);
    await page.getByText('Checkbox 1', { exact: true }).click();
    await page.waitForTimeout(2000);
    await page.getByText('Checkbox 2', { exact: true }).click();
    await page.waitForTimeout(2000);
});