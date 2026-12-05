import {test, expect} from '@playwright/test';
test('Mouse hover and click', async ({page}) => {
    await page.goto('https://practice.expandtesting.com/');
    await page.locator('//a[text()="File Upload"]').click();
    await page.keyboard.press('PageDown');
    await page.locator('//input[@class="form-control"]').setInputFiles('C:\\Users\\sdine\\OneDrive\\Desktop\\bills\\task1.png');
    await page.waitForTimeout(5000);
    await page.keyboard.press('PageDown');
    await page.locator('//button[@id="fileSubmit"]').click();
    await page.waitForTimeout(5000);
    await page.keyboard.press('PageDown');
    const status = await page.locator('//div[@id="uploaded-files"]').textContent();
    console.log(status,'uploaded successfully');

    await page.getByText('Home', { exact: true }).click();
    await page.locator('//a[text()="File Downloader"]').click();
    await page.keyboard.press('PageDown');
    await page.getByText('1796201170974_task1.png', { exact: true }).click();
    await page.waitForTimeout(5000);

});