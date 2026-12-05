import {test, expect} from '@playwright/test';

test('Iframe Handling', async ({page}) => {
  await page.goto('https://kitchen.applitools.com/');
  await page.getByText('iFrame', {exact: true}).click();
  const allframes = page.frames();
  console.log('Total frames in the page: ', allframes.length);
  const tableFrame = page.frameLocator('#the-kitchen-table');
  await tableFrame.locator('table tr').last().scrollIntoViewIfNeeded();
  await page.waitForTimeout(2000);
  await tableFrame.getByText('Name').click();
  await page.waitForTimeout(2000);
});