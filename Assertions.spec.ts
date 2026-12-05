import {test, expect} from '@playwright/test'

test('All types of assertions', async ({page}) => {
await page.goto('https://kitchen.applitools.com/');
await expect(page).toHaveURL('https://kitchen.applitools.com/');
await expect(page).toHaveTitle('The Kitchen');
await page.getByText('Alert', {exact: true}).click();
await page.locator('text=The Kitchen').click();
await expect(page.getByText('The Kitchen')).toBeVisible();
await page.getByText('Canvas').click();
await expect(page.getByText('Canvas')).toBeAttached();
await expect(page.getByText('Canvas')).toBeEnabled();
await page.locator("//a[text()='Powered by ']").click();
await expect.soft(page.getByText('Powered by ')).toHaveText('Powered by Applitools');
console.log(await page.getByText('Powered by ').textContent());
//length of text
//right attribute
// windows handling, iframes
//await page.pause();

});