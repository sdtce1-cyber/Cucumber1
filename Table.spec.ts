import {test,expect} from '@playwright/test'
test('Dropdown handling', async ({page}) => {
    await page.goto('https://practice.expandtesting.com/');
    await page.getByText('Dynamic Table', { exact: true }).click();
    await page.waitForTimeout(2000);
    const table = page.locator('table');
    const rows = page.locator('tr');
    const rowCount = await rows.count();
    console.log("Total rows:", rowCount);

    for (let i = 0; i < rowCount; i++) {
    const row = rows.nth(i);
    const rowText = await row.innerText();
    console.log(rowText);
}

});